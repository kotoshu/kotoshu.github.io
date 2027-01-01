import { LANGUAGE_STATS } from './languages'

/**
 * Use cases — the jobs that teams bring to Kotoshu.
 *
 * Each entry names the people (audience ids from AUDIENCES), the problem in
 * plain terms, the mechanism that answers it, and the channels to start with.
 * Every figure traces to a measured artifact in src/data/grammar-models.ts,
 * src/data/languages.ts, or the documentation pages linked below.
 */
export interface UseCase {
  id: string
  kanji: string
  /** Section title. */
  title: string
  /** One-sentence outcome. */
  headline: string
  /** The situation and its challenge, in complete sentences. */
  problem: string
  /** What Kotoshu does about it, in complete sentences. */
  approach: string
  /** Capabilities, each a complete sentence. */
  capabilities: string[]
  /** Measured evidence, cited with its protocol. */
  evidence?: string
  /** Audience ids this use case serves (see src/data/audiences.ts). */
  audiences: string[]
  /** Where to start: the documentation pages for this use case. */
  channels: { label: string; href: string }[]
  /** The one install line for this use case. */
  install?: string
  /** Project ids this use case draws on (see src/data/projects.ts). */
  projects: string[]
}

export const USE_CASES: UseCase[] = [
  {
    id: 'docs-standards',
    kanji: '文書',
    title: 'Technical documentation and standards',
    headline: 'A specification, manual or standard keeps its spelling from the first draft to the published text.',
    problem:
      'A specification, manual or standard passes through many writers and many revisions, and one misspelt term can survive review and reach the published text. The teams that write such documents keep them in Git as Markdown or AsciiDoc files, review them in pull requests, and publish them in several languages.',
    approach:
      'Kotoshu checks the text in the terminal, in the editor and in the pull request, and it reads Markdown and AsciiDoc alongside plain text. Project ignore lists and CI baselines record the accepted words and findings in the repository, so a gate fails only on what is new.',
    capabilities: [
      '`kotoshu check` walks a directory and checks every `.md`, `.markdown`, `.mdx`, `.asciidoc`, `.adoc`, `.rst` and `.txt` file it finds, with text, JSON and SARIF 2.1.0 output and stable exit codes.',
      'The Language Server Protocol server reports diagnostics as the writer types and offers ranked quick fixes in VS Code, Neovim, Emacs, JetBrains, Helix and Zed.',
      'The GitHub Action reads the same ignore list and baseline, annotates the pull request through SARIF in the GitHub Security tab, and caches dictionaries between runs.',
      'Grammar models are published per language and run inside the same engine; the English model scores F0.5 0.6082 on the official CoNLL-14 M² scorer, decoded from the shipped artifact.',
    ],
    audiences: ['editors', 'ci-cd'],
    channels: [
      { label: 'CLI reference', href: '/docs/cli' },
      { label: 'Developer workflow', href: '/docs/developer-workflow' },
      { label: 'Ignores & baselines', href: '/docs/ignores' },
      { label: 'Editor (LSP)', href: '/docs/clients/lsp' },
      { label: 'GitHub Action', href: '/docs/clients/action' },
      { label: 'Grammar models', href: '/grammars' },
    ],
    install: 'gem install kotoshu',
    projects: ['kotoshu', 'kotoshu-lsp', 'action-kotoshu'],
  },
  {
    id: 'editors',
    kanji: '編集',
    title: 'Editors and writing tools',
    headline: 'The writer sees the correction where the text is and applies it with one keystroke.',
    problem:
      'A writer notices a misspelling after the document is published, when the correction is expensive; a check that reports only after the fact does not help the text that is being written. The writer needs the diagnostic inside the editor, next to the sentence, with a fix that can be applied in place.',
    approach:
      'The kotoshu-lsp Language Server Protocol server runs the engine over the editor text as it changes, publishes diagnostics on open and on change, and offers code actions for the top suggestion and the personal dictionary. A hover over a flagged word shows the ranked candidates with their confidence, and inline ignore directives in the document format keep the project vocabulary out of the findings.',
    capabilities: [
      'Diagnostics follow edits with debouncing, and one server serves VS Code, Neovim, Emacs (lsp-mode / eglot), JetBrains, Helix and Zed.',
      'Code actions change the word to the top suggestion or add it to the personal dictionary; hover shows the ranked candidates with confidence.',
      'Inline ignore directives and personal dictionaries keep the vocabulary of the project out of the findings.',
      'The engine runs in process on the writer\'s machine; the check path reads only the local cache and never touches the network.',
    ],
    audiences: ['editors'],
    channels: [
      { label: 'Editor (LSP)', href: '/docs/clients/lsp' },
      { label: 'Explainable edits', href: '/docs/explainable-edits' },
      { label: 'Configuration', href: '/docs/configuration' },
      { label: 'Ignores & baselines', href: '/docs/ignores' },
    ],
    install: 'gem install kotoshu-lsp',
    projects: ['kotoshu-lsp', 'kotoshu'],
  },
  {
    id: 'ci-gate',
    kanji: '検査',
    title: 'Pull-request quality gates',
    headline: 'A pull request fails on a new typo before the text reaches the main branch.',
    problem:
      'The prose of a repository — readme files, documentation and comments — changes in pull requests, and a misspelling that passes review becomes part of the released text. A check that runs on the whole tree at every change reports thousands of known findings and hides the one that is new.',
    approach:
      'action-kotoshu runs kotoshu on the repository and compares the findings with a committed baseline, so a pull request fails only on the findings it introduces. The findings reach the pull request as SARIF 2.1.0 annotations in the GitHub Security tab, the dictionaries cache between runs, and the Docker image ships the same engine for pipelines outside GitHub.',
    capabilities: [
      'The GitHub Action takes a files pattern, a language and a baseline file; the baseline is initialized with `kotoshu baseline init` and committed.',
      'The output is SARIF 2.1.0, JSON or text, with stable exit codes: 0 clean, 1 errors, 2 usage, 3 not set up.',
      'The Docker image `ghcr.io/kotoshu/ci` is a pre-warmed Ruby image with the gem and the English dictionary baked in, so a check needs no per-run download.',
      'Directory mode checks Markdown, AsciiDoc, reStructuredText, MDX and plain text with automatic per-file language detection.',
    ],
    audiences: ['ci-cd'],
    channels: [
      { label: 'GitHub Action', href: '/docs/clients/action' },
      { label: 'Developer workflow', href: '/docs/developer-workflow' },
      { label: 'Ignores & baselines', href: '/docs/ignores' },
      { label: 'Caching & resources', href: '/docs/caching' },
      { label: 'CLI reference', href: '/docs/cli' },
    ],
    install: 'uses: kotoshu/action-kotoshu@v2',
    projects: ['action-kotoshu', 'docker-kotoshu-ci', 'kotoshu'],
  },
  {
    id: 'plain-language',
    kanji: '平易',
    title: 'Plain language and accessibility review',
    headline: 'A draft is checked for long sentences, passive voice, rare words and undefined acronyms, with readability scores for the reviewer.',
    problem:
      'Plain-writing and accessibility programmes ask writers to keep sentences short, use common words, state who acts and define acronyms, and reviewers need a deterministic first pass over long documents. A general grammar model does not report sentence length, passive voice or readability, and most plain-language linters are English-only, word-list driven and disconnected from the rest of the checker.',
    approach:
      'The `plain` rule pack runs on the same original rule engine as the grammar tier: sentence length, long paragraphs, passive voice as a part-of-speech pattern, nominalisations, complex words by frequency band, undefined acronyms, double negatives and nested clauses. Local readability scores are reported per document and per paragraph with the formula and its language applicability named, and each finding carries the advisory WCAG 3.1 guideline it relates to. Nothing in the tier is a conformance test or a substitute for a reader.',
    capabilities: [
      '`kotoshu check --profile plain` works on the CLI, the Ruby API, the HTTP server and the LSP server, in text, JSON and SARIF; JSON and SARIF carry the readability block.',
      'Readability scores are Flesch Reading Ease, Flesch-Kincaid grade, LIX, Automated Readability Index and Coleman-Liau, per document and per paragraph; syllable scores apply to English only and the character-based scores apply to every language.',
      'Each finding carries its stable rule ID, rationale and the advisory WCAG 3.1 relation; the ISO/IEC house-style, OIML SMART and legal-drafting packs cover requirement wording, defined terms and cross-references on the same engine.',
      'AsciiDoc and Markdown sources are checked on prose only, and `Kotoshu::Tasks::MetanormaTask` fails a Metanorma document build on error-severity findings.',
    ],
    audiences: ['editors', 'ci-cd'],
    channels: [
      { label: 'Rule packs & plain language', href: '/docs/rule-packs' },
      { label: 'CLI reference', href: '/docs/cli' },
      { label: 'HTTP API', href: '/docs/clients/http' },
      { label: 'Editor (LSP)', href: '/docs/clients/lsp' },
    ],
    install: 'gem install kotoshu',
    projects: ['kotoshu', 'kotoshu-server', 'kotoshu-lsp'],
  },
  {
    id: 'product-integration',
    kanji: '組込',
    title: 'Products and applications',
    headline: 'A product adds spell checking and grammar correction without sending text to a third party.',
    problem:
      'A product team wants to add checking to an editor, a form or a writing surface, and the text being checked is customer content that may not leave the network of the product. The team also has to reach the engine from its own language: Python, JavaScript, Go, Rust or Ruby.',
    approach:
      'kotoshu-server exposes the engine over JSON at /v1/check, /v1/suggest and /v1/detect, with an OpenAPI 3.1 description and a Docker image; typed clients exist for Python, JavaScript and Go, and the engine itself is a Rust crate with wasm and abi3 wheel builds. A team can therefore host the service inside its own network or embed the engine in process.',
    capabilities: [
      'The HTTP API serves /v1/check, /v1/suggest and /v1/detect over JSON with an OpenAPI 3.1 spec, and the Docker image carries a healthcheck.',
      '`pip install kotoshu` is one package: the Rust engine in process through an abi3 wheel and the kotoshu-server HTTP client as the `http` extra.',
      '`npm install @kotoshu/client` is the typed HTTP client for Node, Deno, Bun and browsers, and `@kotoshu/wasm` runs the engine in the browser.',
      '`cargo add kotoshu` is the engine crate, and `go get kotoshu-go` is the Go client over the HTTP API.',
      'The language is detected from the text, and dictionaries, frequency lists and ONNX semantic models resolve on demand.',
    ],
    audiences: ['polyglot', 'ruby-devs'],
    channels: [
      { label: 'HTTP API', href: '/docs/clients/http' },
      { label: 'Python client', href: '/docs/clients/python' },
      { label: 'JavaScript client', href: '/docs/clients/javascript' },
      { label: 'Rust engine', href: '/docs/clients/rust' },
      { label: 'Go client', href: '/docs/clients/go' },
    ],
    install: 'gem install kotoshu-server',
    projects: ['kotoshu-server', 'kotoshu-python', 'kotoshu-js', 'kotoshu-go', 'kotoshu-rs'],
  },
  {
    id: 'multilingual',
    kanji: '言葉',
    title: 'Multilingual teams and localization',
    headline: 'One installation checks every language a team publishes in.',
    problem:
      'A team that publishes documentation in several languages otherwise keeps a separate checker and a separate dictionary per language, and a language that is not installed is silently not checked. The team needs the checker to recognize the language of the text and resolve the right resources without a manual step.',
    approach:
      `Kotoshu detects the language from the content across ${LANGUAGE_STATS.detectionLanguages} languages, then resolves the dictionary, frequency list and model that the text needs on demand. ${LANGUAGE_STATS.fullFeature} languages are fully featured with Hunspell affix morphology and semantic reranking, ${LANGUAGE_STATS.dictionariesStaged} dictionaries are staged, and grammar models publish per language through the same pipeline. Chinese and Japanese use their own tokenizers, and the Chinese variants (Hans, Hant-TW, Hant-HK) are kept separate.`,    capabilities: [
      `Automatic language detection covers ${LANGUAGE_STATS.detectionLanguages} languages from document content.`,
      `${LANGUAGE_STATS.fullFeature} languages are fully featured: spelling with affixes, an ONNX semantic model, keyboard-aware suggestions and frequency ranking where Kelly data exists.`,
      `${LANGUAGE_STATS.dictionariesStaged} dictionaries are staged as language modules; a language module installs in one command.`,
      'Chinese, Japanese and Korean are supported with their own tokenizers; zh-Hans-CN, zh-Hant-TW and zh-Hant-HK are separate dictionaries and never mix.',
      'Frequency-ranked suggestions come from the published Kelly tiers where they exist.',
    ],
    audiences: ['multilingual', 'editors'],
    channels: [
      { label: 'Language support matrix', href: '/languages' },
      { label: 'Grammar models', href: '/grammars' },
      { label: 'Configuration', href: '/docs/configuration' },
      { label: 'Ruby API', href: '/docs/api' },
    ],
    install: 'gem install kotoshu',
    projects: ['kotoshu', 'dictionaries', 'frequency-list-kelly'],
  },
  {
    id: 'offline-regulated',
    kanji: '隔離',
    title: 'Offline and regulated environments',
    headline: 'The checker runs on a host that never reaches the internet.',
    problem:
      'Some networks are not connected to the internet at all, and some documents may not leave the host that holds them. A checker that calls a server, or that downloads resources during a check, cannot run in such a place.',
    approach:
      'Kotoshu separates resource acquisition from checking: an explicit setup step downloads dictionaries, frequency lists and models once into a cache and verifies each file by SHA-256, and every check after that reads only from the cache. The only native dependency of the engine is the optional onnxruntime; everything else is the language runtime. The HTTP service, the Docker image and the editor server all run the same engine, and the provenance of every published model is recorded in the source registry and the CycloneDX ML bill of materials.',
    capabilities: [
      'Setup downloads once and verifies each file by SHA-256; the hot path is cache-only and raises instead of touching the network.',
      'The engine runs as pure Ruby or as a Rust extension; onnxruntime is optional, so a host without it still checks spelling.',
      'The Docker image `ghcr.io/kotoshu/ci` is a pre-warmed Ruby image with the gem and the English dictionary baked in, so a check needs no per-run download.',
      'The source registry pins every training source, the run records cite the code revision, and the CycloneDX 1.6 ML bill of materials lists each source with its license, its hashes and its lineage.',
      'Each grammar model card declares the license of the weights and the measurement protocol of every number it states.',
    ],
    audiences: ['ruby-devs', 'polyglot', 'ci-cd'],
    channels: [
      { label: 'Enterprise & air-gapped', href: '/docs/enterprise' },
      { label: 'Caching & resources', href: '/docs/caching' },
      { label: 'Configuration', href: '/docs/configuration' },
      { label: 'HTTP API', href: '/docs/clients/http' },
      { label: 'About — provenance', href: '/about' },
    ],
    install: 'gem install kotoshu',
    projects: ['kotoshu', 'docker-kotoshu-ci', 'kotoshu-server', 'kotoshu-lsp'],
  },
]

