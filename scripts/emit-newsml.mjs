import { readFileSync } from 'node:fs'
import { marked } from 'marked'
import { emitNewsml, validateOutput } from 'newsmlg2'
import { parse } from 'yaml'
import { NEWS } from '../src/data/news.ts'
import { SITE } from '../src/data/site.ts'

const spoke = parse(readFileSync('spoke.yaml', 'utf8'))
const base = spoke.base.replace(/\/$/, '')

const formatBody = (entry) => {
  const parts = [
    entry.summary,
    entry.senses.map((sense, index) => `${index + 1}. ${sense}`).join('\n'),
  ]
  if (entry.links?.length) {
    const seeAlso = entry.links
      .map((link) => {
        const href = link.href.startsWith('/') ? `${base}${link.href}` : link.href
        return `- [${link.label}](${href})`
      })
      .join('\n')
    parts.push(`See also:\n\n${seeAlso}`)
  }
  return parts.join('\n\n')
}

const posts = NEWS.map((entry) => ({
  date: entry.date,
  slug: entry.slug,
  title: entry.title,
  format: 'md',
  lang: 'en',
  author: SITE.author,
  description: entry.summary,
  subjects: [{ name: entry.kind }],
  canonical: `${base}/news/${entry.slug}/`,
  body: formatBody(entry),
}))

const count = emitNewsml({
  spoke,
  posts,
  outDir: spoke.outDir,
  renderBody: (body) => marked.parse(body),
})

const errors = validateOutput(spoke.outDir)
if (errors.length > 0) {
  for (const error of errors) console.error(error)
  process.exit(1)
}

console.log(`emitted ${count} NewsML-G2 items to ${spoke.outDir}`)
