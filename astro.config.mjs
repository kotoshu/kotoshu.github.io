import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import vue from '@astrojs/vue'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  compressHTML: false,
  site: 'https://www.kotoshu.org',
  output: 'static',
  redirects: {
    '/news/site-launch': '/news/ring-around-the-gem/',

    // The kotoshu 1.0 per-version release notes were folded into the
    // release-train digest (news editorial policy: one digest per train).
    // The entries themselves are kept in ARCHIVED_NEWS in src/data/news.ts.
    '/news/kotoshu-1-0': '/news/kotoshu-1-0-release-train/',
    '/news/gem-1-0-1': '/news/kotoshu-1-0-release-train/',
    '/news/gem-1-0-2': '/news/kotoshu-1-0-release-train/',
    '/news/gem-1-0-5-instant-arming': '/news/kotoshu-1-0-release-train/',
    '/news/gem-1-0-6-fixes': '/news/kotoshu-1-0-release-train/',
    '/news/gem-1-0-9-grammar-release': '/news/kotoshu-1-0-release-train/',
    '/news/kotoshu-1-0-12-source-registry-and-bom': '/news/kotoshu-1-0-release-train/',
    '/news/gem-1-0-13-precompiled-platform-gems': '/news/kotoshu-1-0-release-train/',
    '/news/gem-1-0-14-ruby-4-1-platform-gems-yeptris': '/news/kotoshu-1-0-release-train/',
    '/news/gem-1-0-15-ruby-4-1-slice-withheld': '/news/kotoshu-1-0-release-train/',
    '/news/gem-1-0-17-ruby-4-1-final-complete-platform-set': '/news/kotoshu-1-0-release-train/',
    '/news/gem-1-0-19-ruby-4-1-precompiled-engine': '/news/kotoshu-1-0-release-train/',
  },
  integrations: [mdx(),
    vue(),
    sitemap({
      // Pages only — the news feeds and the sitemap itself stay out of
      // the URL list.
      filter: (page) => !page.endsWith('.xml'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
})