/** The properties that distinguish Kotoshu — the answer to "why this and not the other one". */
export interface Distinction {
  jp: string
  title: string
  body: string
}

export const DISTINCTIONS: Distinction[] = [
  {
    jp: '現場',
    title: 'Runs where the text is',
    body:
      'The engine runs inside your process, your editor and your CI job; the check path reads only the local cache and makes no network request. Text stays on the machine it was written on.',
  },
  {
    jp: '一本',
    title: 'One engine, every stack',
    body:
      'The Ruby gem, the Rust core, the command line, the editor server, the HTTP API and the SDKs for Python, JavaScript and Go share one checking core and one frozen conformance contract.',
  },
  {
    jp: '実測',
    title: 'Measured from the shipped artifact',
    body:
      'Every grammar score is decoded from the published ONNX file and scored by the official M² scorer for English or the strict span scorer elsewhere; the protocol and the calibration sweep are stated with each row.',
  },
  {
    jp: '由来',
    title: 'Provenance by construction',
    body:
      'The source registry pins every training source, the run records cite the code revision, and the CycloneDX 1.6 ML bill of materials lists each source with its license, its hashes and its lineage.',
  },
]

/** The kinds of organizations that adopt Kotoshu, grouped by the constraint that brings them. */
export interface CustomerSegment {
  id: string
  title: string
  body: string
  useCases: string[]
}

