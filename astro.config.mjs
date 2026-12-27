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
    // site-launch is a meta post about the site itself; it redirects to the
    // entry that replaced the ecosystem's first-releases post, which has
    // itself been folded into the ecosystem digest below.
    '/news/site-launch': '/news/ecosystem-servers-clients-packaging-wave/',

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

    // The remaining per-version and per-announcement posts were folded into
    // seven train digests (news editorial policy: one digest per train). The
    // entries themselves are kept in ARCHIVED_NEWS in src/data/news.ts. The
    // digest pages carry no per-sense anchors, so each URL redirects to the
    // digest page itself.
    // The kotoshu 0.7.0 to 0.11.1 gem line.
    '/news/gem-0-11-1': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/gem-0-11-0': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/gem-0-10-0': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/gem-0-9-3': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/full-feature-32': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/gem-0-9-2': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/gem-0-9-1': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/gem-0-9-0': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/gem-0-8-0': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/full-feature-19': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/gem-0-7-0': '/news/kotoshu-0-7-to-0-11-release-train/',
    '/news/engine-correctness-wave': '/news/kotoshu-0-7-to-0-11-release-train/',
    // The wasm engine, 0.2.0 to 0.5.0, and the worker.
    '/news/wasm-0-5-0': '/news/wasm-0-2-to-0-5-release-train/',
    '/news/worker-0-1-0': '/news/wasm-0-2-to-0-5-release-train/',
    '/news/wasm-0-4-0': '/news/wasm-0-2-to-0-5-release-train/',
    '/news/wasm-0-3-2': '/news/wasm-0-2-to-0-5-release-train/',
    '/news/wasm-0-3-1': '/news/wasm-0-2-to-0-5-release-train/',
    '/news/wasm-0-3-0': '/news/wasm-0-2-to-0-5-release-train/',
    '/news/wasm-0-2-0': '/news/wasm-0-2-to-0-5-release-train/',
    // The models registry, v1.0.1 to v1.6.0, and its evidence.
    '/news/registry-v1-6-0': '/news/models-registry-9-to-55-languages/',
    '/news/registry-v1-5-0': '/news/models-registry-9-to-55-languages/',
    '/news/models-v1-3-0': '/news/models-registry-9-to-55-languages/',
    '/news/models-v1-2-0': '/news/models-registry-9-to-55-languages/',
    '/news/models-v1-1-0': '/news/models-registry-9-to-55-languages/',
    '/news/models-registry-v1-0-1': '/news/models-registry-9-to-55-languages/',
    '/news/evidence-2026-09': '/news/models-registry-9-to-55-languages/',
    // The servers, clients, Action and packaging wave.
    '/news/kotoshu-py-0-1-3-semalume-wheel-matrix': '/news/ecosystem-servers-clients-packaging-wave/',
    '/news/kotoshu-py-0-1-2-full-wheel-matrix': '/news/ecosystem-servers-clients-packaging-wave/',
    '/news/python-one-package-abi3': '/news/ecosystem-servers-clients-packaging-wave/',
    '/news/server-0-1-2': '/news/ecosystem-servers-clients-packaging-wave/',
    '/news/server-lsp-0-1-1': '/news/ecosystem-servers-clients-packaging-wave/',
    '/news/action-v2': '/news/ecosystem-servers-clients-packaging-wave/',
    '/news/keyless-publishing': '/news/ecosystem-servers-clients-packaging-wave/',
    '/news/npm-and-crates-io-live': '/news/ecosystem-servers-clients-packaging-wave/',
    '/news/pypi-live': '/news/ecosystem-servers-clients-packaging-wave/',
    '/news/ring-around-the-gem': '/news/ecosystem-servers-clients-packaging-wave/',
    // The grammar shelf and the stated scorecard protocols.
    '/news/scorecard-states-measurement-protocols': '/news/grammar-shelf-nine-to-deberta/',
    '/news/frequency-lists-variant-pure-chinese': '/news/grammar-shelf-nine-to-deberta/',
    '/news/urdu-weights-license-controlled-model-bom-published': '/news/grammar-shelf-nine-to-deberta/',
    '/news/shelf-completion-campaign': '/news/grammar-shelf-nine-to-deberta/',
    '/news/deberta-shelf': '/news/grammar-shelf-nine-to-deberta/',
    '/news/grammar-models-multilingual': '/news/grammar-shelf-nine-to-deberta/',
    // The real-learner rungs: English, CJK v11, German and Russian.
    '/news/grammar-en-v050-deberta-real-mix': '/news/real-learner-frontier-english-cjk/',
    '/news/real-learner-data-german-russian-losses': '/news/real-learner-frontier-english-cjk/',
    '/news/grammar-en-v040-deberta-real-published': '/news/real-learner-frontier-english-cjk/',
    '/news/grammar-cjk-v11-weights-shipped': '/news/real-learner-frontier-english-cjk/',
    '/news/english-real-learner-candidate-beats-published-model': '/news/real-learner-frontier-english-cjk/',
    '/news/chinese-remeasured-evaluation-pipeline-fixed': '/news/real-learner-frontier-english-cjk/',
    // The public Korean, Chinese and Ukrainian benchmarks.
    '/news/kor-native-learner-korean-benchmarks': '/news/real-error-benchmark-board/',
    '/news/knct-korean-benchmark': '/news/real-error-benchmark-board/',
    '/news/kolla-korean-benchmark': '/news/real-error-benchmark-board/',
    '/news/nacgec-chinese-real-error-benchmark': '/news/real-error-benchmark-board/',
    '/news/ua-gec-ukrainian-benchmark': '/news/real-error-benchmark-board/',
    '/news/kor-lang8-first-korean-public-benchmark': '/news/real-error-benchmark-board/',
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
