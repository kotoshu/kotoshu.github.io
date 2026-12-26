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
