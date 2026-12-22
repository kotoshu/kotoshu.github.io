export type ProjectStatus = 'live' | 'beta' | 'pending'

export interface Project {
  id: string
  name: string
  tagline: string
  description: string
  repo: string
  install?: string
  lang?: string
  status: ProjectStatus
  audiences: string[]
  featured?: boolean
}

export const PROJECTS: Project[] = [
  {
    id: 'kotoshu',
    name: 'kotoshu',
    tagline: 'The core spell checker',
    description:
      'Pure-Ruby, Hunspell-compatible spell checking with affix morphology, frequency-ranked suggestions, and an optional FastText/ONNX semantic layer. Two-stage resources: explicit setup, cache-only hot path.',
    repo: 'https://github.com/kotoshu/kotoshu',
    install: 'gem install kotoshu',
    lang: 'Ruby · 3.1+',
    status: 'live',
    audiences: ['ruby-devs', 'multilingual'],
    featured: true,
  },
  {
    id: 'kotoshu-rs',
    name: 'kotoshu-rs',
    tagline: 'The Rust core',
    description:
      'The checking engines rebuilt in Rust behind a C ABI: dictionary and suggestion engines, reranking with pluggable embedding providers, optional ONNX (ort load-dynamic), and registry/SHA-256-verified resources. Published as the kotoshu crate 0.4.1 on crates.io, the @kotoshu/wasm 1.1.0 package on npm, the PyPI kotoshu wheel, and the magnus Ruby bindings inside the kotoshu gem. Behavior is verified against the gem by 2,630 conformance vectors plus differential fuzzing, with zero mismatches.',
    repo: 'https://github.com/kotoshu/kotoshu-rs',
    install: 'cargo add kotoshu',
    lang: 'Rust · C ABI',
    status: 'live',
    audiences: ['ruby-devs', 'polyglot'],
    featured: false,
  },
  {
    id: 'kotoshu-lsp',
    name: 'kotoshu-lsp',
    tagline: 'Language Server Protocol server',
    description:
      'Inline squiggles, quick-fixes, and hover suggestions in every LSP-capable editor — VS Code, Neovim, Emacs (lsp-mode / eglot), JetBrains, Helix, Zed. Diagnostics carry ranked suggestions as code actions.',
    repo: 'https://github.com/kotoshu/kotoshu-lsp',
    install: 'gem install kotoshu-lsp',
    lang: 'Ruby · LSP over stdio',
    status: 'live',
    audiences: ['editors', 'multilingual'],
    featured: true,
  },
  {
    id: 'kotoshu-server',
    name: 'kotoshu-server',
    tagline: 'Self-hostable HTTP API',
    description:
      'A Sinatra/Puma service exposing /v1/check, /v1/suggest, /v1/detect over JSON, with an OpenAPI 3.1 spec and a Docker image. The deployment surface for every non-Ruby SDK.',
    repo: 'https://github.com/kotoshu/kotoshu-server',
    install: 'gem install kotoshu-server',
    lang: 'Ruby · HTTP',
    status: 'live',
    audiences: ['polyglot', 'ci-cd'],
    featured: true,
  },
  {
    id: 'kotoshu-python',
    name: 'kotoshu (Python)',
    tagline: 'Engine in-process + HTTP client',
    description:
      'One PyPI package: the Rust engine as an abi3 wheel for offline checking, and the kotoshu-server client with typed dataclasses — check, suggest, detect, correct.',
    repo: 'https://github.com/kotoshu/kotoshu-py',
    install: 'pip install kotoshu',
    lang: 'Python · 3.10+',
    status: 'live',
    audiences: ['polyglot'],
  },
  {
    id: 'kotoshu-js',
    name: 'kotoshu-js',
    tagline: 'TypeScript client',
    description:
      'Fetch-based client with full TypeScript types for Node 18+, Deno, Bun, and browsers. Published as @kotoshu/client 0.1.0 on npm.',
    repo: 'https://github.com/kotoshu/kotoshu-js',
    install: 'npm install @kotoshu/client',
    lang: 'TypeScript · Node 18+',
    status: 'live',
    audiences: ['polyglot'],
  },
  {
    id: 'kotoshu-go',
    name: 'kotoshu-go',
    tagline: 'Go client',
    description:
      'Idiomatic Go client — context.Context everywhere, typed errors, APIError with IsResourceNotSetup. Tagged v0.1.0 and resolvable via the Go module proxy.',
    repo: 'https://github.com/kotoshu/kotoshu-go',
    install: 'go get github.com/kotoshu/kotoshu-go@v0.1.0',
    lang: 'Go · 1.21+',
    status: 'live',
    audiences: ['polyglot'],
  },
  {
    id: 'action-kotoshu',
    name: 'action-kotoshu',
    tagline: 'GitHub Action',
    description:
      'One line to spell-check a repo in CI: directory mode, CI baselines, dictionaries cached between runs, and SARIF in the GitHub Security tab. Tagged v2.',
    repo: 'https://github.com/kotoshu/action-kotoshu',
    install: 'uses: kotoshu/action-kotoshu@v2',
    lang: 'YAML · Composite action',
    status: 'live',
    audiences: ['ci-cd'],
    featured: true,
  },
  {
    id: 'docker-kotoshu-ci',
    name: 'docker-kotoshu-ci',
    tagline: 'Docker CI image',
    description:
      'Pre-warmed Ruby image with the gem and English dictionary baked in — docker run and check, no per-run downloads. Published as ghcr.io/kotoshu/ci (1.0.13).',
    repo: 'https://github.com/kotoshu/docker-kotoshu-ci',
    install: 'docker run --rm -v "$PWD:/work" -w /work ghcr.io/kotoshu/ci check README.md',
    lang: 'Docker · ruby:3.4-slim',
    status: 'live',
    audiences: ['ci-cd'],
  },
  {
    id: 'dictionaries',
    name: 'dictionaries',
    tagline: 'Hunspell dictionaries — 98 languages',
    description:
      'The content repo behind every spelling check: Hunspell .aff/.dic pairs with per-language license metadata, fetched on demand by the LanguageCache.',
    repo: 'https://github.com/kotoshu/dictionaries',
    lang: 'Data · Hunspell format',
    status: 'live',
    audiences: ['multilingual', 'ruby-devs'],
  },
  {
    id: 'frequency-list-kelly',
    name: 'frequency-list-kelly',
    tagline: 'Kelly frequency tiers',
    description:
      'Kelly Project frequency lists that rank suggestions by real-world usage — high-frequency corrections surface first.',
    repo: 'https://github.com/kotoshu/frequency-list-kelly',
    lang: 'Data · JSON tiers',
    status: 'live',
    audiences: ['multilingual'],
  },
  {
    id: 'models-fasttext-onnx',
    name: 'models-fasttext-onnx',
    tagline: 'FastText → ONNX embeddings',
    description:
      'FastText crawl vectors converted to ONNX upstream, downloaded on demand by the ModelCache for context-aware reranking and out-of-vocabulary handling.',
    repo: 'https://github.com/kotoshu/models-fasttext-onnx',
    lang: 'Data · ONNX, 300-dim',
    status: 'live',
    audiences: ['ruby-devs'],
  },
  {
    id: 'kotoshu.github.io',
    name: 'kotoshu.github.io',
    tagline: 'This website & playground',
    description:
      'The site you are reading, plus the browser playground that talks to any running kotoshu-server.',
    repo: 'https://github.com/kotoshu/kotoshu.github.io',
    lang: 'Astro · Vue islands',
    status: 'live',
    audiences: ['editors'],
  },
]