export const CUSTOMER_SEGMENTS: CustomerSegment[] = [
  {
    id: 'standards-publications',
    title: 'Standards and technical publications',
    body:
      'The teams that write specifications, standards and manuals keep long-lived prose under review in Git; the checker runs on the same files in the editor and in the build, and a baseline records what was accepted.',
    useCases: ['docs-standards', 'ci-gate', 'plain-language'],
  },
  {
    id: 'software-teams',
    title: 'Software teams and open-source maintainers',
    body:
      'Readme files, documentation sites and code comments are checked in the pull request through the GitHub Action, with a committed baseline and SARIF annotations in the GitHub Security tab.',
    useCases: ['ci-gate', 'editors'],
  },
  {
    id: 'localization-teams',
    title: 'Localization and translation teams',
    body:
      'One installation detects the language of each text across 176 languages and resolves the right dictionary, frequency list and model on demand; the Chinese variants stay separate.',
    useCases: ['multilingual', 'docs-standards'],
  },
  {
    id: 'product-teams',
    title: 'Product teams that embed checking',
    body:
      'kotoshu-server, the SDKs and the in-process engines let a product add checking while the text stays inside the network of the product.',
    useCases: ['product-integration'],
  },
  {
    id: 'regulated-organizations',
    title: 'Regulated and air-gapped organizations',
    body:
      'The two-stage resource model keeps the check path offline, and the source registry and the ML bill of materials record where every resource came from.',
    useCases: ['offline-regulated'],
  },
]
