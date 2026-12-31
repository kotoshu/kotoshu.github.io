import { LANGUAGE_STATS } from './languages'

export interface Audience {
  id: string
  kanji: string
  name: string
  headline: string
  who: string
  needs: string[]
  install: string
  guide?: { label: string; href: string }
  projects: { label: string; href: string }[]
  icon: 'code' | 'pen' | 'gear' | 'globe' | 'letters'
  /** Use-case ids from src/data/use-cases.ts that this audience brings. */
  useCases?: string[]
}

export const AUDIENCES: Audience[] = [
  {
    id: 'ruby-devs',
    kanji: '技',
    name: 'Ruby developers',
    headline: 'The checker behaves like the Ruby library that it is',
    who: 'Application and gem teams who want checking inside their own code — model validations, rake tasks, test suites — without shelling out to hunspell or aspell.',
    needs: [
      'Pure-Ruby API: Kotoshu.correct?, .suggest, .check, .check_file',
      'Two-stage resources — explicit Kotoshu.setup, then a cache-only hot path that never surprises you with a download',
      'Personal dictionaries, XDG layout, offline mode, SHA-256 verified downloads',
      'Hunspell-compatible morphology: affix rules, compounding, ~98 dictionaries',
      'Optional semantic reranking via ONNX when you install onnxruntime',
    ],
    install: 'gem install kotoshu',
    guide: { label: 'Ruby API guide', href: '/docs/api' },
    projects: [
      { label: 'kotoshu gem', href: 'https://github.com/kotoshu/kotoshu' },
      { label: 'models-fasttext-onnx', href: 'https://github.com/kotoshu/models-fasttext-onnx' },
    ],
    icon: 'code',
    useCases: ['product-integration', 'offline-regulated'],
  },
  {
    id: 'editors',
    kanji: '文',
    name: 'Writers & editors',
    headline: 'The editor shows the correction, and one keystroke applies it',
    who: 'Prose writers, docs authors, and reviewers who live in VS Code, Neovim, Emacs, JetBrains, Helix, or Zed and want misspellings flagged as they type — with ranked quick-fixes.',
    needs: [
      'LSP diagnostics on open and change, debounced as you type',
      'Code actions: change to the top suggestion, or add to your personal dictionary',
      'Hover a flagged word to see ranked candidates with confidence',
      'Inline ignore directives and CI baselines keep the project vocabulary out of the findings',
      'One server, every LSP-capable editor',
    ],
    install: 'gem install kotoshu-lsp',
    guide: { label: 'Editor wiring guide', href: '/docs/clients/lsp' },
    projects: [
      { label: 'kotoshu-lsp', href: 'https://github.com/kotoshu/kotoshu-lsp' },
      { label: 'Editor wiring guide', href: 'https://github.com/kotoshu/kotoshu-lsp#readme' },
    ],
    icon: 'pen',
    useCases: ['docs-standards', 'editors'],
  },
  {
    id: 'ci-cd',
    kanji: '検',
    name: 'Maintainers & CI',
    headline: 'The CI check fails the build with an actionable report',
    who: 'Repository maintainers who want typos caught in pull requests with SARIF annotations in the GitHub Security tab, and deterministic, cached CI runs.',
    needs: [
      'One-line GitHub Action with dictionary caching between runs',
      'SARIF 2.1.0 output that renders as GitHub code annotations',
      'Stable exit codes: 0 clean, 1 errors, 2 usage, 3 not set up',
      'Offline-first Docker image with dictionaries pre-baked',
      'Works from markdown to AsciiDoc to plain text',
    ],
    install: 'uses: kotoshu/action-kotoshu@v2',
    guide: { label: 'Action guide', href: '/docs/clients/action' },
    projects: [
      { label: 'action-kotoshu', href: 'https://github.com/kotoshu/action-kotoshu' },
      { label: 'docker-kotoshu-ci', href: 'https://github.com/kotoshu/docker-kotoshu-ci' },
    ],
    icon: 'gear',
    useCases: ['ci-gate', 'docs-standards'],
  },
  {
    id: 'polyglot',
    kanji: '橋',
    name: 'Non-Ruby teams',
    headline: 'One HTTP service serves every language ecosystem',
    who: 'Python, JavaScript/TypeScript, and Go teams — or anyone with an OpenAPI client — who want Kotoshu as a self-hosted service. Your text never leaves your network.',
    needs: [
      'Self-hostable HTTP API: /v1/check, /v1/suggest, /v1/detect',
      'Typed SDKs on the registries: kotoshu on PyPI, @kotoshu/client and @kotoshu/wasm on npm, kotoshu-go',
      'OpenAPI 3.1 spec — generate clients for Rust, .NET, Java',
      'Docker image with healthcheck; Helm-friendly',
      'Languages pre-warmed on boot; add more without downtime',
    ],
    install: 'gem install kotoshu-server   # or docker run ghcr.io/kotoshu/ci',
    guide: { label: 'HTTP API guide', href: '/docs/clients/http' },
    projects: [
      { label: 'kotoshu-server', href: 'https://github.com/kotoshu/kotoshu-server' },
      { label: 'kotoshu on PyPI', href: 'https://pypi.org/project/kotoshu/' },
      { label: 'kotoshu-js', href: 'https://github.com/kotoshu/kotoshu-js' },
      { label: 'kotoshu-go', href: 'https://github.com/kotoshu/kotoshu-go' },
    ],
    icon: 'globe',
    useCases: ['product-integration', 'offline-regulated'],
  },
  {
    id: 'multilingual',
    kanji: '言葉',
    name: 'Multilingual writers',
    headline: 'The checker resolves the language of each text on demand',
    who: 'Translators, technical writers, and teams producing documentation across several languages, who need the right dictionary, frequency list, and embedding model to just appear.',
    needs: [
      `Full-feature support in ${LANGUAGE_STATS.fullFeature} languages — Greek, Italian, Norwegian Bokmål, Polish, Turkish, and Ukrainian among them`,
      'Automatic language detection from document content',
      'Frequency-ranked suggestions from the published Kelly tiers (Arabic, Chinese, English, Greek, Italian, Russian, and Swedish)',
      'Interactive CLI review: navigate, accept, skip',
      '98 dictionaries staged and ready as language modules land',
    ],
    install: 'gem install kotoshu',
    guide: { label: 'Language support matrix', href: '/languages' },
    projects: [
      { label: 'Language support matrix', href: '/languages' },
      { label: 'dictionaries repo', href: 'https://github.com/kotoshu/dictionaries' },
      { label: 'frequency-list-kelly', href: 'https://github.com/kotoshu/frequency-list-kelly' },
    ],
    icon: 'letters',
    useCases: ['multilingual'],
  },
]
