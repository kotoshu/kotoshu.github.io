export type DocsSectionId = 'start' | 'clients' | 'reference' | 'extend' | 'adopt'

export interface DocsSection {
  id: DocsSectionId
  label: string
}

export interface DocsPageMeta {
  /** '' is the docs landing page → /docs; otherwise /docs/{slug} */
  slug: string
  title: string
  nav: string
  description: string
  section: DocsSectionId
  keywords: string
}

export const DOCS_SECTIONS: DocsSection[] = [
  { id: 'start', label: 'Getting started' },
  { id: 'clients', label: 'Clients & channels' },
  { id: 'reference', label: 'Reference' },
  { id: 'extend', label: 'Extend' },
  { id: 'adopt', label: 'Adopt' },
]

/** Flat order = reading order (drives prev/next). */
export const DOCS_PAGES: DocsPageMeta[] = [
  {
    slug: '',
    title: 'Documentation',
    nav: 'Overview',
    section: 'start',
    description:
      'Everything about using Kotoshu well: the two-stage resource model, the CLI, the Ruby API, configuration, caches, measured performance, plugins, and how to move over from another checker.',
    keywords: 'docs documentation manual guide overview contents index',
  },
  {
    slug: 'cli',
    title: 'The kotoshu CLI',
    nav: 'CLI',
    section: 'start',
    description:
      'The kotoshu command: setup, check (text, files, stdin, interactive), formats (text, JSON, SARIF), cache management, exit codes, and environment variables.',
    keywords: 'cli command line kotoshu check setup interactive sarif json format cache exit code',
  },
  {
    slug: 'developer-workflow',
    title: 'Developer workflow',
    nav: 'Developer workflow',
    section: 'start',
    description:
      'Diff-aware checking with kotoshu check --diff and --staged, commit-message checks with --commit-msg and the opt-in convention tier, safe kotoshu fix with a confidence threshold, hook examples, the action diff-only input, and the measured comparison against typos-cli and codespell.',
    keywords:
      'diff staged git changed lines commit message commit-msg conventions subject imperative pre-commit hook fix auto-fix dry-run threshold json patch grammar action diff-only typos codespell benchmark',
  },
  {
    slug: 'windows',
    title: 'Kotoshu on Windows',
    nav: 'Windows',
    section: 'start',
    description:
      'gem install kotoshu on Windows: the tested Ruby versions, path handling, the onnxruntime soft dependency, and the honest status of the native extension.',
    keywords: 'windows win32 powershell gem install onnxruntime native extension rust rb_sys path xdg',
  },
  {
    slug: 'clients/python',
    title: 'Python client',
    nav: 'Python',
    section: 'clients',
    description:
      'pip install kotoshu: the Rust engine in-process through an abi3 wheel (offline word-level checking, the default) and the kotoshu-server HTTP client as the http extra — one package.',
    keywords: 'python pip pypi kotoshu abi3 wheel native offline client http check suggest detect',
  },
  {
    slug: 'clients/javascript',
    title: 'JavaScript client',
    nav: 'JavaScript',
    section: 'clients',
    description:
      'npm install @kotoshu/client: typed HTTP client for Node, Deno, Bun, and browsers, plus the @kotoshu/wasm engine for offline checking in-process.',
    keywords: 'javascript typescript npm node deno bun browser client wasm offline createWasmDictionary',
  },
  {
    slug: 'clients/rust',
    title: 'Rust engine',
    nav: 'Rust',
    section: 'clients',
    description:
      'cargo add kotoshu: the engine itself as a crate — Dictionary load, correct, ranked suggest, the C ABI batch format, and the models registry behind the resources feature.',
    keywords: 'rust cargo crates.io crate engine dictionary correct suggest c abi batch kosh registry',
  },
  {
    slug: 'clients/go',
    title: 'Go client',
    nav: 'Go',
    section: 'clients',
    description:
      'go get github.com/kotoshu/kotoshu-go: the Go client over the HTTP API — check, suggest, detect, correct, all context-aware.',
    keywords: 'golang go get client http check suggest detect context apierror',
  },
  {
    slug: 'clients/http',
    title: 'HTTP API server',
    nav: 'HTTP API',
    section: 'clients',
    description:
      'kotoshu-server: JSON endpoints over Rack, Sinatra, and Puma — check, suggest, detect, health, version, languages, plus the LanguageTool-compatible /v2/check and /v2/languages. The contract every SDK speaks.',
    keywords: 'http api server rest json sinatra puma rack endpoints v1 v2 check suggest detect docker self-host languagetool',
  },
  {
    slug: 'clients/migrate-from-languagetool',
    title: 'Migrating from LanguageTool',
    nav: 'From LanguageTool',
    section: 'clients',
    description:
      'Moving a self-hosted LanguageTool deployment to kotoshu-server: endpoint and option mapping, model and memory sizing, the known gaps, and an air-gapped checklist.',
    keywords: 'migrate migration languagetool language tool v2 check v2 languages endpoint mapping options air-gapped memory sizing rss grammar models batch metrics',
  },
  {
    slug: 'clients/lsp',
    title: 'Editor integration via LSP',
    nav: 'Editor (LSP)',
    section: 'clients',
    description:
      'gem install kotoshu-lsp: diagnostics, quick-fixes, and hover suggestions in Neovim, VS Code, Emacs, and any editor that speaks the Language Server Protocol.',
    keywords: 'lsp language server editor neovim vscode emacs eglot lsp-mode diagnostics code action hover',
  },
  {
    slug: 'clients/action',
    title: 'GitHub Action',
    nav: 'GitHub Action',
    section: 'clients',
    description:
      'kotoshu/action-kotoshu@v2: spell-check files or whole trees in CI, apply baselines, cache dictionaries between runs, and upload SARIF to the Security tab.',
    keywords: 'github action ci sarif security tab workflow yaml prewarm cache fail_on_error',
  },
  {
    slug: 'clients/mcp',
    title: 'MCP server',
    nav: 'MCP server',
    section: 'clients',
    description:
      'kotoshu-mcp: a local-first Model Context Protocol server over stdio — check_text, suggest_word, grammar_correct and detect_language as read-only MCP tools, reading only the gem cache.',
    keywords: 'mcp model context protocol agent claude stdio json-rpc tools check grammar detect suggest local offline',
  },
  {
    slug: 'clients/browser',
    title: 'Browser extension',
    nav: 'Browser',
    section: 'clients',
    description:
      'kotoshu-browser: an offline Manifest V3 extension that underlines misspellings and offers ranked suggestions in textarea, input and contenteditable fields with the Kotoshu wasm engine. No text leaves the page.',
    keywords: 'browser extension chrome firefox manifest v3 offline spell check suggestions contenteditable textarea wasm privacy',
  },
  {
    slug: 'clients/github-app',
    title: 'GitHub App',
    nav: 'GitHub App',
    section: 'clients',
    description:
      'kotoshu-github-app: a self-hosted GitHub App that proofreads pull request changes and posts one review with inline suggested-change comments, with baseline, include/exclude and kotoshu:disable-* support.',
    keywords: 'github app pull request review bot suggested change inline comment baseline directives self-host grammar',
  },
  {
    slug: 'clients/textlint',
    title: 'textlint rule',
    nav: 'textlint',
    section: 'clients',
    description:
      'textlint-rule-kotoshu: run Kotoshu from textlint — per-misspelling messages with the CLI positions and suggestions, and a fixer for the top suggestion.',
    keywords: 'textlint rule kotoshu spellcheck fixer npm node markdown',
  },
  {
    slug: 'clients/vale',
    title: 'Vale bridge',
    nav: 'Vale',
    section: 'clients',
    description:
      'kotoshu-vale: map Kotoshu spell-check diagnostics into Vale JSON and line output formats, optionally merged with vale --output=JSON.',
    keywords: 'vale kotoshu bridge json line merge ci spellcheck',
  },
  {
    slug: 'clients/mkdocs',
    title: 'MkDocs plugin',
    nav: 'MkDocs',
    section: 'clients',
    description:
      'mkdocs-kotoshu: run Kotoshu over MkDocs documentation sources before the build — diagnostics in build output with the CLI offsets and exit-code contract, failing the build on findings by default.',
    keywords: 'mkdocs mkdocs-plugin kotoshu spell check documentation build plugin diagnostics',
  },
  {
    slug: 'clients/sphinx',
    title: 'Sphinx extension',
    nav: 'Sphinx',
    section: 'clients',
    description:
      'sphinx-kotoshu: run Kotoshu over Sphinx documentation sources before the build — diagnostics in build output with the CLI offsets and exit-code contract, failing the build on findings by default.',
    keywords: 'sphinx sphinx-extension kotoshu spell check documentation build extension diagnostics',
  },
  {
    slug: 'clients/docusaurus',
    title: 'Docusaurus plugin',
    nav: 'Docusaurus',
    section: 'clients',
    description:
      'kotoshu-docusaurus-plugin: spell-check Docusaurus docs and blog sources at postBuild with the Kotoshu CLI, log file:line:column diagnostics, and fail the build on findings.',
    keywords: 'docusaurus plugin kotoshu spellcheck docs blog postbuild fail build',
  },
  {
    slug: 'clients/obsidian',
    title: 'Obsidian plugin',
    nav: 'Obsidian',
    section: 'clients',
    description:
      'kotoshu-obsidian: an Obsidian desktop plugin that underlines misspellings in the Markdown editor and offers ranked Kotoshu suggestions through the local kotoshu CLI, with settings for language, command and personal words.',
    keywords: 'obsidian plugin kotoshu spell check editor markdown cli desktop suggestions personal words',
  },
  {
    slug: 'clients/jetbrains',
    title: 'JetBrains plugin',
    nav: 'JetBrains',
    section: 'clients',
    description:
      'kotoshu-jetbrains: a JetBrains IDE plugin that starts kotoshu-lsp through the IntelliJ Platform LSP API, so diagnostics, quick-fixes and hover suggestions work in IntelliJ IDEA 2025.3+.',
    keywords: 'jetbrains intellij idea plugin lsp kotoshu-lsp editor diagnostics quick fixes hover',
  },
  {
    slug: 'clients/nix',
    title: 'Nix flake',
    nav: 'Nix',
    section: 'clients',
    description:
      'kotoshu/kotoshu-nix: a Nix flake providing the kotoshu CLI (1.0.25) and kotoshu-server (1.2.5) from pinned RubyGems packages with no network during the build.',
    keywords: 'nix flake nixos kotoshu kotoshu-server devshell package pinned rubygems',
  },
  {
    slug: 'clients/homebrew',
    title: 'Homebrew tap',
    nav: 'Homebrew',
    section: 'clients',
    description:
      "kotoshu/homebrew-tap: Homebrew formulae for the kotoshu CLI and kotoshu-server — precompiled platform gems with pinned checksums, installed into Homebrew's own GEM_HOME.",
    keywords: 'homebrew tap brew formula kotoshu kotoshu-server ruby gem install macos linux',
  },
  {
    slug: 'api',
    title: 'Ruby API',
    nav: 'Ruby API',
    section: 'reference',
    description:
      'The Kotoshu module facade — correct?, suggest, check, check_file, setup, detect_language — plus the Spellchecker, resource bundle, and result objects.',
    keywords: 'ruby api kotoshu module correct suggest check setup spellchecker facade bundler',
  },
  {
    slug: 'grammar',
    title: 'Grammar correction',
    nav: 'Grammar correction',
    section: 'reference',
    description:
      'Neural grammar correction with the published grammar models: setup and cache, decode thresholds, the grammar_correct API, CLI, HTTP and LSP surfaces, and the limits.',
    keywords: 'grammar correction neural gector tagger grammar_correct onnx model serving thresholds fetch grammar models',
  },
  {
    slug: 'explainable-edits',
    title: 'Explainable edits for learners',
    nav: 'Explainable edits',
    section: 'reference',
    description:
      'kotoshu explain and Kotoshu.explain: offline learner reports with an eleven-class taxonomy, edits with offsets and before/after text, a short why per class, Kelly vocabulary bands, the JSON shape and the opt-in local learner profile.',
    keywords:
      'explain explainable edits learner report taxonomy error class tense agreement article preposition plural word form word choice spelling punctuation capitalisation why frequency kelly bands profile json',
  },
  {
    slug: 'rule-packs',
    title: 'Rule packs and plain language',
    nav: 'Rule packs',
    section: 'reference',
    description:
      'Named rule tiers on the grammar engine: ISO/IEC house style, OIML SMART writing style, legal drafting and plain language, with readability scores, advisory WCAG relations, AsciiDoc/Metanorma checks and inline disabling.',
    keywords: 'rule packs profile plain language readability flesch lix wcag a11y iso oiml legal metanorma asciidoc shall passive nominalisation acronym',
  },
  {
    slug: 'localization-qa',
    title: 'Localization QA',
    nav: 'Localization QA',
    section: 'reference',
    description:
      'kotoshu l10n check and Kotoshu::L10n: checks for XLIFF, gettext PO, JSON i18n, Flutter ARB, Android XML and Apple .strings and .xcstrings catalogs — spelling, untranslated segments, glossary adherence, placeholder integrity, ICU MessageFormat syntax and locale punctuation.',
    keywords:
      'localization l10n translation catalog xliff po gettext arb android strings xcstrings glossary untranslated placeholder icu messageformat punctuation sarif',
  },
  {
    slug: 'postcorrect',
    title: 'Post-correction for ASR and OCR',
    nav: 'Post-correction',
    section: 'reference',
    description:
      'kotoshu postcorrect and Kotoshu::Postcorrect: non-word correction for ASR transcripts and OCR text with look-alike, diacritic, OCR confusion, join, split and dictionary edit-sweep rules, text, JSON and SARIF output, and the measured synthetic and RED-ACE results.',
    keywords:
      'postcorrect post-correction asr ocr transcript speech recognition optical recognition confusion table homoglyph diacritic edit sweep join split red-ace sarif vocabulary',
  },
  {
    slug: 'personalization',
    title: 'Local personalization and opt-in ranking',
    nav: 'Personalization',
    section: 'reference',
    description:
      'Kotoshu suggestion ranking: the opt-in local learner that reranks accepted corrections and personal words on this machine, the Metaphone phonetic key switch, and the opt-in typo-retrieval layer — with off switches, storage, measured effects and limits.',
    keywords:
      'personalization personal learner accepted suggestions ranking rerank decay soundex metaphone phonetic typo retrieval bi-encoder opt-in kotoshu_personalization',
  },
  {
    slug: 'cjk',
    title: 'CJK lane',
    nav: 'CJK lane',
    section: 'reference',
    description:
      'Kotoshu for Chinese, Korean and Japanese: variant-pure Chinese pinyin and homophone candidate generation, the Korean spacing rule tier, spacing-aware dictionary lookups, the CJK spelling task builder, and the measured status of each piece.',
    keywords:
      'cjk chinese korean japanese pinyin homophone spacing 띄어쓰기 korean spacing han kana zh-hans zh-hant cscd lcsts jwtd candidate coverage',
  },
  {
    slug: 'configuration',
    title: 'Configuration',
    nav: 'Configuration',
    section: 'reference',
    description:
      'Programmatic settings, KOTOSHU_* environment variables, kotoshu.cfg, priority order (flags > env > programmatic > defaults), and the personal dictionary.',
    keywords: 'configuration config options env environment variables kotoshu.cfg defaults personal dictionary',
  },
  {
    slug: 'caching',
    title: 'Caching & resources',
    nav: 'Caching & resources',
    section: 'reference',
    description:
      'Where dictionaries, frequency lists, and models live (XDG paths), the two-stage setup/resolve lifecycle, TTLs, integrity checks, and cache commands.',
    keywords: 'cache caching resources dictionaries models download xdg ttl setup resolve manifest offline tier tiers fluency mini full model size',
  },
  {
    slug: 'techniques',
    title: 'The techniques behind Kotoshu',
    nav: 'Techniques',
    section: 'reference',
    description:
      'A complete catalog of the engineering techniques used across the engines, models, and delivery channels, each with its measured effect.',
    keywords: 'techniques sweep index soundex keyboard layouts damerau hunspell conformance tiers int8 quantization hybrid retrieval bi-encoder packs keyless provenance',
  },
  {
    slug: 'performance',
    title: 'Performance',
    nav: 'Performance',
    section: 'reference',
    description:
      'Measured, not promised: whole-text check latency (1-33 ms per 100 words), per-language suggestion sweeps, model tier sizes from the registry, and the tuning knobs - personal dictionary, baselines, tier, backend.',
    keywords: 'performance latency benchmark speed milliseconds sweep suggest check throughput tier size tuning personal dictionary baseline backend ruby native wasm',
  },
  {
    slug: 'plugins',
    title: 'Plugins & custom dictionaries',
    nav: 'Plugins',
    section: 'extend',
    description:
      'Registering suggestion algorithms, custom dictionary backends, per-language modules, and project dictionaries — extending the engine without forking it.',
    keywords: 'plugin plugins custom dictionary backend register algorithm extend language module hook',
  },
  {
    slug: 'ignores',
    title: 'Ignoring words, baselines & the pre-commit hook',
    nav: 'Ignores & baselines',
    section: 'adopt',
    description:
      'Inline ignore directives per document format, CI baselines that freeze existing spelling debt, and the shipped pre-commit hook — the three tools for real-world prose.',
    keywords: 'ignore suppress disable-line disable-next-line disable-file baseline ci debt pre-commit hook inline directive',
  },
  {
    slug: 'integrations',
    title: 'Framework integrations — Rails, RSpec, Rake & Jekyll',
    nav: 'Integrations',
    section: 'adopt',
    description:
      'The Rails/ActiveModel spelling validator with its options, RSpec matchers that print each misspelling with suggestions, rake kotoshu:check, and the Jekyll generator that fails the build on new errors.',
    keywords: 'integrations rails activemodel validates spelling validator rspec matcher expect_words be_spelled_correctly rake task jekyll generator pre-commit action ci',
  },
  {
    slug: 'migration',
    title: 'Migrating from hunspell & aspell',
    nav: 'Migration',
    section: 'adopt',
    description:
      'Moving existing documents and CI from hunspell, aspell, or cspell: what maps directly, what converts, and the behavior differences to expect.',
    keywords: 'migration migrate from hunspell aspell cspell codespell switch port convert',
  },
  {
    slug: 'comparison',
    title: 'Comparison with other checkers',
    nav: 'Comparison',
    section: 'adopt',
    description:
      'Kotoshu next to hunspell, aspell, cspell, and LanguageTool: architecture, languages, semantic ability, dependencies, and where each one wins.',
    keywords: 'comparison versus hunspell aspell cspell languagetool codespell differences tradeoffs',
  },
  {
    slug: 'enterprise',
    title: 'Enterprise deployment and compliance',
    nav: 'Enterprise & air-gapped',
    section: 'adopt',
    description:
      'Air-gapped install of kotoshu-server with Docker and Helm, what is in the box, the CycloneDX ML BOM and image SBOM, licences, the EU AI Act Article 50 note, and the procurement FAQ.',
    keywords: 'enterprise air-gapped airgapped offline helm kubernetes docker sbom bom cyclonedx compliance procurement security licence license eu ai act article 50',
  },
]

export function docsPath(slug: string): string {
  return slug === '' ? '/docs' : `/docs/${slug}`
}

export function docsNeighbors(slug: string): { prev?: DocsPageMeta; next?: DocsPageMeta } {
  const idx = DOCS_PAGES.findIndex((p) => p.slug === slug)
  if (idx === -1) return {}
  return {
    prev: idx > 0 ? DOCS_PAGES[idx - 1] : undefined,
    next: idx < DOCS_PAGES.length - 1 ? DOCS_PAGES[idx + 1] : undefined,
  }
}
