import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { before, describe, it } from 'node:test'
import { parseNewsItem, parseNewsMessage, validateOutput } from 'newsmlg2'
import { parse } from 'yaml'
import { NEWS } from '../src/data/news.ts'

const spoke = parse(readFileSync('spoke.yaml', 'utf8'))
const base = spoke.base.replace(/\/$/, '')
const outDir = spoke.outDir

function snapshotDir(dir, prefix = '') {
  const files = new Map()
  for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      for (const [k, v] of snapshotDir(full, rel)) files.set(k, v)
    } else {
      files.set(rel, readFileSync(full))
    }
  }
  return files
}

describe('NewsML-G2 spoke output', () => {
  before(() => {
    execFileSync('npm', ['run', 'build'], { stdio: 'inherit' })
  })

  it('passes validateOutput with zero errors', () => {
    assert.deepStrictEqual(validateOutput(outDir), [])
  })

  it('emits one <newsItem> and one article package per NEWS entry', () => {
    const feedXml = readFileSync(join(outDir, 'newsml.xml'), 'utf8')
    const newsItemTags = feedXml.match(/<newsItem\b/g) ?? []
    assert.strictEqual(newsItemTags.length, NEWS.length)

    const parsedFeed = parseNewsMessage(feedXml)
    assert.strictEqual(parsedFeed.items.length, NEWS.length)

    const articleDirs = readdirSync(join(outDir, 'articles'))
    assert.strictEqual(articleDirs.length, NEWS.length)

    for (const entry of NEWS) {
      const pkgDir = join(outDir, 'articles', `${entry.date}-${entry.slug}`)
      assert.ok(existsSync(join(pkgDir, 'newsml.xml')), `missing newsml.xml for ${entry.slug}`)
      assert.ok(existsSync(join(pkgDir, 'body.md')), `missing body.md for ${entry.slug}`)
    }
  })

  it('sets canonical to each entry real URL and matching built page exists', () => {
    const feedXml = readFileSync(join(outDir, 'newsml.xml'), 'utf8')
    const parsedFeed = parseNewsMessage(feedXml)

    for (let i = 0; i < NEWS.length; i++) {
      const entry = NEWS[i]
      const expectedCanonical = `${base}/news/${entry.slug}/`

      assert.strictEqual(parsedFeed.items[i].itemMeta.canonical, expectedCanonical)

      const itemXml = readFileSync(join(outDir, 'articles', `${entry.date}-${entry.slug}`, 'newsml.xml'), 'utf8')
      const parsedItem = parseNewsItem(itemXml)
      assert.strictEqual(parsedItem.itemMeta.canonical, expectedCanonical)

      const builtPage = join('dist', 'news', entry.slug, 'index.html')
      assert.ok(existsSync(builtPage), `missing built page ${builtPage}`)
    }
  })

  it('produces byte-identical output when re-emitted', () => {
    const first = snapshotDir(outDir)
    execFileSync('node', ['scripts/emit-newsml.mjs'], { stdio: 'pipe' })
    const second = snapshotDir(outDir)

    assert.deepStrictEqual([...second.keys()], [...first.keys()])
    for (const [path, bytes] of first) {
      assert.ok(bytes.equals(second.get(path)), `non-deterministic output for ${path}`)
    }
  })
})
