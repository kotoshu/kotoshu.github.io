export type NewsKind = 'release' | 'event' | 'docs'

export interface NewsLink {
  label: string
  href: string
}

/**
 * One news entry — a dictionary entry in the site's catalog voice:
 * the date is the headword's etymology line, the body is the note,
 * set as numbered senses. No blog-engine machinery; this file is the
 * record.
 *
 * Dates are verified against the registries and repository history,
 * never inferred: RubyGems/PyPI/npm/crates.io publish timestamps and
 * git tag dates are the sources of truth.
 */
export interface NewsEntry {
  slug: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  kind: NewsKind
  title: string
  /** One-line summary shown on the index and in feed descriptions. */
  summary: string
  /** Numbered senses — the entry body on /news/{slug}. */
  senses: string[]
  /** See-also links rendered under the senses. */
  links?: NewsLink[]
}

/** Newest first — the index, feeds, and prev/next all read this order. */
export const NEWS: NewsEntry[] = [

  {
    slug: 'kotoshu-2026-in-review-2027-programme',
    date: '2027-01-01',
    kind: 'event',
    title: 'The Kotoshu team wishes the community a happy New Year: 2026 in review and the 2027 programme',
    summary:
      'The Kotoshu team thanks the community and wishes a happy New Year. In 2026 the gem went from 0.7.0 to 1.0.20 with a precompiled Ruby 4.1 engine on every native platform and code-aware checking, the models registry grew from 9 to 55 languages, @kotoshu/wasm went from 0.2.0 to 0.5.0, the ecosystem wave shipped the server, the LSP, the Action and one Python package, the real-error benchmark board was published, and grammar-en reached v0.6.0; the 2027 programme is recorded in the repository issues and plans, with its boundaries stated.',
    senses: [
      'As 2026 closes and 2027 begins, the Kotoshu team thanks everyone who used the engine, its bindings and its models, reported misspellings, filed issues and contributed changes during the year, and wishes the community a happy New Year. The year took Kotoshu from 0.7.0 on 2026-09-05 to 1.0.20 on 2026-12-29: a 1.0 contract frozen on 2026-09-10, a precompiled Rust engine that now resolves on Ruby 4.1 on every native platform, a model registry that grew from 9 to 55 languages in three tiers, a browser engine with semantic reranking and one-fetch language packs, an ecosystem wave of server, editor, CI and Python clients, code-aware checking, and a public record of grammar scores and real-error benchmarks. The 2026 record is in the entries linked below; this entry summarizes the year, states the 2027 programme and records its boundaries.',
      'The gem is the centre of the year. kotoshu 0.7.0 put tiered models behind the kotoshu://models/{lang}/{tier} registry — full at about 120 MB, fluency at about 15 MB as the default, mini at about 3 MB — and the optional Rust extension inside the gem. The 0.7.0 to 0.11.1 span — six days, nine releases — added directory mode, inline ignores, count-based baselines, four framework integrations, thirteen language modules and nineteen keyboard layouts, and 176-language detection. The 1.0 line then froze the public surface on 2026-09-10: the CLI exit codes, the JSON and SARIF output shapes, and the 2,630 conformance vectors that both engines answer to. Release 1.0.2 defaulted the backend to auto and shipped the first five platform gems; 1.0.13 reached twelve artifacts; and 1.0.20, published on 2026-12-29, is the first release in which all ten native platform gems admit Ruby 4.1, so a Ruby 4.1 install resolves the precompiled engine on Linux, macOS and Windows with no compiler. 1.0.20 also carries code-aware checking: Kotoshu.check(text, code: true) splits source-code identifiers into their word parts — camelCase and PascalCase boundaries, acronym runs, underscores — and checks each part at its own offset. Versions 1.0.9 and 1.0.10 were withdrawn from RubyGems on 2026-12-03, each having shipped a small word-to-tag lexicon derived from licensed material; 1.0.11 replaces them.',
      'The language roster grew with the registry. It went from v1.0.1 on 2026-09-03, nine languages in three tiers, to v1.6.0 on 2026-09-10, 55 languages across 383 release assets, with the evaluation gates unmoved: a language that fails its gates ships nothing, and every drop — nds, fi, fo, rw, ie, fur, tlh — is recorded with its reason. The gem\'s full-feature count went from 19 to 35, and 0.11.0 made all 95 staged languages installable through the basic tier. Bucket tables took out-of-vocabulary semantic suggestion to 1.000 resolution for French, Spanish and Russian; language packs collapsed three round trips into one; and the typo-biencoder hybrid — a 0.481 MB character bi-encoder that retrieves the twenty nearest vocabulary entries for the full tier to rescore — won the model bake-off and shipped as a first-class artifact pair, armed by kotoshu setup LANG --typo.',
      '@kotoshu/wasm went from 0.2.0 on 2026-09-06 to 0.5.0 on 2026-09-09: 0.2.0 added loadModel and rerank for the int8 tiers, 0.3.0 fixed the Damerau sweep so Teh ranks The first and definately ranks definitely first, 0.3.1 and 0.3.2 moved the invariants into a per-dictionary index and took full en_US sweeps from seconds to hundreds of milliseconds — the English average at 45 ms — 0.4.0 added 176-language identification through lid-176 and bucket tables, and 0.5.0 added loadPack for the KPK1 container with per-section checksums. @kotoshu/worker 0.1.0 shipped the worker protocol the playground runs. Every release answers to the same 2,630-vector conformance contract as the gem and the crate, and CI enforces latency and wasm memory budgets.',
      'The surface the engine is consumed through arrived in the same year. kotoshu-server, kotoshu-lsp, kotoshu-go and action-kotoshu reached their first releases on 2026-08-01; action-kotoshu v2 added directory mode and baselines; kotoshu-server 0.1.2 answers /v1/detect through lid-176, and kotoshu-lsp reads and updates the personal dictionary. Python consolidated into one package: kotoshu 0.1.1 put the Rust engine inside the wheel as an abi3 extension with the server client as the http extra, and 0.1.3 on 2026-12-22 ships 17 abi3 wheels plus the sdist — one macOS universal2 wheel, manylinux2014 across the glibc arches, musllinux, and Windows x64, x86 and ARM64. Publishing moved to CI-held OIDC trust on RubyGems, npm, crates.io and PyPI, with no stored long-lived credential on the release path.',
      'The grammar models are the project\'s neural layer, and 2026 is the year their measurement became the record. The first public ledger on 2026-10-30 covered nine languages; on 2026-11-25 every published model was re-trained on deberta-v3-base and re-gated on its own fixed benchmark; the completion campaign on 2026-11-28 published German and recorded three rungs that lost their pre-committed gates. The real-learner line moved English twice — v0.4.0-deberta-real at F0.5 0.5808 and v0.5.0-deberta-real-mix at 0.5835 — before v0.6.0-deberta-large-merged on 2026-12-31 took the English CoNLL-14 gate to F0.5 0.6082 (precision 0.6630, recall 0.4570) and the calibrated serving surface at MIN_CONFIDENCE 0.8 to 0.6172, on a 2,795,005-row corpus and the 845 MB large encoder. kotoshu/grammar-cjk v11 shipped at 0.661 and 0.788 on the held-out Chinese sets and 0.319 on Japanese JWTD. Every scorecard row carries a measurement-protocol disclosure, every model carries a CycloneDX 1.6 ML bill of materials, and the Urdu grammar-correction weights moved behind the CLE license boundary on 2026-12-11.',
      'The real-error board is the year\'s most useful honesty. Between 2026-12-17 and 2026-12-19 the shipped artifacts were decoded on public real-error benchmarks: the Chinese·Japanese·Korean union model scores F0.5 0.352 on Kor-Lang8, 0.0727 on KoLLA, 0.1418 on K-NCT, 0.2536 on Kor-Native and 0.1463 on Kor-Learner; 0.0097 on NaCGEC for Chinese; and grammar-uk scores 0.0130 on UA-GEC. Those numbers sit far below the corruption held-out scores the line is tuned on, and the board says so. The German and Russian real-learner candidates also lost their gates on the record. The board is public because a baseline that a replacement must beat is only useful when it is measured from the shipped artifact on the same scorer.',
      'The project states what remains outside the current work. The grammar models other than English have not been measured on the public real-learner benchmarks of their languages; the issues that close that gap are open, not done. The VS Code and Open VSX listings wait on the owner\'s publisher credential: the extension is built and tested, and not yet published. The Urdu POS tagger answers only after an explicit KOTOSHU_UR_POS_MODEL opt-in — there is no implicit download — and the Urdu grammar-correction weights are not publicly downloadable. The Japanese standalone grammar is bounded by its data: synthetic-corruption packs have been its ceiling, and a research-licensed real-learner line is recorded under the owner\'s ruling of 2026-11-20 rather than shipped. Real-word errors — a wrong word that is itself a real word — are still detected by dictionary membership only, because every rung measured against the frozen gate failed it. The 2027 umbrella keeps the standing non-goals: no cloud or API hosting, no unlicensed data and no unmeasured claims; the large English encoder is stated as the large-encoder exception, not the norm.',
      'The 2027 programme is tracked in the repository issues, with acceptance criteria recorded on each item; the umbrella is kotoshu/kotoshu#449. P0 is the real-word gate: a contextual reranker that clears the frozen gate — eligible-token false positives at or below 1% and covered true-top at 60% or better on eval/realword/en.json — unblocks the RealWordAnalyzer, the confusion-table resource and the opt-in real_word: API flag (#418). P1 is English recall: the FCE and NUCLE learner corpora already cleared for training (#501), real-error mining scaled from 6,004 strict rows to a target of 50,000 or more (#502), the multi-teacher agreement filter and Japanese teacher fix (#446), on-policy self-training (#447), and an ensemble-teacher distillation rung with a target gate of F0.5 0.670 or better (#500). P2 covers grammar serving latency — 4 to 11 seconds per sentence at about 1 GB RSS on the non-English rungs — through decode-round measurement, static int8 and QAT quantization lanes (#461) and batching (#420); language coverage; and reproducibility through the public benchmark protocol (#429) and a benchmark row per release (#424). Two standalone items are queued: the enterprise air-gapped deployment pack, Helm chart, SBOM and compliance note (#498), and the on-device GEC leaderboard with a BEA 2027 submission (#503). The open plans in the repository carry the acceptance criteria for the same work: the Checks framework (plan 148), the deberta sentencepiece port and the 250 MB encoder ceiling (plan 152), the multilingual wave residues (plan 150), the real-typo benchmark targets (plan 151) and the Japanese real-data line (plan 153).',
      'The Kotoshu team is grateful to the users, testers and contributors who exercised the engine during 2026, and to the dictionary, frequency-list and model-data projects whose licences and records make the catalog possible. Work in 2027 continues with the rule that has guided this one: measured evidence and complete sentences about limits come before claims. To start, gem install kotoshu resolves 1.0.20 today; kotoshu setup LANG arms the language you need; the changelog, the grammar models page and the news record carry the detail behind every number above. The team wishes the community a happy New Year.',
    ],
    links: [
      { label: 'Install', href: '/install' },
      { label: 'Changelog', href: 'https://github.com/kotoshu/kotoshu/blob/main/CHANGELOG.md' },
      { label: 'RubyGems versions', href: 'https://rubygems.org/gems/kotoshu/versions' },
      { label: 'Grammar models', href: '/grammars' },
      { label: 'The 2027 roadmap umbrella', href: 'https://github.com/kotoshu/kotoshu/issues/449' },
      { label: 'The real-error benchmark board', href: '/news/real-error-benchmark-board' },
    ],
  },

  {
    slug: 'grammar-en-v060-deberta-large-merged',
    date: '2026-12-31',
    kind: 'event',
    title: 'grammar-en v0.6.0-deberta-large-merged: CoNLL-14 gate 0.6082, calibrated 0.6172',
    summary:
      'The public kotoshu/grammar-en model now carries the merged-recipe large rung — deberta-v3-large on 2,795,005 rows (real-mix + W&I+LOCNESS learner rows + mined real errors) — moving the English gate from 0.5835 to 0.6082 and the calibrated serving surface from 0.5884 to 0.6172.',
    senses: [
      'The merged-corpus large candidate — the real-mix (cLang-8 2,354,934 rows + the 400,000-row MEGA slice) plus the W&I+LOCNESS learner rows (34,067) plus the real-error strict mined rows (6,004) = 2,795,005 rows, on microsoft/deberta-v3-large — won its sweep on the official CoNLL-14 M² scorer and is now the published English model. The measurement is the full 1,312-sentence CoNLL-14 test set, decoded four rounds from the shipped artifact and scored with the official M² scorer at `--max_unchanged_words 2`. To try it, run `kotoshu grammar fetch en` once to put the 845 MB artifact in the cache, then `kotoshu grammar correct "He go to school."` prints `He goes to school.` — the example the grammar docs walk through. In Ruby the same call is `Kotoshu.grammar_correct("He go to school.", language: "en")`.',
      'Gate (MIN_CONFIDENCE 0.0): F0.5 0.6082 (P 0.6630, R 0.4570) against v0.5.0-deberta-real-mix at 0.5835 (P 0.6235, R 0.4644). The calibrated view is stronger. The 10-point sweep over MIN_CONFIDENCE reads 0.6082 at 0.0, 0.6091 at 0.1, 0.6091 at 0.2, 0.6095 at 0.3, 0.6105 at 0.4, 0.6126 at 0.5, 0.6147 at 0.6, 0.6167 at 0.7, 0.6172 at 0.8 (best) and 0.6144 at 0.9, and 0.8 is what `serving.json` now ships: 0.6172 F0.5 (P 0.7069, R 0.4093). What does that mean for you? If you pass no `min_confidence`, the decoder takes 0.8 from the artifact, so you get fewer edits than at the gate and more of them right: precision 0.7069, recall 0.4093.',
      'The recipe ladder behind it: deberta-en-real-wi (learner rows on the deberta-v3-base encoder) 0.5930 at the default floor; deberta-en-real-mined (mined rows added) 0.5869 — a measured null; deberta-en-large (real-mix on deberta-v3-large) 0.6090 at the floor / 0.6126 calibrated; the merged corpus on the large encoder 0.6126 at the floor / 0.6172 calibrated — +0.46 pt calibrated over the best single candidate, which cleared the adoption rule. The candidate that did not clear it is on the record too: an FCE-mix build on the v0.6.0 corpus plus 28,196 FCE v2.1 learner rows (2,823,201 rows) reached a gate of 0.6096 but 0.6161 calibrated, and lost 0.30 points at the default 0.5 floor, so the incumbent was kept.',
      'The kotoshu/grammar-en repo carries the new weights (commit 989e15d9) with the card, `serving.json` set to `{"min_confidence": 0.8}` and `calibration.json` recording the sweep; the v0.5.0-deberta-real-mix weights remain in the repo history. The model is 845 MB fp16 (110,783 pieces, 844,761,900 bytes, SHA-256 45c1b0508a6ed6c56216788583b5dd548c2349bdcab172293bb0403ca149c701) — the large-encoder English exception — and decodes the 1,312-sentence CoNLL-14 slice in 172.2 ms/sentence at 4 rounds, MIN_CONFIDENCE 0.0 on the x86-64 runner (kotoshu 1.0.23), peak RSS 3256.3 MB, against 108.8 ms/sentence and 1337.7 MB for the 350 MB v0.5.0 weights. The frozen benchmark row in suggesters-benchmark, re-measured on 2026-12-31 through kotoshu 1.0.24, records 169.2 ms/sentence and 3255.9 MB at the gate and 157.6 ms/sentence at the shipped 0.8 floor.',
      'What the model does is token-level editing, sentence by sentence. The tagger reads a whitespace-tokenized sentence up to four rounds and predicts a label per token — `$KEEP`, `$REPLACE_x`, `$APPEND_x`, `$MERGE_x` or `$DELETE`, plus the transform labels — applying the confident edits and re-tagging. The result carries `corrected` and `edits`, and each edit has `start_offset`, `end_offset`, `before`, `after`, `label` and `confidence`. The same engine is behind the CLI, the Ruby API, the HTTP server (`POST /v1/check` with `grammar_model: true` returns `grammar_corrected` and `grammar_edits`) and the language server, which publishes each edit as a diagnostic when the model is in the cache.',
      'Where does it sit? On the public CoNLL-14 leaderboard the majority-voting ensemble of seven systems leads at 72.8 (Omelianchuk et al., BEA 2024), and zero-shot prompt results from LLMs reach 67.05 to 67.08 (BEA 2026; EMNLP 2026 Findings). The 2019 GECToR baselines, the same sequence-tagging family, score 65.3 to 66.5. The merged large rung sits above the 2018 convolutional seq2seq leaderboard entry (54.79) and about 4.5 to 6 F0.5 points below the GECToR baselines, and the project states the gap rather than rounding it away.',
      'The corpus inherits the Lang-8 research-only terms and the model is published as a research model under CC-BY-NC-SA-4.0, so it is not cleared for commercial use. The gap to the same-architecture GECToR baselines (65.3–66.5) narrows from about seven to eight F0.5 points to about four and a half to six; the single-file CPU ONNX constraint is the project\'s own boundary. Two limitations matter more than the headline. The sentence-level accept head of the v0.5.0 serving surface (which lifted v0.5.0 at MIN_CONFIDENCE 0.3 from 0.5884 to 0.6029) is not carried into the large model, so a sentence whose edit set is weak does not revert to its source: the 0.8 confidence floor is the only filter on the shipped surface. And the memory cost is real: about 3.3 GB of RSS per loaded model against 1.3 GB for v0.5.0. If you need the smaller artifact or the lower memory footprint, stay on v0.5.0-deberta-real-mix; if you want the stronger calibrated score and can spare the memory, move to v0.6.0.',
      'What changed for existing users: the calibrated default moves from 0.3 in v0.5.0-real-mix to 0.8, and the gate rises from 0.5835 to 0.6082. The full protocol and the sweep table are in the model card, on the grammar models page and in the technical report: the official M² scorer on the full 1,312-sentence CoNLL-14 test set for English, four decode rounds from the shipped artifact, and every score measured through the gem\'s serving path. To install it, run `kotoshu grammar fetch en`; the grammar docs cover the CLI, the Ruby API, the HTTP server (where `grammar_model: true` adds `grammar_corrected` and `grammar_edits`) and the LSP diagnostics. If something is wrong with the model, open an issue at kotoshu/kotoshu.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
      { label: 'The model card', href: 'https://huggingface.co/kotoshu/grammar-en' },
    ],
  },

  {
    slug: 'gem-1-0-20-ruby-4-1-every-platform',
    date: '2026-12-29',
    kind: 'release',
    title: 'kotoshu 1.0.20: the precompiled Ruby 4.1 engine on every platform, and code-aware checking',
    summary:
      'kotoshu 1.0.20 moves the native extension to magnus 0.9.5 and restores the Ruby 4.1 slice on both Windows platform gems: all ten native platform gems now admit Ruby 4.1, so a Ruby 4.1 install resolves the precompiled engine on every platform. The release also carries code-aware checking.',
    senses: [
      'kotoshu 1.0.20 was published on 2026-12-29 and is the first release in which the precompiled engine resolves on Ruby 4.1 on every platform: all ten native platform gems declare Ruby >= 3.1, < 4.2.dev (aarch64-mingw-ucrt >= 3.4), so a Ruby 4.1 install on Linux (glibc or musl, x86_64 or arm64, arm-linux), macOS (arm64 or x86_64) or Windows (x64 or ARM64) resolves the platform gem and loads the Rust extension with no compiler.',
      '1.0.19 had left the two mingw-ucrt gems out of the Ruby 4.1 set. Ruby 4.1 makes rb_len_t 64 bits wide on 64-bit Windows (NEWS Feature #22400), and the cross-build dock builds the mingw cross rubies with SIZEOF_RB_LEN_T=8; the magnus binding then in use (0.9.0) passed the 32-bit c_long for every length argument and did not compile against that ABI, so both Windows platform gems kept the Ruby 3.1 to 4.0 cross set and capped below 4.1.dev, with a Ruby 4.1 install there left to compile the extension from source. The earlier wheels of the same arc explain why the cap moved twice in a week: 1.0.15 capped every platform below 4.1 because the preview1-built 4.1 slice was ABI 5 against 4.1.0 final\'s ABI 8; 1.0.19 restored a precompiled 4.1 slice for four hosts by compiling it natively on the final Ruby and merging it into the cross-built gem; the native slice job is retired with 1.0.20.',
      '1.0.20 upgrades the native extension from magnus 0.9.0 to 0.9.5 (with magnus-macros 0.9.1): the dependency floor in ext/kotoshu_native is 0.9.5 and the committed Cargo.lock pins it. magnus 0.9.5, released on 2026-12-28, carries rb_len_t — it uses rb_sys::rb_len_t on Ruby 4.1 and keeps c_long on earlier Rubies — which is what the mingw-ucrt Ruby 4.1 slice needed. The same upgrade brings two interpreter fixes from the 0.9 line: 0.9.3 restores $! when Rust catches a Ruby exception instead of clearing the interpreter\'s unwind state (Ruby bug #22240), and 0.9.4 stops Ruby::warning from treating its argument as a printf format string. The kotoshu-rs engine crate carries the same bump (kotoshu/kotoshu-rs#73).',
      'The cross-build machinery was already in place. Since the rake-compiler-dock 1.13.0 stable images shipped the Ruby 4.1.0 final cross rubies without a Rust toolchain, the release and native-gems workflows build oxidize-rb/rb-sys\'s dock recipe at a pinned commit on the 1.13.0 base, pin the Rust toolchain to 1.100.1, and let cross-gem produce the Ruby 4.1 slice directly; the natively compiled slice and merge step of 1.0.19 are gone. With magnus 0.9.5, both workflows now pass the full ruby set 4.1.0:4.0.7:3.4.11:3.3.12:3.2.11:3.1.7 to every platform, mingw-ucrt included.',
      'The proof ships with the change. Both workflows gained two smoke legs, Smoke test Windows x64 on Ruby 4.1 (windows-2025) and Smoke test Windows ARM64 on Ruby 4.1 (windows-11-arm) — RubyInstaller 4.1.0-1 provides the x64 and arm64 builds — which install the built platform gem on Ruby 4.1 and assert that the loaded native engine is the versioned 4.1 slice (test_installed_gem.rb --slice 4.1). The release verify job\'s Ruby 4.1 coverage guard now requires all ten native platform gems to admit Ruby 4.1 on RubyGems (below 4.2.dev) and no longer asserts a mingw cap; the x64-mingw32 lib-only stub stays outside the set. The final release verified twelve artifacts for 1.0.20 on RubyGems, with the Ruby 4.1 guard printing all ten native platform gems admitting Ruby 4.1.',
      '1.0.20 is also the first release to carry code-aware checking: Kotoshu.check(text, code: true), Kotoshu.check_file(path, code: true) and kotoshu check --code split source-code identifiers into their word parts — camelCase and PascalCase boundaries, acronym runs, underscores in every case style, letter/digit boundaries — and check each part at its own offset, so a misspelling inside helloWroldWorld or wrold_hello is reported as Wrold or wrold where it sits. You turn it on with `kotoshu check --code FILE` on the command line, or with `Kotoshu.check_file(path, code: true)` in Ruby; the report points at the misspelled part of the identifier rather than at the whole token. Prose in comments and string literals is covered, while digits, single letters, letter runs glued to digits (utf8, sha256), short all-caps acronyms, hex literals, hash-like runs, language keywords and URL or email contents are skipped.',
      'The registry makes the coverage countable: since 1.0.13 every release carries twelve artifacts (the ruby source gem, the x64-mingw32 stub, and ten native platform gems). 1.0.13 to 1.0.14 declared Ruby below 4.1.dev everywhere; 1.0.17 to 1.0.18 declared below 4.1.dev after the preview1 withdrawal; 1.0.19 declared below 4.2.dev on four hosts (x86_64-linux, aarch64-linux, arm64-darwin, x86_64-darwin) and kept below 4.1.dev on the other six; 1.0.20 declares below 4.2.dev on all ten native platforms, so Ruby 4.1 coverage is uniform across the native set. The kotoshu-rs engine repository carries the same magnus 0.9.5 bump (kotoshu/kotoshu-rs#73).',
      'What should you adopt? `gem install kotoshu` resolves 1.0.20 today, and the auto backend loads the native engine wherever it is present. The backend has defaulted to auto since 1.0.2, so nothing needs setting. On Ruby 3.1 through 4.0 the precompiled platform gems were already complete. On Ruby 4.1, 1.0.20 gives you the precompiled engine on every native platform, and the pure-Ruby source gem remains for any other platform or for anyone who sets KOTOSHU_BACKEND=ruby. If you run Ruby 4.1 on Windows, musl Linux or arm-linux, this is the release that removes the source build. The docker image ghcr.io/kotoshu/ci is published at 1.0.20 alongside the gem. One limitation stays: the x64-mingw32 stub carries no native engine and is outside the ten-platform set.',
      'Provenance: the version bounds above are read from the RubyGems version list for 1.0.20 (twelve artifacts: the ruby source gem, the x64-mingw32 stub, and ten native platform gems, published 2026-12-29 15:00 to 15:10 UTC); the magnus version from crates.io (0.9.5, 2026-12-28) and the committed Cargo.lock; the smoke legs, cross ruby set and verify guard from the workflows in kotoshu/kotoshu at the 1.0.20 tag; the code-aware API from the 1.0.20 changelog.',
    ],
    links: [
      { label: 'Install', href: '/install' },
      { label: 'The gem', href: 'https://rubygems.org/gems/kotoshu' },
    ],
  },

  {
    slug: 'kotoshu-1-0-release-train',
    date: '2026-12-28',
    kind: 'release',
    title: 'kotoshu 1.0.0 to 1.0.19: from the stability freeze to the precompiled Ruby 4.1 engine',
    summary:
      'Twelve per-version notes in one hundred and seven days, folded into one entry: the frozen 2,630-vector contract, ranking made deterministic by construction, the compiler taken out of the install, typo arming turned into a download, and the Ruby 4.1 slice withheld and then rebuilt on 4.1.0 final.',
    senses: [
      'kotoshu 1.0.0 was tagged on 2026-09-10 and kotoshu 1.0.19 on 2026-12-26: one hundred and seven days, twenty version numbers, eighteen of them still installable. This entry replaces the twelve per-version notes the site published across that span, and their URLs now resolve here. The through-line is a single one — 1.0 froze a behavioral contract, and everything after it worked on making that contract answer identically on machines the project never sees: first by taking the environment out of the answer, then by taking the compiler out of the install, and finally by carrying the contract across a Ruby runtime ABI change that happened in public.',
      'The freeze itself named what would not move: the strict two-stage resource model, in which setup is never implicit and the hot path never downloads; the CLI exit codes 0 through 3 and the JSON and SARIF output shapes; the `kotoshu.resources/v1` registry schema and the /v1 HTTP prefix; the extension points for custom dictionary types and suggestion algorithms; and the behavioral contract itself, the set of 2,630 frozen conformance vectors that the Ruby and Rust engines must both match byte for byte, enforced by CI jobs in both repositories.',
      'The last blocker before the cut was found by running the audit checklist, not by a user: suggestion ranking silently changed when the frequency cache passed its 7-day TTL, because the reader fell back to a differently-curated local dataset. It was fixed, tested with the cache deliberately expired, and a compare job added so the invariant cannot drift silently again. 1.0.1 then closed the last dataset-divergence path by construction — the gem embeds the frozen Kelly frequency tiers, the frequency provider falls back from the cache to the embedded tiers before the local YAML file, and the embedded table is generated from the same arrays the Rust engine compiles in, with provenance and the upstream checksum stored inside the file. The empty-cache conformance comparison over all 2,630 vectors passes byte for byte with no cache present at all.',
      '1.0.2 took the compiler out of the install for the first time. Five platform gems — x86_64-linux, aarch64-linux, arm64-darwin, x86_64-darwin and x64-mingw-ucrt — ship the compiled extension inside the gem, each built natively on its own runner, and the CI matrix proves every one by installing the platform gem into a toolchain-free environment and asserting that the native engine engages. The backend default became `auto` at the same time: the native engine when the extension loads, pure Ruby when it does not, with `KOTOSHU_BACKEND=native` and `KOTOSHU_BACKEND=ruby` still forcing an engine explicitly. No output changed anywhere, and both engines stay pinned to the frozen 2,630-vector contract.',
      '1.0.5 turned a derivation into a download. `kotoshu setup LANG --typo` ends with the language\'s 26 MB KTM1 matrix in the cache, and an install set up before the matrices existed picks one up on its next setup run instead of deriving the index at load time. Arming measures about half a second where deriving took 25 to 45 seconds; German, the language where the hybrid\'s benchmark win is largest, arms in 511 ms against 44.9 s derived. The engine records which path won — `Kotoshu::Typo::Engine#armed_via` answers `:matrix` or `:derived`, and `kotoshu setup --list` prints per-resource detail such as `en: spelling, model, typo, typo-matrix`. A weekly workflow compares the extension\'s kotoshu-rs pin against main and fails loudly with the fix recipe, and the release verify job installs the shipped gem and asserts the native surface before green-lighting a cut. The model registry gained a fetchability gate in the same arc: every primary, mirror and vocabulary URL is probed with ranged requests on each pull request and before every release, so a dead mirror cannot reach a tag.',
      '1.0.6 was the honesty release. An expired-but-present cache resolves instead of raising, so TTL means refresh-at-setup and never absence-at-read; `Dictionaries::Catalog` fetches from the `v1` branch, ending a run in which every catalog download had been a 404 against a branch the dictionary repository abandoned; `NgramSuggest` no longer crashes with `comparison of Array with Array` when tied root scores span mixed dictionary entry shapes; and no dead URL leaves the library, because `model_url`\'s defensive else had built a URL that 404\'d twice over and now raises honestly. A prebuilt matrix also states the sha of the exact full-tier vocabulary it was derived over, so an arm that does not pair with the cached tier derives instead of answering wrong slates. `sig/kotoshu.rbs` parses for the first time, all 32 example walkthroughs run, and `kotoshu-lsp` 0.1.2 floors on the 1.0 engine line.',
      '1.0.9 widened what the engine answers at all: grammar-rule tiers for fourteen languages, ninety-plus original rules with each verified unambiguous in clean text and Serbian intentionally absent on documented grounds, alongside the rubyzip constraint relaxing to >= 2.3, < 4, so Bundler resolves rubyzip 3.4.0 alongside kotoshu and the GHSA-47m2-wp7j-p9vc path-traversal flagging clears for downstream apps. The release also closed a seventeen-day gap between merged fixes and RubyGems, with the version bump landing on a release branch under the kotoshu-ci identity so future cuts cannot be blocked by branch protection. It did not stay installable: 1.0.9 and 1.0.10 were withdrawn from RubyGems on 2026-12-03 because each shipped `lib/kotoshu/grammar/data/ur_pos_sample_lexicon.json`, a word-to-tag list derived from licensed material that the license does not allow us to distribute; 1.0.11 replaces both, and nothing else in those releases changes.',
      '1.0.12 shipped the project\'s own record inside the gem: the Source Registry and ML BOM Specification ratified at version 1.0.0, run-envelope capture in the training job specifications behind a privacy gate that keeps contract-restricted lines out of public records, the corpus-recipe scripts and the deberta-es, deberta-fr and deberta-ru lane configurations the restored language states were trained from, and the published ML bill of materials under `sbom/`. The dependency on lutaml-model became lutaml at 0.12 or newer, the Jekyll documentation bundle moved into its own Gemfile so the two dependency sets can no longer conflict, and the NOTICE now states that the Urdu spelling dictionary package is built from Wiktionary and is not a CLE derivative.',
      '1.0.13 finished the platform story for the Rubies that existed: a precompiled gem for every RubyGems platform, twelve artifacts — `ruby` for source, x86_64-linux, aarch64-linux, x86_64-linux-musl, aarch64-linux-musl, arm-linux, arm-linux-musl, arm64-darwin, x86_64-darwin, x64-mingw-ucrt, aarch64-mingw-ucrt, and an x64-mingw32 stub — cross-compiled with oxidize-rb/actions/cross-gem over rb-sys-dock for Ruby 3.1 through 4.0, and smoke-tested on their own hosts for the Rust engine loading with the auto default. The extension loader also learned to look for the per-Ruby-ABI binary that cross-compiled gems carry, with the flat path as fallback, and the RubyGems verify guard was raised from 6 artifacts to the full twelve.',
      'The registry makes the arc countable. RubyGems holds 1 artifact for 1.0.0, 6 for 1.0.2 (the source gem plus the first five platform gems), 6 for 1.0.12, and 12 from 1.0.13 onward — with one visible hole: 1.0.16, published on 2026-12-26, carries 4. Every date in this entry is a registry publish timestamp or a git tag date; every artifact count above is the registry\'s own answer.',
      '1.0.14 extended the platform gems to Ruby 4.1 on the rake-compiler-dock 1.13 image, whose Ruby set — 4.1.0-preview1 alongside 4.0.7, 3.4.11, 3.3.12, 3.2.11 and 3.1.7 — is passed through `RUBY_CC_VERSION`, which rb-sys-dock reads directly when --ruby-versions is omitted. It also carried the Ractor support merged after 1.0.13: the public API (`Kotoshu.correct?`, `.suggest`, `.check`, `grammar_check`, `detect_language`, the language and dictionary registries, and the native engine) runs from non-main Ractors, with per-Ractor state in `Kotoshu::RactorLocal` and static tables published shareable. JSON parsing and generation moved to `Yeptris::JSON` from the yeptris runtime dependency instead of the `json` gem, and `Kotoshu::Native::LidModel#detect` began returning the typed `Kotoshu::Language::Detection`.',
      'Ruby 4.1.0 was released on 2026-12-25 and declares binary ABI 8; the dock image the cross-builds use was built on 2026-12-07 and carries 4.1.0-preview1, ABI 5. A release Ruby performs no ABI gate when it loads an extension, so the preview1-built Ruby 4.1 slice shipped in 1.0.14 loaded on 4.1.0 final — verified on ruby 4.1.0, revision 149c31e378 — against a superseded ABI. 1.0.15 withdrew the slice: the same twelve artifacts, and every platform gem declaring Ruby >= 3.1 and < 4.1.dev (aarch64-mingw-ucrt from 3.4), so a Ruby 4.1 install resolves the source gem and builds the extension through the rb-sys stable-API fallback. The native-gems workflow gained a Ruby 4.1 leg that installs the source gem with a Rust toolchain and asserts that the native engine loads, proving the published-form path a Ruby 4.1 user actually takes. The sibling gems withheld the same leg (lutaml/lutaml#1937, parsanol/parsanol#701).',
      'The cap had a cost, and 1.0.17 paid it back. Inside the cross-build dock the host Ruby is 4.1.0-preview1, so the bundle could not install the lutaml 0.12.48 platform gems that cap below 4.1, and the lutaml source build fails for every target but the host platform; 1.0.16 therefore published only 4 of the 12 artifacts. 1.0.17 pins lutaml 0.12.47 in the dock bundle only, while `RUBY_CC_VERSION` is set, and all ten platform gems build again; the root Cargo workspace also excludes `vendor/` and `tmp/` so a Ruby 4.1 source build under `vendor/bundle` is not mistaken for a workspace member. It added `Kotoshu::LutamlCompat` too: on Ruby 4.1 with a prebuilt lutaml before 0.12.48 it sets `Lutaml::Model::Config.native_kv_lane` to `:ruby`, the lane that returns before the extension is probed, so the preview1-built slice that segfaulted in `register_plan` is never loaded. A source-built lutaml, lutaml 0.12.48 and later, and a lane the host chose explicitly keep their setting, and the rake matrix now runs its Ruby 4.1 ubuntu and macOS legs as required on the 4.1.0 final runtime.',
      '1.0.19 is where the line stands. rake-compiler-dock 1.13.0 (2026-12-26) ships Ruby 4.1.0 final images but no Rust toolchain, and the rbsys images that add Rust still carry preview1 (oxidize-rb/rb-sys#816), so the Ruby 4.1 slice is compiled natively on the final Ruby — ubuntu-22.04 x86_64 and arm64, the dock image base at glibc 2.35, and macos-15 arm64 and macos-15-intel with the 11.0 deployment target — and merged into the cross-built gem as `lib/kotoshu/4.1/kotoshu_native.<dlext>` by `scripts/merge_ruby_slice.rb`. Those four platform gems declare Ruby >= 3.1 and < 4.2.dev. The musl gems, arm-linux and both mingw-ucrt gems keep the < 4.1.dev cap, because no Ruby 4.1 host exists for them yet and RubyInstaller ships no 4.1; a Ruby 4.1 install there still builds the extension from source, and the precompiled slice follows when the images do (kotoshu/kotoshu#405).',
      'What should you adopt? 1.0.19, the newest version on RubyGems. On Ruby 3.1 through 4.0, `gem install kotoshu` resolves a precompiled platform gem on all ten platforms (aarch64-mingw-ucrt from Ruby 3.4) and installs with no compiler. On Ruby 4.1 the same holds on x86_64-linux, aarch64-linux, arm64-darwin and x86_64-darwin, and on the other six platforms the extension builds from source, so if you are on a musl, arm-linux or Windows host with Ruby 4.1, plan for a Rust toolchain until the cross-build images carry the final Ruby. The backend default has been `auto` since 1.0.2, so nothing needs setting to get the Rust engine. `kotoshu setup LANG --typo` fetches the typo layer\'s prebuilt matrix instead of deriving it, which turns a 25-to-45-second derivation into about half a second of arming. If you are still pinned to 1.0.9 or 1.0.10, move to 1.0.11 or later: RubyGems no longer serves those two. The limitation is the four-host Ruby 4.1 slice: it is compiled natively on the final Ruby and merged into the cross-built gem, and the other six hosts follow when the images carry Ruby 4.1.0 final.',
      'Method and provenance, so the numbers above can be checked: the dates are registry publish timestamps and git tag dates, never inferred; the artifact counts are the RubyGems version list; the timings and scores keep the method their releases stated, with the 2,630-vector conformance comparisons as the frozen contract and the arming timings as per-language measurements on the shipped artifacts. The changelog files the 1.0.12-to-1.0.19 changes under an Unreleased heading rather than under per-version headings, so the per-version attribution here rests on the published entries and the registry\'s own record; the changelog and the compare view carry the line-level detail.',
      '1.0.0 — 2026-09-10 — the stability freeze: the resource model, the exit codes, the output shapes, the registry schema and the 2,630-vector contract frozen, with the frequency-cache TTL blocker fixed on the way.',
      '1.0.1 — 2026-09-11 — deterministic ranking by construction: the frozen Kelly tiers ship inside the gem, and the empty-cache conformance run passes all 2,630 vectors byte for byte.',
      '1.0.2 — 2026-09-12 — the Rust engine installs precompiled: five platform gems, toolchain-free installs proven in CI, and the backend default becomes `auto`.',
      '1.0.5 — 2026-09-14 — typo arming becomes a download: a 26 MB KTM1 matrix per full-feature language, about half a second to arm, and the engine records which path won.',
      '1.0.6 — 2026-09-15 — four fixes and an honest library: expired caches resolve, the dictionary catalog reaches its repository again, the tie-score crash is gone, and no dead URL leaves the library.',
      '1.0.9 — 2026-11-29 — the grammar release: rule tiers for fourteen languages and the rubyzip constraint that clears GHSA-47m2-wp7j-p9vc; withdrawn with 1.0.10 on 2026-12-03 and replaced by 1.0.11.',
      '1.0.12 — 2026-12-12 — the source registry ships with the gem: the specification ratified at 1.0.0, run-envelope capture behind a privacy gate, the bill of materials published, and lutaml at 0.12.',
      '1.0.13 — 2026-12-20 — precompiled platform gems for every RubyGems platform: twelve artifacts, the per-ABI loader path, and the verify guard raised to the full set.',
      '1.0.14 — 2026-12-23 — Ruby 4.1 platform gems, Ractor support across the public API, and JSON through `Yeptris::JSON`.',
      '1.0.15 — 2026-12-25 — the Ruby 4.1 slice withheld: 4.1.0 final declares ABI 8 against the image\'s preview1 ABI 5, so every platform gem caps below 4.1.dev until the images follow.',
      '1.0.17 — 2026-12-26 — Ruby 4.1.0 final support with the complete twelve-artifact set: the dock pin that restores the ten cross-built gems, the pure-Ruby KV lane guard, and the 4.1 CI legs required.',
      '1.0.19 — 2026-12-26 — a precompiled Ruby 4.1 engine for Linux x86_64 and arm64 and both macOS families, merged as `lib/kotoshu/4.1/kotoshu_native.<dlext>`.',
    ],
    links: [
      { label: 'Changelog', href: 'https://github.com/kotoshu/kotoshu/blob/main/CHANGELOG.md' },
      { label: 'Compare v1.0.0...v1.0.19', href: 'https://github.com/kotoshu/kotoshu/compare/v1.0.0...v1.0.19' },
      { label: 'RubyGems versions', href: 'https://rubygems.org/gems/kotoshu/versions' },
      { label: 'Install', href: '/install' },
      { label: 'The Urdu POS tagger and 1.0.11', href: '/news/urdu-pos-tagger-wiktionary-dictionary-1-0-11' },
      { label: 'The hybrid typo-retrieval layer', href: '/news/typo-retrieval-live' },
    ],
  },

  {
    slug: 'kotoshu-0-7-to-0-11-release-train',
    date: '2026-12-28',
    kind: 'release',
    title: 'kotoshu 0.7.0 to 0.11.1: model tiers, 35 languages, and a sweep in under a second',
    summary:
      'Nine releases in six days, folded into one entry: 0.7.0 put tiered models and the Rust extension in the gem, 0.8.0 brought directory mode, ignores, baselines and the framework integrations, 0.9 to 0.11 covered the language map and made the suggestion sweep fast, and 0.11.1 landed half an hour before the 1.0 freeze.',
    senses: [
      'kotoshu 0.7.0 is dated 2026-09-05 and kotoshu 0.11.1 2026-09-10: six days, nine releases — 0.7.0, 0.8.0, 0.9.0, 0.9.1, 0.9.2, 0.9.3, 0.10.0, 0.11.0 and 0.11.1 — and the last cut before the stability freeze. This entry replaces the twelve per-version notes the site published across that span, and their URLs now resolve here. The through-line is the making of the surface 1.0 would freeze: 0.7.0 put tiered models behind a registry and the Rust extension inside the gem; 0.8.0 turned the engine into something a repository runs on itself, with directory mode, inline ignores, baselines and four framework integrations; 0.9.x filled the language map and made the suggestion sweep fast; 0.10.0 gave the CLI the personal dictionary and 176-language detection; and 0.11.x reached every staged language, completed Korean and Nepali, and made the baseline command work on real repositories. The v1.0.0 tag follows the v0.11.1 tag by 27 minutes.',
      'The precondition was the conformance contract. On 2026-09-04 the gem\'s CHECKCOMPOUNDPATTERN replacement semantics — the subtlest rule in the compound family — were ported to the Rust core, and the vector pack was regenerated from the gem\'s engine: all 2,630 frozen vectors, 1,315 `correct` and 1,315 `suggest` cases, pass in the Ruby engine, in the Rust engine and over the C ABI, with both sides of the suite run in CI so behavior cannot drift. 0.7.0 then put that contract in front of users. The model tiers are `full` at about 120 MB, `fluency` at about 15 MB as the new default and `mini` at about 3 MB, resolved through the models repository\'s registry with SHA-256-verified primary, mirror and vocabulary downloads; `KOTOSHU_MODEL_TIER`, `setup --model --tier` and a tier-less legacy-cache bridge keep older caches loading. The optional native extension compiles the Rust core into the gem, `KOTOSHU_BACKEND=ruby|native|auto` selects it, and the Ruby and Rust engines agree on all 2,630 frozen conformance vectors. A confidence cascade skips the ONNX rerank when the composite strategies are already confident — semantic quality where it matters, plain speed where it does not — and the Hunspell correctness run covers CHECKCOMPOUNDPATTERN replacement support, dot-split casing, INITCAP n-gram-root skip and AF alias flag parsing, with the integrational suite at 176 examples and zero failures.',
      '0.8.0, the following day, is the flagship of the span: the whole wave-1 program on RubyGems in one cut, with no new runtime dependencies anywhere. Thirteen language modules and nineteen keyboard layouts arrive together; directory mode — `kotoshu check DIR [DIR ...]` — checks every file with a known text extension under `--include` / `--exclude` control, honoring `.gitignore` and `.ignore` through a standard glob subset and skipping hidden files plus `.git`, `node_modules`, `vendor` and `target` by default, with JSON and SARIF emitting one combined document and single-file and stdin behavior byte-identical to before. Inline ignores and baselines arrive as a pair: `kotoshu:disable-line`, `disable-next-line [WORDS]` and the nestable `disable-file` / `enable-file` block are recognized in each format\'s comment syntax, and `kotoshu baseline init` records existing debt count-based so baselines survive reformatting while `check --baseline` lets covered errors pass, fails new ones and reports stale entries as the debt shrinks. Four integrations ship opt-in and dependency-free — an ActiveModel `SpellingValidator` that raises one validation error per misspelling with the top suggestion in the message, RSpec matchers whose failures list each misspelling and its suggestions, a Rake task over repository text files, and a safe Jekyll generator — plus a pre-commit hook, honestly documented as requiring Ruby and the gem on PATH. The same cut repaired Unicode word detection: extraction had accepted only ASCII letters, so Greek and Ukrainian users could not check any text through the CLI; extraction now follows the configured language\'s tokenizer, keeping the in-word apostrophe for Ukrainian (Мар’яна) and Latin capitals such as Å and Ä for Latin languages, while languages without a script tokenizer keep the historical behavior and the frozen conformance vectors are unchanged. Swedish dictionary loading was fixed alongside: `COMPOUNDRULE )k` uses `)` itself as a flag character, and every flag is now escaped at compile time.',
      'Languages were the other axis. The nineteen-language moment is where the modules first showed their shape: thirteen thin compositions over the shared Latin tokenizer and normalizer, with real care where the script demands it — Turkish dotless-i case folding, Greek final-sigma and accent normalization, and Greek and Cyrillic script tokenizers that keep non-Latin words whole — and keyboard layouts growing from five to nineteen, with the Turkish-Q, Ukrainian-JCUKEN and Greek-Phonetic national grids mirrored from the models-repo eval harness under a drift spec and an eleven-member Latin family carrying the real Nordic å/æ/ø and å/ä/ö keys. 0.9.3 added twelve more languages — ar, id, fa, he, bg, sr, hr, sk, sl, lt, lv and et — taking the roster from 20 to 32 with 49 engine-verified specimens, and fixed the script-aware word regex that had never reached the ar/fa/he tokenizers, so `kotoshu check -l ar|fa|he` finally extracts real words from right-to-left documents. 0.11.0 then stopped gating `setup` on a module: the basic tier derives `AVAILABLE_LANGUAGES` from the dictionaries manifest, so all 95 staged languages install and check, with script-aware tokenizers and per-script keyboard fallbacks applied automatically — modules became upgrades rather than gates. Korean and Nepali reached full feature in the same cut, Korean through a Hangul eojeol tokenizer on the Dubeolsik 2-set grid keyed on jamo per KS X 5002 and Nepali through a Devanagari tokenizer that keeps matras and conjuncts whole on the InScript grid, taking the full-feature count from 33 to 35. The cut also carried the 1.0 public-surface cleanup: the global `DictCommand` leak is fixed, dead command classes and unused aliases are removed, and the experimental checkers are documented.',
      '0.9.0 had already brought Norwegian Bokmål and the `no` alias: registry v1.3.0 ships `nb` converted from fastText\'s Bokmål-dominated `cc.no` while `nn` keeps `cc.nn`, and the gem resolves both `nb` and the ISO macro-language `no` to the same Bokmål module, with å æ ø tokenizing as word characters through the shared Latin tokenizer. The same release fixed the dictionary-mutation bugs first reported in PR #93 — `remove_word` deleted the wrong word after any prior removal, the PlainText length index drifted out of sync on add and remove, and the suggestion hot path could download implicitly, which is now cache-only with offline mode enforced so `KOTOSHU_OFFLINE` genuinely works through default configuration — and `NearestNeighbor` began accepting the full cosine range, so in-vocabulary words no longer crash semantic analysis on rounding drift or true negatives.',
      'The speed story is the span\'s sharpest number. 0.9.1 carried both suggestion-quality changes for gem users: the Damerau edit sweep charges transpositions one step, enumerates substitutions and insertions over the aff TRY string, and validates forms through affix-aware lookup, which puts `Teh` to `The` and `definately` to `definitely` in first place; and the sweep-performance port builds one word index per generate instead of scanning the dictionary per keyboard variant, adds a length pre-gate ahead of the n-gram scan, computes Jaccard in one pass and builds Soundex in reused buffers. Benchmarked on full en_US (48,262 words, MRI 3.4.8, pure-Ruby backend): `Teh` 20.6 s to 0.59 s, `mispellings` 140.2 s to 0.75 s, `recieve` 36.2 s to 0.70 s, `definately` 55.7 s to 0.87 s, `asdfghjkl` 39.6 s to 0.86 s — suggestion outputs byte-identical, the 2,630 conformance vectors untouched, and an equivalence fuzz against the old algorithms over 6,004 find-word inputs, 22,011 soundex inputs and 2,986 similarity pairs found zero mismatches. 0.9.2 lifted the invariants into a lazily memoized per-dictionary index, `Kotoshu::Suggestions::SweepIndex`, which memoizes character lengths, Soundex codes and length buckets on the dictionary at the first sweep: the English average dropped from 1,472 to 661 ms per suggest, the Spanish average from 2,591 to 1,396 ms, and short words gained up to 6.2×, with `Teh` at 185 ms, `wrold` at 656 ms and `gatoss` at 1,249 ms. Mutation safety is explicit — every `add_word`, `remove_word`, `clear` and `merge` path resets the memo, pinned by specs on real Hunspell and PlainText dictionaries. Its twin landed in the browser the same week; that engine has its own entry.',
      '0.10.0 made the CLI honest about the two things every editor integration already had. A word added with `kotoshu personal add` stops being an error on the next check — case-insensitive, no metadata, one load per process, mirroring the editor integration, with `--no-personal` or `KOTOSHU_PERSONAL_DICTIONARY=false` as the opt-out; until then the README story was false on the CLI path. And `Kotoshu.detect_language` returns `{ code, score }` through the native extension over the `kotoshu://models/lid/lid-176` registry artifact pair: 176 languages, about 42 microseconds warm, 55/55 parity with the reference on the frozen corpus (en 0.87, de 0.99, ja 0.998, ar 0.97 live). Pure-Ruby installs keep the 7-language heuristic, and `kotoshu-server` upgrades `/v1/detect` to the 176-language path in 0.1.2.',
      '0.11.1 closed the line by dogfooding: running action-kotoshu@v2 on the gem repository itself surfaced four defects in `baseline init`, all fixed — directories and globs expand exactly like check directory mode; a target matching no file is refused with the same File not found instead of silently vanishing; the personal dictionary is never consulted, so baselines freeze what every machine sees; and file reads scrub invalid bytes. The baseline generator also skips the suggestion sweep whose output it was discarding, which turned 49 CPU-minutes over the gem repository into 84 seconds, and the gate side received the same treatment, so `check --baseline` only generates suggestions for occurrences that will surface: on this repository\'s own CI gate, 1,905 covered occurrences no longer generate suggestions and the check phase dropped from 13 minutes to 14 seconds with identical output. The gem repository now runs its own spellcheck workflow — the sixth repo in the rollout and the first Ruby one, closing the loop that found these bugs.',
      'What should you adopt? 1.0.19, the newest version on RubyGems — the 1.0 release train is its own entry, and 0.11.1 is superseded by it. If you are new to the gem, installing 1.0.19 gives you everything this span built in one step: `kotoshu check DIR` for a repository, `kotoshu baseline init` for existing debt, `kotoshu personal add` for your own words, and `kotoshu setup LANG --model --tier` for a model tier. What this span leaves behind is the surface itself: the tiered model registry and the confidence cascade, directory mode, inline ignores and count-based baselines, the four framework integrations and the pre-commit hook, a language roster that reached 35 full-feature languages and left all 95 staged languages installable, a personal dictionary the CLI actually consults, 176-language detection behind a typed result, and the sweep measurements — 20.6 to 140.2 seconds before, 0.59 to 0.87 seconds after, then a 661 ms English average — that the performance documentation still cites. The limitation of the span is visible in the same numbers: the 661 ms English average is the pure-Ruby backend, and the worst English case in the 0.9.2 measurements, `gatoss`, took 1,249 ms.',
      'Method and provenance, so the numbers above can be checked: the dates are the changelog headings and the RubyGems publish timestamps, and they agree on every version but one — 0.7.0 carries a RubyGems timestamp of 2026-09-04T23:28:06Z, which is 2026-09-05 in the project\'s own time, so this entry follows the changelog heading and the original post. The 27-minute gap between v0.11.1 and v1.0.0 is the difference between their tag commit times. The sweep timings keep the method their releases stated — full en_US of 48,262 words under MRI 3.4.8 on the pure-Ruby backend, with byte-identical outputs and the 2,630-vector conformance run as the contract — and the suite counts are the releases\' own. The changelog carries the line-level detail for all nine versions.',
      '0.7.0 — 2026-09-05 — tiered models behind a registry, the optional Rust extension, the confidence cascade and a Hunspell correctness run, on a 2,630-vector contract both engines answer to.',
      '0.8.0 — 2026-09-06 — the integrations wave: thirteen language modules, nineteen keyboard layouts, directory mode, inline ignores, CI baselines, a pre-commit hook and four framework integrations, plus Unicode word detection and the Swedish affix fix.',
      '0.9.0 — 2026-09-06 — Norwegian Bokmål and the `no` alias, the dictionary-mutation fixes, a cache-only suggestion hot path with offline mode enforced, and the full cosine range in `NearestNeighbor`.',
      '0.9.1 — 2026-09-07 — the Damerau sweep and the indexed sweep: 20.6 to 140.2 seconds become 0.59 to 0.87 seconds on full en_US, with byte-identical outputs.',
      '0.9.2 — 2026-09-07 — the per-dictionary sweep index: the English average drops from 1,472 to 661 ms per suggest and the Spanish average from 2,591 to 1,396 ms.',
      '0.9.3 — 2026-09-07 — twelve more full-feature languages for 32 in total, six national keyboard grids, and the right-to-left word-extraction fix.',
      '0.10.0 — 2026-09-07 — the personal dictionary in the check path, and native 176-language detection through the lid-176 registry pair.',
      '0.11.0 — 2026-09-07 — all 95 staged languages reachable through the basic tier, Korean and Nepali full feature for 35 in total, and the 1.0 public-surface cleanup.',
      '0.11.1 — 2026-09-10 — baselines that work on real repositories: four `baseline init` fixes, and the repository gate drops from 13 minutes to 14 seconds.',
    ],
    links: [
      { label: 'Changelog', href: 'https://github.com/kotoshu/kotoshu/blob/main/CHANGELOG.md' },
      { label: 'Compare v0.8.0...v0.11.1', href: 'https://github.com/kotoshu/kotoshu/compare/v0.8.0...v0.11.1' },
      { label: 'RubyGems versions', href: 'https://rubygems.org/gems/kotoshu/versions' },
      { label: 'The 1.0 release train', href: '/news/kotoshu-1-0-release-train' },
      { label: 'The wasm engine, 0.2.0 to 0.5.0', href: '/news/wasm-0-2-to-0-5-release-train' },
      { label: 'Language support', href: '/languages' },
    ],
  },

  {
    slug: 'wasm-0-2-to-0-5-release-train',
    date: '2026-12-28',
    kind: 'release',
    title: '@kotoshu/wasm 0.2.0 to 0.5.0: reranking, fast sweeps, detection and one-fetch packs',
    summary:
      'Six releases in four days, folded into one entry: 0.2.0 gave the browser the semantic path, 0.3.0 the Damerau sweep, 0.3.1 and 0.3.2 a sweep that finishes in milliseconds, 0.4.0 language identification and out-of-vocabulary buckets, and 0.5.0 a language in one fetch — with @kotoshu/worker 0.1.0 shipping the protocol the playground runs.',
    senses: [
      '@kotoshu/wasm 0.2.0 was published on 2026-09-06 and 0.5.0 on 2026-09-09: four days, six releases — 0.2.0, 0.3.0, 0.3.1, 0.3.2, 0.4.0 and 0.5.0 — and the engine that had been on npm since 0.1.0 as 291 KiB of gzipped WebAssembly became a browser surface with semantic judgement. This entry replaces the six per-version notes the site published across that span, together with the note for @kotoshu/worker 0.1.0, and their URLs now resolve here. The through-line is the browser engine taking, one release at a time, the three things the server already had — a semantic path, a sweep that ranks the right word first, and language identification — and then collapsing the loading story into a single fetch, all of it answerable to the same 2,630-vector conformance contract as the Ruby and Rust engines.',
      '0.2.0 added the semantic path. `loadModel(model_bytes, vocab_bytes)` loads an int8-per-row embedding tier — `mini` about 3 MB, `fluency` about 15 MB — from ONNX bytes plus its `.vocab.json` sibling, returning a `KotoshuModel` that is the wasm twin of the gem\'s ONNX provider, scored in pure Rust; `rerank(model, word, context)` returns the mean-cosine context score in [-1, 1], and 0.0 when the word or every token is out of vocabulary, so suggestion lists can be reordered in the browser the way the server does it. TypeScript declarations ship in the package. The enabling change was in the mirrors: registry mirror URLs send `Access-Control-Allow-Origin: *` while GitHub release assets send no CORS header at all, so a browser tab can resolve a model tier for any of the 55 languages and pull it without a server in between. The package was built and signed by the kotoshu-rs release workflow with a provenance attestation and zero dependencies, and the same morning the Ruby API got its hosted reference — the YARD documentation live at kotoshu.github.io/kotoshu/, served from the site domain and deployed from the gem repository\'s main branch.',
      '0.3.0 fixed what the sweep could even propose. The engine-side change enumerates adjacent transpositions at cost 1, substitutions and insertions over the aff TRY string, and deletions, each validated through affix-aware lookup so that dictionary forms like `definite/IYVP` surface with their surface spelling. Three root causes went: the sweep had only ever enumerated stems, so suffixed words like `definitely` could not appear at any distance; the INITCAP form `The` was lookup-valid but charged case plus transposition as two steps; and the phonetic and keyboard strategies carried private edit-distance copies that still charged swaps double. Acceptance on full en_US, byte-identical across both engines: `Teh` to `The` at rank 1 and `definately` to `definitely` at rank 1, with `recieve` to `receive` and `wrold` to `world` unregressed. `semanticSuggest(model, word, k)` joined the same surface — the int8 tier embeds an out-of-vocabulary word through its character n-grams and returns the nearest vocabulary words, candidate generation the edit-distance sweep cannot produce — and the playground merges those neighbors into suggestion lists ahead of its context rerank, labeled with their cosine. The playground itself grew instrumentation: every artifact download reports a phase-labeled byte bar, checking reports the busy dot and elapsed milliseconds, the misspellings pane sweeps with per-word spinners and a done-of-total count, and the suggestion popover closes with a sweep and rerank timing footer. 2,630 conformance vectors were regenerated for the new sweep with zero divergence between the Ruby and Rust engines.',
      '0.3.1 made it fast. A full en_US sweep had been taking seconds — `Teh` at 3.6 s, `recieve` at 17.3 s and `mispellings` at 38.4 s measured over the published 0.3.0 module — because four allocation and scan patterns compounded per dictionary word: `find_word` scanned the whole word list per keyboard variant with a lowercase allocation per word, the n-gram strategy built a map of String trigrams per dictionary word, Soundex allocated a String per word, and the edit loops allocated a fresh char vector per word. The sweep now builds one word index per call (an exact set plus a lowercase-form map, borrowed for words already lowercase), packs trigrams into fixed-width integer keys in a reused scratch map with a length pre-gate, compares fixed Soundex keys, and reuses char buffers. Outputs are byte-identical — the 2,630 conformance vectors all pass — while the benchmark set returns the same lists in `Teh` 320 ms, `mispellings` 189 ms, `definately` 145 ms and `recieve` 93 ms. The playground began sweeping as one batch at the same time: the misspellings pane sends a single message for all its words, the worker walks the queue with a yield between words so a popover click jumps ahead, and a fresh check replaces the pending batch instead of stacking behind it.',
      '0.3.2 moved the invariants out of the query. The 0.3.1 rewrite still walked the whole word list per sweep, decoding each word before its gate — the length window, the Soundex code, the n-gram length bound — all values that never change with the query. 0.3.2 builds them once per dictionary: character lengths, Soundex codes packed into four bytes, and length buckets that let the edit-distance sweep touch only its two-length window, with word-list order restored before the ranking sort so tie order and outputs are untouched. The average per sweep dropped for Portuguese from 1,398 to 423 ms with the worst case from 1,931 to 656 ms, for Spanish from 522 to 89 ms, for Norwegian from 346 to 277 ms, for German from 184 to 148 ms, for Russian from 226 to 205 ms, for Italian from 144 to 127 ms, and for English from 52 to 45 ms. The one remaining limitation is a short French word whose length window covers a dense slice of the French vocabulary — the floor for this algorithm as frozen by the conformance contract.',
      '0.4.0 brought identification and out-of-vocabulary reach. `loadLid` and `detectLanguage` carry the lid-176 model, about 1 MB plus its vocabulary, through the registry v1.4.0 mirror: the playground\'s detect control loads it once, scores the editor text, and proposes a language switch — it never auto-switches an explicit choice. Bucket-table siblings for English and German close the model-side `Teh` gap: n-grams absent from the vocabulary fall back to hashed bucket rows, while in-vocabulary behavior stays byte-identical.',
      '0.5.0 collapsed the loading story. `loadPack(packBytes)` parses the KPK1 container, verifies the checksum of every section before constructing anything, and returns dictionary and model handles, with the model already bucket-attached when the pack carries a bucket table; the playground uses it for English, German and Portuguese, so three or more round trips collapse into one, and per-artifact loading remains the fallback for languages without a pack. The package published through keyless publishing after the owner cleared a publishing-policy setting on the npm side. Around it, @kotoshu/worker 0.1.0 shipped the protocol the playground runs: `createEngine(onMessage)` covers load, check, suggest-batch, semantic and detect, plus a ready `new Worker()` entry and the pure semantic-merge half, and it runs in the browser and in Node with the same pinned resources and the same caching and no install step. CI now enforces what docs used to claim — latency gates (en 56 ms average against a 120 ms budget, pt 346 against 700) and frozen wasm memory ceilings (en 46.9 of 64 MB resident with tier and buckets).',
      'What should you adopt? @kotoshu/wasm 0.5.0 with @kotoshu/worker 0.1.0. Use `loadPack` where a language has a pack — English, German and Portuguese at the end of this span — and per-artifact loading everywhere else. If you want the semantic tier, call `loadModel` plus `rerank`; if the text\'s language is unknown, `loadLid` plus `detectLanguage` gives you 176-language identification; and where the edit-distance sweep cannot propose the word, `semanticSuggest` returns the nearest vocabulary neighbours. Nothing here needs a server: the mirrors are CORS-open, the artifacts are checksum-verified, and the engine answers to the same 2,630-vector contract as the gem and the crate. If you ship a language without a pack, expect one fetch per artifact: `loadPack` is available only where a pack exists.',
      'Method and provenance: the dates are npm publish timestamps — 0.2.0, 0.3.0 and 0.3.1 on 2026-09-06, 0.3.2 and 0.4.0 on 2026-09-07, and 0.5.0 together with @kotoshu/worker 0.1.0 on 2026-09-09. The original posts dated 0.3.0 and 0.3.1 to 2026-09-07 and 0.5.0 to 2026-09-10; the registry timestamps are the record, and this entry follows them. The timings are the benchmarks their releases stated over the pinned dictionaries, the byte-identical claims are the conformance runs, and the latency and memory figures are CI-enforced budgets rather than aspirations. The npm channel and the publishing trust behind it are covered in the ecosystem entry.',
      '0.2.0 — 2026-09-06 — semantic reranking in the browser: `loadModel` and `rerank` over the int8 tiers, CORS-open mirrors for all 55 languages, and the YARD reference live.',
      '0.3.0 — 2026-09-06 — the Damerau sweep ranks the right word first: `Teh` to `The` and `definately` to `definitely` at rank 1, and `semanticSuggest` joins the surface.',
      '0.3.1 — 2026-09-06 — sweeps complete in under a second: `Teh` 3.6 s to 320 ms, `mispellings` 38.4 s to 189 ms, outputs byte-identical.',
      '0.3.2 — 2026-09-07 — the per-dictionary sweep index: Portuguese 1,398 to 423 ms average, Spanish 522 to 89 ms, English 52 to 45 ms.',
      '0.4.0 — 2026-09-07 — 176-language identification through lid-176, and bucket tables that reach out-of-vocabulary misspellings for English and German.',
      '0.5.0 — 2026-09-09 — a language in one fetch: the KPK1 container, per-section checksums, and bucket-attached model handles from `loadPack`.',
      '@kotoshu/worker 0.1.0 — 2026-09-09 — the playground protocol ships on npm as `createEngine`, with latency and memory gates enforced in CI.',
    ],
    links: [
      { label: '@kotoshu/wasm on npm', href: 'https://www.npmjs.com/package/@kotoshu/wasm' },
      { label: '@kotoshu/worker on npm', href: 'https://www.npmjs.com/package/@kotoshu/worker' },
      { label: 'kotoshu-rs', href: 'https://github.com/kotoshu/kotoshu-rs' },
      { label: 'Playground', href: '/playground' },
      { label: 'The models registry, v1.0.1 to v1.6.0', href: '/news/models-registry-9-to-55-languages' },
    ],
  },

  {
    slug: 'models-registry-9-to-55-languages',
    date: '2026-12-28',
    kind: 'release',
    title: 'The models registry v1.0.1 to v1.6.0: 9 to 55 languages, buckets, packs and a typo hybrid',
    summary:
      'Six registry releases in a week, folded into one entry: nine languages in three tiers became 55 behind unmoved eval gates, bucket tables carried semantic suggestion past the vocabulary, language packs collapsed three round trips into one, and a bake-off produced the typo-biencoder hybrid that beats the full tier.',
    senses: [
      'The models registry — the `kotoshu://models/{lang}/{tier}` catalog served by kotoshu/models-fasttext-onnx — went from v1.0.1 on 2026-09-03 to v1.6.0 on 2026-09-10: a week, six releases with posts of their own, and the model data behind the gem\'s tiers, the browser engine\'s semantic path and the typo layer\'s hybrid. This entry replaces those six posts, and their URLs now resolve here. The through-line is a catalog that grows only where a gate says yes: nine languages in three tiers with checksums and licenses; then 22, 54 and 55 languages with the evaluation gates unmoved; then bucket tables that let semantic suggestion reach words the vocabulary lacks; then language packs and the model bake-off that produced the typo-biencoder hybrid. Every language that does not ship is recorded with its reason, and the evidence behind the gates was published in the same arc.',
      'v1.0.1 set the shape. One registry, addressed as `kotoshu://models/{lang}/{tier}`, resolves every model with SHA-256 checksums, license and minimum engine version, and clients try the primary URL, then the mirror, then the vocabulary. Nine languages ship in `full`, `fluency` and `mini`: `fluency` is int8 over the top 50,000 words and near-lossless, `mini` is the wasm and edge tier at about 3 MB, and `full` at about 120 MB also serves from a media-host mirror so the first setup does not lean on release bandwidth. Per-tier evaluation reports are published for each language.',
      'v1.1.0 added the thirteen batch-one languages whose dictionaries exist — ca, cs, da, el, hu, it, nl, pl, ro, sv, tr, uk and vi — for 22 languages and 66 registry resources, with the gates unmoved: every fluency tier holds rank correlation 0.9999 with top-1 of at least 0.958, every mini tier is near-lossless, and a language that fails its gates ships nothing. The keyboard-aware evaluation grew with them — QWERTY and QWERTZ supplements plus curated Turkish-Q, Ukrainian ЙЦУКЕН and Greek-phonetic noise grids — so newcomer languages are judged on their own keyboards. The released `registry.json` is byte-identical to the committed one: local rebuilds reproduce the CI sha256 exactly, so future expansions are verifiable rather than trusted.',
      'v1.2.0 then shipped 32 new languages in three tiers for 54 languages and 162 registry resources. Arabic, Persian and Hebrew arrive as the registry\'s first right-to-left languages, with new dictionaries verified against upstream license headers where none existed. The gates did not move — fluency held at rank correlation 0.97 and top-1 0.95, mini at 0.90 and 0.85, never weakened — and the whole batch clears them comfortably, with fluency at 0.9999 to 1.0000 correlation and mini near-lossless. The keyboard-aware evaluation grew ten more curated national grids. v1.3.0 brought Norwegian Bokmål: nb in three tiers — mini 2.9 MiB, fluency 14.5 MiB, full 114.4 MiB — for 55 languages, 165 resources and 7.1 GiB at ONNX opset 11, behind the same measured per-tier evals that gate every other language.',
      'What did not ship is part of the record. `nds` passed both gates but is ISO 639-2 only, while the registry\'s language contract is two-letter codes; `fi` has no license-clear Hunspell source upstream; and `fo`, `rw`, `ie`, `fur` and `tlh` have no fastText Common Crawl vectors at all. Every drop is recorded with its reason in the README, and by v1.2.0 the candidate pool was exhausted — every convertible language either ships or is dropped for a stated reason, so the coverage backlog is empty. Norwegian needed a decision of its own: fastText publishes no `cc.nb`, so the nb models are converted from `cc.no` and carry Bokmål provenance, with `models/nb/metadata.json` recording the source URL and sha256 of `cc.no.300.vec`, while `nn` ships separately from `cc.nn`, so both written standards of Norwegian are in the registry under their own codes. The registry itself carries no `no` entries; the ISO macro-language code resolves to `nb` on the engine side, which is next-cut gem work rather than part of these releases.',
      'v1.5.0 extended what the semantic path can see. Forty-five new bucket-table siblings of 10 to 12 MB each let `semanticSuggest` embed the out-of-vocabulary n-grams the vocabulary lacks, in every language the fidelity gates passed. French rose from 0.696 to 1.000, Spanish from 0.667 to 1.000 and Russian from 0.623 to 1.000 in out-of-vocabulary resolution on real-corpus probes. Eight languages — ar, cs, fa, he, ja, pl, vi and zh — were rejected on measurement with the gates never weakened, and full ladder evidence is committed for a future decision; Serbian and Swedish ship at K=65536 with a recorded size deviation. The registry held 213 resources at revision 7, and the playground picks up every addition automatically.',
      'v1.6.0 closed the span with two structural changes. A language pack concatenates the dictionary files, the mini tier, the vocabulary and the bucket table into one KPK1 artifact with per-section checksum footers, so three round trips become one; `loadPack` on the wasm surface and pack mode in @kotoshu/worker both fall back to per-artifact loading when no pack exists. And the model bake-off produced a winner: the 0.48 MB typo-biencoder hybrid, which retrieves with the tiny bi-encoder and rescores with fastText, beats the full tier on every real-pair component at 3 to 4 ms per lookup. English gains +6.3 points on top-5 with a confidence interval of +4.9 to +7.7 over 2,509 pairs, German gains +28.6, Spanish gains +10, and no component regresses. The hybrid is registered opt-in as `kotoshu://models/typo/typo-biencoder`, and the candidates rejected on measurement along the way were int4, the MiniLM rerank, ModernBERT and the standalone bi-encoder. The registry then carried 383 release assets, and the lid primary URLs work again after pointing at unattached assets since v1.5.0.',
      'The evidence behind those gates was published in the same arc, on 2026-09-12. Four new 5,000-pair dictionary-grounded typo corpora are verifiable by construction: every correction is a dictionary stem, every misspelling is reachable by a declared keyboard-noise operation, and the whole file is a seeded pure function of the dictionary pin. The headline measurement is that even the full tier can embed only about 1.5% of these realistic misspellings, which quantifies the gap between embedding tiers and actual misspellings and motivates the dictionary sweep. The performance documentation now carries the tier error budget, listing worst-case rank correlation and top-1 agreement across all 55 languages next to the gates that enforce them, so every claim about a cheaper tier carries its measured number. The playground popover gained a report link that opens a pre-filled issue with the word, the offered suggestions, the language and the engine version, and nothing else. The same pass caught the Docker CI image, which could not install kotoshu at all once the native extension shipped; a newly added version guard caught the failure on its first run, and the image now builds the Rust accelerator properly.',
      'What should you adopt? Nothing to install directly: you reach the registry through the engines. `kotoshu setup LANG --model --tier` resolves a tier for any of the 55 languages with `fluency` as the default; `@kotoshu/wasm` 0.5.0 loads a language pack where one exists; and `kotoshu setup LANG --typo` arms the hybrid. The ecosystem wiring of that hybrid — registry v1.7.0, the `--typo` flag in kotoshu 1.0.3, and the same surface cut for Cargo and npm — is its own entry, linked below. If your language was rejected on measurement, the ladder evidence stays in the registry for a future decision, and no gate was weakened to admit it. The limitation is the catalogue itself: eight languages — ar, cs, fa, he, ja, pl, vi and zh — have no bucket-table sibling because they failed the fidelity gates, and `nds`, `fi`, `fo`, `rw`, `ie`, `fur` and `tlh` are dropped for the reasons recorded above, so you should not expect them to appear in a later release without a new source or a new decision.',
      'Method and provenance: the dates are the registry\'s tag dates — v1.0.1 on 2026-09-03, v1.1.0 and v1.2.0 on 2026-09-05, v1.3.0 on 2026-09-06, v1.4.0 on 2026-09-07, v1.5.0 on 2026-09-08 and v1.6.0 on 2026-09-10. The resource counts — 66, 162, 165, 213 and 383 — are the registry\'s own answers at those revisions, and the eval gates and per-tier figures are the ones the releases stated. v1.4.0, the lid-176 mirror the browser\'s detection path loads through, was recorded inside the wasm entry rather than in a post of its own; it is named here so the version line has no gap.',
      '1.0.1 — 2026-09-03 — one registry for nine languages in three tiers: `kotoshu://models/{lang}/{tier}` with SHA-256 checksums, license, minimum engine version and per-tier evaluation reports.',
      '1.1.0 — 2026-09-05 — the thirteen batch-one languages join: 22 languages in three tiers, 66 resources, the gates unmoved, and `registry.json` reproducible byte for byte.',
      '1.2.0 — 2026-09-05 — 32 new languages and the first right-to-left three: 54 languages, 162 resources, and every drop recorded with its reason.',
      '1.3.0 — 2026-09-06 — Norwegian Bokmål with provenance: 55 languages, 165 resources and 7.1 GiB at ONNX opset 11.',
      '1.4.0 — 2026-09-07 — the lid-176 mirror that the browser engine\'s language detection loads through.',
      '1.5.0 — 2026-09-08 — bucket tables for 45 more languages: out-of-vocabulary resolution at 1.000 for French, Spanish and Russian, and eight languages rejected on measurement.',
      '1.6.0 — 2026-09-10 — language packs in KPK1 and the typo-biencoder hybrid, the first alternative model to beat the full tier on every gate.',
    ],
    links: [
      { label: 'models-fasttext-onnx', href: 'https://github.com/kotoshu/models-fasttext-onnx' },
      { label: 'Registry releases', href: 'https://github.com/kotoshu/models-fasttext-onnx/releases' },
      { label: 'The hybrid typo-retrieval layer', href: '/news/typo-retrieval-live' },
      { label: 'Performance docs', href: '/docs/performance' },
      { label: 'The wasm engine, 0.2.0 to 0.5.0', href: '/news/wasm-0-2-to-0-5-release-train' },
      { label: 'Language matrix', href: '/languages' },
    ],
  },

  {
    slug: 'ecosystem-servers-clients-packaging-wave',
    date: '2026-12-28',
    kind: 'release',
    title: 'The ecosystem wave, 2026-08 to 2026-12: servers, LSP, the Action, one Python package',
    summary:
      'Ten release notes in one entry: the LSP, server, Go client and Action reached their first releases, Python, npm and crates.io followed at 0.1.0, publishing moved to CI-held OIDC trust, the server and LSP were republished with their real contents, and Python consolidated from two packages into one abi3 wheel per platform.',
    senses: [
      'The gem was never the whole product. From 2026-08-01, when kotoshu-lsp, kotoshu-server, kotoshu-go and action-kotoshu reached their first releases, to 2026-12-22, when kotoshu 0.1.3 put 17 abi3 wheels on PyPI, the project built the surface the engine is actually consumed through: an HTTP server, a language server, a Go client, a GitHub Action, and Python, JavaScript and Rust packages — published keylessly, and on Python consolidated from two packages into one. This entry replaces the ten release notes the site published across that span, and their URLs now resolve here. The through-line is trust plus reach: each channel had to publish what it claimed, the publishing itself had to run on OIDC trust with no stored credential anywhere, and the Python package had to become one artifact per platform that serves every CPython from 3.10.',
      'The first releases of 2026-08-01 set the roles. `kotoshu-lsp` provides diagnostics, quick-fixes and hover suggestions in any editor that speaks LSP; `kotoshu-server` provides seven JSON endpoints over Rack, Sinatra and Puma, forming the deployment surface for every SDK; `kotoshu-go` and `action-kotoshu` provide a Go client with context-aware methods and a GitHub Action that lands SARIF in the Security tab.',
      'The package channels followed on 2026-09-04 and 2026-09-05, all at 0.1.0. On PyPI, `kotoshu` is the Python client — `Client.check`, `suggest`, `detect` and `correct` over the HTTP API with the same result types the other SDKs use — and `kotoshu-native` is a maturin-built wheel embedding the Rust engine, with `KOTOSHU_BACKEND=native|http|auto` picking the backend and word-level checking running fully offline with no server involved; result handling is identical across backends, the same `Suggestion` rows coming back whether the engine runs in-process or over the wire. On npm, `@kotoshu/client` is the typed HTTP client for Node 18+, Deno, Bun and browsers, covering check, suggest, detect and correct, and `@kotoshu/wasm` is the whole engine compiled to WebAssembly at 291 KiB gzipped, from which a consumer constructs a dictionary out of `.aff`/`.dic` contents and checks words in-process and offline. On crates.io, `kotoshu` 0.1.0 is the Rust core itself, exposing `Dictionary::load`, `correct`, ranked `suggest`, the batch C ABI and the models registry behind the `resources` feature.',
      'Publishing then moved to CI-held trust, on 2026-09-05. npm publishes `@kotoshu/client` and `@kotoshu/wasm` keyless: the release workflow exchanges GitHub\'s OIDC identity for registry trust, and every artifact carries a provenance attestation. crates.io trusted publishing (RFC 3691) is registered and verified for the `kotoshu` crate, the exchange proven by a smoke dispatch before the first release — the first publish of a crate still needs a token, so keyless covers 0.1.1 onward. RubyGems is wired the same way, through the gem\'s release workflow plus the owner-side registration, so `gem push` never runs on a stored credential.',
      'Trust also had to survive a mistake. kotoshu-server 0.1.0 had been published with an empty file list because its gemspec collected files through `git ls-files` in a build environment without git; 0.1.1, on 2026-09-06, ships the real server — `/v1/check` with the optional `model` flag providing cascade-guarded ONNX reranking memoized per language, `/v1/languages` reporting model availability, and boot-time opt-in through `KOTOSHU_SERVER_MODEL_LANGS` and `KOTOSHU_SERVER_MODEL_TIER`, bringing semantic quality to every SDK user with no implicit downloads. kotoshu-lsp 0.1.1 reads the personal dictionary at `~/.config/kotoshu/personal.dic`, reloads it when the file changes, and answers `kotoshu.addToPersonalDictionary` server-side, so adding a word republishes diagnostics in any LSP editor and the flag clears immediately; the first-diagnostic column bug, a −11 offset on didOpen, is fixed as well. Both published through RubyGems trusted publishing — the OIDC exchange, the version bump and the push all ran in CI with no stored credentials. The empty 0.1.0s stay listed, because rubygems does not allow self-yanking versions older than 30 days; install unpinned and you get 0.1.1.',
      'Two days later the surfaces widened. kotoshu-server 0.1.2 makes `POST /v1/detect` return `{ language, confidence, engine }`: lid-176 — 176 languages, with lazy model setup on the first request — when kotoshu >= 0.10.0 and the native extension can load the model, and the 7-language heuristic otherwise, which covers old gems, `KOTOSHU_BACKEND=ruby`, offline setup failures and `KOTOSHU_DETECT=heuristic`. Setup failures log once and degrade; never a 5xx. The release also fixed a pre-existing failing build on main, where `App::VERSION` had drifted from the release-workflow bumps, and documented the engine field in the README and the OpenAPI schema. action-kotoshu v2, tagged the same day, closed the gap between the gem and the wrapper CI actually runs: version 1 expanded globs in bash and had no baseline input even after the gem shipped directory mode and baselines in 0.8.0, so version 2 passes paths straight to `kotoshu check`, adds `baseline`, `include`, `exclude`, `show_suppressed` and `category` inputs, and merges per-file SARIF runs so upload-sarif accepts the report. A self-test workflow runs the action against a fixture repository with two misspellings and a committed baseline — baselined entries pass as notes, new errors fail, and gitignored files stay out. The action requires gem 0.8.0 or newer.',
      'Python then consolidated, on 2026-12-06. kotoshu 0.1.1 is one package: the Rust engine ships inside the wheel as an abi3 extension, so one wheel per platform serves every CPython from 3.10 — linux x86_64 and aarch64, macOS x86_64 and arm64, windows x64, plus the architectures of the emulated matrix — and `kotoshu.native.dictionary` checks Hunspell files in-process, with every wheel smoke-tested under 3.10 and 3.13 in CI before it ships. The kotoshu-server client moved into the same package as the `http` extra, so `pip install kotoshu[http]` brings `kotoshu.Client` returning the typed results it always returned, with `KOTOSHU_BACKEND=native|http|auto` behaving as before. Code written against the old `kotoshu-native` wheel keeps working, because `import kotoshu_native` is provided as a compatibility name; the retired name is not re-released, and its 0.1.1 wheel keeps working standalone. The Python package lives in the kotoshu-py repository.',
      'Then the matrix filled in. kotoshu 0.1.2, on 2026-12-20, ships 16 abi3 wheels plus the sdist: Linux manylinux (x86_64, aarch64, armv7l, ppc64le, s390x, riscv64) and musllinux (x86_64, aarch64, armv7l, ppc64le, riscv64), macOS x86_64 and arm64, and Windows x64, x86 and ARM64. New over 0.1.1: musllinux x86_64 and aarch64 via cibuildwheel on their native runners, musllinux ppc64le and riscv64 under QEMU, musllinux armv7l through a zig-linked cross compile because rustup ships no musl host installer for armv7l, Windows x86 via the i686-pc-windows-msvc cross target, and Windows ARM64 natively on the windows-11-arm runner; s390x ships manylinux only, since Rust has no s390x musl std target. kotoshu 0.1.3, on 2026-12-22, ships 17 abi3 wheels plus the sdist: manylinux2014 for all six glibc arches with i686 added and armv7l at the glibc 2.17 floor, musllinux_1_2 including i686, one macOS universal2 wheel carrying both the x86_64 and arm64 slices, and Windows x64, x86 and ARM64. The two macOS wheels became one through maturin\'s universal2-apple-darwin, smoked on both Apple Silicon and Intel runners, and the manylinux2014 armv7l image that does not exist was replaced by a zig-linked cross compile at the 2.17 floor. Every wheel is smoke-tested with `scripts/python_wheel_smoke.py` before upload, and both releases ran through the kotoshu-py `release.yml` tag pipeline, keyless via PyPI trusted publishing.',
      'What to adopt: `pip install kotoshu` at 0.1.3 for the in-process engine and `pip install kotoshu[http]` for the server client; `@kotoshu/client` for Node, Deno, Bun and browsers; the `kotoshu` crate for Rust; kotoshu-server and kotoshu-lsp for the deployment pair, at the current releases the install page states; and action-kotoshu@v2 in CI, with a committed baseline if the repository already carries spelling debt. The version numbers in the closing list below are the ones these releases carried; the install page carries the current ones.',
      'Method and provenance: the dates are the registries\' publish timestamps and the Action\'s tag date — kotoshu-server and kotoshu-lsp 0.1.0 on 2026-08-01, PyPI 0.1.0 on 2026-09-04, npm and crates.io 0.1.0 on 2026-09-05, server and lsp 0.1.1 on 2026-09-06, server 0.1.2 and action v2 on 2026-09-07, and PyPI 0.1.1, 0.1.2 and 0.1.3 on 2026-12-06, 2026-12-20 and 2026-12-22. The wheel counts, 16 and 17, and the platform lists are the releases\' own. One number is worth stating plainly: the folded note for kotoshu-server 0.1.2 was titled for 169 languages while its own body and the model it loads are lid-176 over 176 languages; this entry follows the body.',
      'kotoshu-lsp, kotoshu-server, kotoshu-go and action-kotoshu — 2026-08-01 — the first releases: seven JSON endpoints over Rack, Sinatra and Puma, LSP diagnostics with quick-fixes and hover suggestions, a Go client, and an Action that lands SARIF in the Security tab.',
      'kotoshu 0.1.0 and kotoshu-native 0.1.0 on PyPI — 2026-09-04 — the Python client and the maturin wheel embedding the Rust engine, with identical result handling across backends.',
      '@kotoshu/client 0.1.0, @kotoshu/wasm 0.1.0 and the kotoshu crate 0.1.0 — 2026-09-05 — the engine on npm and crates.io: 291 KiB gzipped in the browser, and the Rust core on Cargo.',
      'Keyless publishing — 2026-09-05 — npm, crates.io and RubyGems through CI-held OIDC trust, with a provenance attestation on every npm artifact and no long-lived token stored anywhere.',
      'kotoshu-server and kotoshu-lsp 0.1.1 — 2026-09-06 — republished with their real contents after the empty 0.1.0 cuts: model-aware `/v1/check` and a personal dictionary that un-flags words.',
      'kotoshu-server 0.1.2 — 2026-09-07 — `/v1/detect` answers through lid-176 with an `engine` field saying which detector served, degrading instead of failing.',
      'action-kotoshu v2 — 2026-09-07 — directory mode and baselines in the wrapper CI actually runs, with a self-test workflow over a fixture repository.',
      'kotoshu 0.1.1 on PyPI — 2026-12-06 — one package: the engine as an abi3 wheel plus the server client as the `http` extra, with `kotoshu_native` kept as a compatibility name.',
      'kotoshu 0.1.2 on PyPI — 2026-12-20 — 16 abi3 wheels plus the sdist, with musllinux, Windows x86 and Windows ARM64 added.',
      'kotoshu 0.1.3 on PyPI — 2026-12-22 — 17 abi3 wheels plus the sdist: one macOS universal2 wheel, manylinux2014 across the glibc arches, i686 added.',
    ],
    links: [
      { label: 'Install', href: '/install' },
      { label: 'kotoshu on PyPI', href: 'https://pypi.org/project/kotoshu/' },
      { label: 'kotoshu-server on RubyGems', href: 'https://rubygems.org/gems/kotoshu-server' },
      { label: 'kotoshu-lsp on RubyGems', href: 'https://rubygems.org/gems/kotoshu-lsp' },
      { label: 'HTTP API docs', href: '/docs/clients/http' },
      { label: 'Python docs', href: '/docs/clients/python' },
      { label: 'Action docs', href: '/docs/clients/action' },
    ],
  },

  {
    slug: 'grammar-shelf-nine-to-deberta',
    date: '2026-12-28',
    kind: 'release',
    title: 'The grammar shelf: nine languages to deberta-v3-base, and the protocol behind every score',
    summary:
      'Six posts in one entry: the grammar models went from their first nine-language ledger to a shelf re-gated on deberta-v3-base, with the losses recorded, the Urdu weights moved behind the license boundary, a provenance record for every model, the measurement protocol stated on every scorecard row, and the frequency lists made variant-pure.',
    senses: [
      'The grammar models are the project\'s neural layer, and between 2026-10-30 and 2026-12-18 the shelf went from its first public ledger to a re-gated, license-bounded, protocol-stated catalog. This entry replaces the six posts the site published across that span — the nine-language ledger, the deberta shelf, the completion campaign, the license boundary and provenance record, the scorecard\'s protocol disclosures, and the variant-pure frequency lists — and their URLs now resolve here. The through-line is measurement discipline: every gate is a fixed benchmark, every row names the instrument that produced its score, every loss is recorded, and the weights that cannot be published are not published.',
      'The first public ledger, on 2026-10-30, was nine languages measured honestly. English anchors the family at F0.5 0.522 on the CoNLL-14 full set under the official M² scorer — 2.49× LanguageTool on the same test. French and Spanish ship re-measured fp32 weights, F0.5 0.782 and 0.620 on held-out benchmarks under the strict span scorer, fixing an x86-only inference defect found and killed that week. Every shipped file is a single ONNX artifact verified on Apple Silicon and x86-64 Linux — no Python runtime, same loader filename, one confidence check away from publish. Russian and the Chinese·Japanese·Korean model were trained and packaged, and the entry stated the rule plainly: their scores appear when they survive the measurement pipeline, not before.',
      'The deberta shelf, on 2026-11-25, re-trained every published grammar model on deberta-v3-base and re-gated each on the identical fixed benchmark its previous weights measured on, so every comparison holds the data constant and changes only the encoder. Ten gates ran that quarter, and ten produced higher numbers. The published shelf then read: English 0.5458 on the CoNLL-14 full set (3.4× LanguageTool), French 0.9803, Italian 0.8035, Polish 0.7698, Ukrainian 0.7401, Turkish 0.7526, Dutch 0.739, Serbian 0.739, Portuguese 0.7902, Greek 0.6471, Korean 0.5558, Spanish 0.668, and Urdu 0.9137 on its CLE-derived gate. The largest single gain is Italian, F0.5 0.374 to 0.8035 — +115%, recall 4.4× at equal precision — on the identical 1,468-sentence benchmark; the smallest is Spanish at +7.7% against its precision-first baseline; and the strongest previous bar, Ukrainian 0.676, also fell, to 0.7401. Every artifact ships as a single fp16 ONNX file with Cast-to-fp32 nodes, verified on Apple Silicon and x86-64 Linux, each model card carries a measured MIN_CONFIDENCE calibration sweep through the product decoder, and `serving.json` ships the calibrated default. Each language keeps the fixed corruption-gold benchmark of its earlier line, a seed-pinned pack rebuild and a lineage note naming the weights it supersedes; the superseded weights remain in each repository history.',
      'The completion campaign, on 2026-11-28, closed every open lane, and its most valuable entries are the losses. German grammar-de v2 published at F0.5 0.8018 (precision 0.9686) on the fixed 1,500-sentence held-out benchmark — German\'s first corruption-gold measurement, with the card stating the instrument change rather than comparing across instruments, because the previous weights were judged by an LLM. Three experimental rungs lost their pre-committed gates and each incumbent stands with the verdict recorded: the full-MEGA English scale-up, at 0.4803 against 0.5458 on CoNLL-14; the CJK deberta candidate, whose held-out Chinese collapsed even as its real-error slices improved; and the Korean real-error fold-in, at 0.4397 against 0.5558, because real-learner corrections taught noisier editing. A benchmark program is only as credible as its losses. Starter grammar-rule tiers shipped for nine more languages — German, Polish, Dutch, Portuguese, Ukrainian, Turkish, Greek, Korean and Russian — ninety original rules written to the false-positive budget, every pattern unambiguously wrong in clean text, legally ambiguous pairs excluded, and no third-party rule data used. Every published model card also gained a measured decode performance row with its platform named, the measurement classes labeled and never mixed, and the measurement pipeline moved to cloud runners, where the full CoNLL-14 decode completes in under an hour.',
      'Then the shelf\'s boundaries were stated, on 2026-12-13. The Urdu grammar-correction weights and their model card moved behind the Ribose–CLE license boundary as of 2026-12-11 and are no longer publicly downloadable; the acknowledgment of the Center for Language Engineering resources remains on the About page, and the Urdu spelling dictionary in the gem continues to be built from Wiktionary and contains no licensed material. Every published model now carries a machine-readable provenance record: the CycloneDX 1.6 ML bill of materials in the kotoshu source repository under `sbom/` lists each training source with its license, its content hashes and its lineage, and the record is regenerated from the project\'s source registry by pull request whenever a source changes. The grammar-models page began stating the measured size of every shipped ONNX file rather than a catalog figure, and where the models stand against the best published results with every external number attributed: the English model reports F0.5 0.5458 on CoNLL-2014 against 72.8 for the best published CoNLL-14 system (Omelianchuk et al., BEA 2024) and 65.3 to 66.5 for the 2019 GECToR baselines of the same architecture. The page states plainly that the other languages have not been measured on the public real-learner benchmarks of their languages.',
      'The scorecard then stated its instruments, on 2026-12-18. Every grammar scorecard row carries a Measurement protocol disclosure naming the protocol that produced its score: the official M² scorer on CoNLL-14 for English, and the strict span scorer with its artifact guards on a held-out benchmark for the other languages. The footnote names the two scoring instruments and states that the protocol under each row is the record for that score. The same pass corrected stale claims across the site — the install page states the current releases and counts, the HTTP guide states the current server release, and the frequency roster and the per-language notes follow the 20-list manifest.',
      'The frequency lists that feed suggestion ranking were cleaned in the same week. The Chinese lists are now variant-pure: a character-level OpenCC Hans/Hant classification dropped cross-script entries from zh-Hans-CN (9 entries, 90,389 to 90,380), zh-Hant (381 entries, 55,144 to 54,763), zh-Hant-TW (655 entries, 61,239 to 60,584) and zh-Hant-HK (995 entries, 65,121 to 64,126); ranks were renumbered, the tiers rebuilt, and `metadata.script_filter` records the filter. The legacy script-mixed `zh.json` list is no longer shipped from `data/` and is kept under `legacy/zh.json`, and `data/no.json` is now labeled Norwegian Bokmål through `metadata.variant`. The manifest declares 23 resources — 20 language lists including the four Chinese variants, and the ar, el and ru transliteration tables — and the language page lists all 20 frequency languages.',
      'What should you adopt? The published weights on huggingface.co/kotoshu, each with the `serving.json` calibrated default its card ships and the measured table beside it. You can download any published checkpoint directly, but scores are comparable only within a language\'s own fixed benchmark, which is exactly what the protocol disclosure now says. Where a rung lost its gate, you get the incumbent and the verdict is recorded; where weights cannot be published, the record tells you so instead of offering a download. One limitation is built into the shelf: the numbers are measured on each language\'s fixed corruption benchmark, and the other languages have not been measured on the public real-learner benchmarks of their languages. The real-learner rungs — the English cLang-8 line, the shipped CJK v11 weights and the German and Russian losses — and the public Korean, Chinese and Ukrainian benchmark measurements are their own entries, linked below.',
      'Method and provenance: the dates are the dates the site recorded each change, and the scores keep the method their entries stated — the official M² scorer on the CoNLL-14 full set for English, the strict span scorer on each language\'s fixed held-out benchmark elsewhere, four decode rounds, and MIN_CONFIDENCE sweeps run through the product decoder. The shelf numbers quoted here are the re-gated deberta-v3-base figures; earlier figures appear only where a comparison needs them, and the Italian and Ukrainian comparisons are stated against the identical benchmarks their previous weights measured on.',
      'The nine-language ledger — 2026-10-30 — English at 0.522 on CoNLL-14, French and Spanish re-measured in fp32, and every shipped file a single ONNX artifact verified on two architectures.',
      'The deberta shelf — 2026-11-25 — every published model re-trained on deberta-v3-base: ten gates and ten higher numbers, Italian +115%, and a calibrated `serving.json` for each.',
      'The completion campaign — 2026-11-28 — German measured at 0.8018, three rungs lost their gates with the verdicts recorded, and starter rule tiers for nine more languages.',
      'The license boundary — 2026-12-13 — Urdu weights behind the CLE boundary, a CycloneDX 1.6 ML bill of materials for every model, and the external comparison stated with attribution.',
      'The scorecard protocols — 2026-12-18 — a Measurement protocol disclosure on every row, the two scoring instruments named, and the stale claims corrected across the site.',
      'The frequency lists — 2026-12-18 — variant-pure Chinese lists, the script-mixed zh list retired to `legacy/`, and a 23-resource manifest with 20 language lists.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
      { label: 'Models on Hugging Face', href: 'https://huggingface.co/kotoshu' },
      { label: 'The bill of materials', href: 'https://github.com/kotoshu/kotoshu/tree/main/sbom' },
      { label: 'The real-learner frontier', href: '/news/real-learner-frontier-english-cjk' },
      { label: 'The public real-error board', href: '/news/real-error-benchmark-board' },
      { label: 'The Urdu POS tagger and 1.0.11', href: '/news/urdu-pos-tagger-wiktionary-dictionary-1-0-11' },
    ],
  },

  {
    slug: 'real-learner-frontier-english-cjk',
    date: '2026-12-28',
    kind: 'event',
    title: 'The real-learner frontier: English to 0.5884, CJK v11 shipped, German and Russian lost',
    summary:
      'Six posts in five days, folded into one entry: the Chinese evaluation pipeline was fixed and the shipped weights re-measured at zero, the CJK v11 weights shipped, English climbed from a private cLang-8 candidate to a published rung at 0.5808 and then 0.5835, and the German and Russian rungs were recorded as losses.',
    senses: [
      'Between 2026-12-15 and 2026-12-19 the grammar line was rebuilt on real learner data, and the record of that week is one entry now. It replaces the six posts the site published across those five days — the fixed Chinese evaluation pipeline, the English real-learner candidate, the shipped CJK v11 weights, the published v0.4.0 English rung, the German and Russian losses, and the v0.5.0 real-mix rung — and their URLs now resolve here. The through-line is a single question asked four ways: does training on real corrections beat training on synthetic corruption? For English, yes, twice, and the second step was published. For the Chinese·Japanese·Korean card, the answer could not even be measured until the evaluation pipeline itself was fixed. For German and Russian, no — and the losses are recorded rather than buried.',
      'The pipeline came first, because nothing else can be measured without it. The evaluation path decoded every Chinese sentence as a single token: the decoder splits input on whitespace and raw Chinese text carries no spaces, so the tagger could not edit anything. That path produced both earlier notices on the Chinese·Korean card — the 0.996 / 1.000 table of 2026-10-21, a scorer artifact, and the 0.003 / 0.022 non-functional notice of 2026-10-29, whose near-zero recall is what a decode with no edits produces. Chinese slices are now word-segmented one-to-one with the corpus build\'s own dictionary before decoding — jieba\'s word-frequency list with the part-of-speech column dropped, verified bit-exact and pinned in the source registry — and the segmenter keeps a strict one-line-per-sentence mapping so decode and gold stay aligned. Re-measured on 2026-12-15 and 2026-12-16, the v0.2.0 weights the model repo carried make no edits: F0.5 0.0 on the zh-Hans, zh-Hant, CSCD and Korean held-out slices, and 0.005 on the NLPCC-style slice. The 2026-10-29 notice was right about those weights and the 2026-10-22 table was not. The correction goes further: the model repo had kept its 2026-10-22 weights although the site and the campaign record treated a newer v11 candidate as shipped, and an earlier re-measurement reported on this site (0.776 / 0.869) described the intermediate cjk package in the artifacts dataset, not the shipped weights. The same bug did not touch the other published benchmarks — Korean text is natively space-delimited, and the English number is scored on whitespace-tokenized CoNLL-2014 through the official M2 scorer.',
      'With the pipeline honest, the v11 weights shipped, on 2026-12-16. The public model repo kotoshu/grammar-cjk carries v11: one mdeberta model over Simplified Chinese, Traditional Chinese, Korean and Japanese — int8 ONNX, 487 MB, a 93,560-piece union sentencepiece vocabulary — replacing the v0.2.0 weights that had remained in the repo since 2026-10-22 and which re-measured at zero edits. Re-verified by re-scoring the stored decodes with `factory/gold_score.py`: F0.5 0.661 on zh-Hans (precision 0.658, recall 0.673) and 0.788 on zh-Hant (0.771 / 0.866); real-error slices 0.111 on the NLPCC-style set and 0.349 on the CSCD-style set; Korean held-out 0.129; Japanese JWTD 0.319. The numbers are stable at MIN_CONFIDENCE 0.3 and 0.5, and the decode is 4 rounds, Chinese word-segmented with the corpus build\'s dictionary and Japanese segmented via suika. v11 won the campaign\'s face-off on 2026-11-17 and stood after the v12 and v13 challengers lost; it trained on the CJK v11 mix of 1,454,363 GECToR-labeled rows, and the artifact parity gate passed with ORT-versus-torch row agreement at 1.0.',
      'English ran the same experiment in the open. The corpus is cLang-8 — the official pairing of the homed Lang-8 raw corpus with the gT5 target sentences produced 2,372,119 pairs, the row count the upstream README documents — and the gem\'s labeling recipe with the CoNLL-14 leak filter kept 2,354,934 GECToR-labeled rows. A DeBERTa-v3 model trained on them, on HF Jobs over 22 hours 53 minutes on an a10g-large, measured F0.5 0.5791 (precision 0.6302, recall 0.4374) at a 0.5 confidence floor against 0.5585 for the published v0.3.0-deberta at the same floor, whose gate at 0.0 is 0.5458; the gap to the 2019 GECToR baselines of the same architecture narrows from about twelve to about eight points. At that point the corpus and the checkpoint stayed private, the candidate inheriting the Lang-8 research-only terms. The owner then decided to publish the rung: v0.4.0-deberta-real, on 2026-12-17, is the deberta-v3-base rung trained on the same 2,354,934 rows, with the v0.3.0-deberta weights kept in the repository history and the release carrying the same CC-BY-NC-SA-4.0 research line as the other grammar weights. On the official CoNLL-14 test set with the official M² scorer — the full 1,312 sentences, four decode rounds from that exact shipped artifact — the gate is F0.5 0.5808 (precision 0.6188, recall 0.4663), +3.5 points over v0.3.0-deberta and 3.5× LanguageTool, and the MIN_CONFIDENCE sweep rises 0.5808, 0.5846, 0.5855, 0.5866 at 0.0, 0.3, 0.5 and 0.7, with `serving.json` shipping 0.7.',
      'The recipe did not travel. The official cLang-8 pairing was extended to German and Russian on 2026-12-16, labeled with the gem\'s filters: 112,474 GECToR-labeled German rows and 44,557 Russian rows, with the CoNLL-14 leak filter remaining English-only. German: the cLang-8-only candidate, over its 112,474 rows, measured F0.5 0.287 (precision .39, recall .14), and the mix candidate, over 1,546,892 rows — the 1,434,418-row German corpus plus cLang-8 — measured 0.7266 (precision .99, recall .35), against the published de model at 0.7633 at the same MIN_CONFIDENCE and a 0.8018 gate. Russian: the cLang-8-only candidate, over 44,557 rows, measured 0.1047 (precision .19, recall .04), and the mix candidate, over 226,732 rows — the 182,175-row v11 corpus plus cLang-8 — measured 0.6574 (precision .81, recall .37), against the published v12 model at 0.7335. None of the four candidates was adopted. The published models stand, and the checkpoints remain research-only T4 candidates in the source registry under the runs de-train-20261216-01, de-train-20261217-01, ru-train-20261216-01 and ru-train-20261217-01.',
      'English took one more step, on 2026-12-19. The candidate trained on the 2,754,934-row mix — the 2,354,934 cLang-8 rows plus a 400,000-row MEGA slice — won its sweep on the official CoNLL-14 M² scorer, the full 1,312 sentences, four decode rounds from the shipped artifact. Gate at MIN_CONFIDENCE 0.0: F0.5 0.5835 (precision 0.6235, recall 0.4644) against v0.4.0-deberta-real at 0.5808 (0.6188 / 0.4663). The calibration sweep reads 0.5835 at 0.0, 0.5884 at 0.3, 0.5854 at 0.5 and 0.5831 at 0.7 — best at 0.3, which is where `serving.json` now ships. The kotoshu/grammar-en repository carries the new weights, at repo sha eb9483c6, with the card and `serving.json` set to `{"min_confidence": 0.3}`; the v0.4.0-deberta-real weights remain in the repository history, and because the corpus inherits the Lang-8 research-only terms, the release is a research model under CC-BY-NC-SA-4.0.',
      'What should you adopt? If you correct English, kotoshu/grammar-en at v0.5.0-deberta-real-mix, calibrated at MIN_CONFIDENCE 0.3 for 0.5884 on CoNLL-14. If you correct Chinese or Japanese, kotoshu/grammar-cjk at v11, at 0.661 and 0.788 on the two held-out Chinese sets and 0.319 on Japanese JWTD. If your language is German or Russian, keep the published models: the real-learner candidates lost on the record. Every score above keeps the method its measurement stated — the official M² scorer on CoNLL-14 for English, the project\'s `gold_score` char-level span scorer on the fixed held-out slices for the others, four decode rounds, and the MIN_CONFIDENCE stated beside each number. The limitation you should know before deploying them: the English weights inherit the Lang-8 research-only terms and are published as a research model under CC-BY-NC-SA-4.0, and the scores are measured on the held-out slices named above, not on the public real-error benchmarks. The public real-error benchmarks — Korean, Chinese and Ukrainian — are their own entry, linked below.',
      'Method and provenance: the dates are the dates the site recorded each step; the corpus and row counts, the precision and recall pairs and the confidence sweeps are the entries\' own figures, and the source-registry run ids are quoted where the entries quoted them. Two records were corrected in this span and both corrections stand here rather than smoothed over: the 2026-10-22 0.996 / 1.000 table was a scorer artifact, and the earlier 0.776 / 0.869 re-measurement described the intermediate package rather than the shipped weights.',
      'The evaluation pipeline — 2026-12-15 — Chinese word-segmented with the corpus build\'s own dictionary; the shipped v0.2.0 weights re-measure at zero edits, and the record is corrected.',
      'The English candidate — 2026-12-15 — cLang-8 at 2,354,934 labeled rows: 0.5791 on CoNLL-2014 at the 0.5 floor, against 0.5585 for the published model.',
      'cjk v11 — 2026-12-16 — the weights ship in the repo: 0.661 and 0.788 on held-out Chinese, 0.129 on Korean, 0.319 on Japanese JWTD, re-verified from the stored decodes.',
      'grammar-en v0.4.0-deberta-real — 2026-12-17 — the real-learner rung published: gate 0.5808, +3.5 points over the incumbent, calibrated 0.5866 at 0.7.',
      'The German and Russian rungs — 2026-12-18 — four candidates trained and measured, none adopted; the verdicts and the corpora are recorded.',
      'grammar-en v0.5.0-deberta-real-mix — 2026-12-19 — the MEGA slice added: gate 0.5835, calibrated 0.5884 at MIN_CONFIDENCE 0.3.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
      { label: 'kotoshu/grammar-en', href: 'https://huggingface.co/kotoshu/grammar-en' },
      { label: 'kotoshu/grammar-cjk', href: 'https://huggingface.co/kotoshu/grammar-cjk' },
      { label: 'The grammar shelf', href: '/news/grammar-shelf-nine-to-deberta' },
      { label: 'The public real-error board', href: '/news/real-error-benchmark-board' },
    ],
  },

  {
    slug: 'real-error-benchmark-board',
    date: '2026-12-28',
    kind: 'event',
    title: 'The public real-error board: Korean, Chinese and Ukrainian benchmarks measured',
    summary:
      'Six measurements in three days, folded into one entry: Kor-Lang8 was built and measured, then KoLLA, K-NCT, Kor-Native and Kor-Learner, then NaCGEC for Chinese and UA-GEC for Ukrainian — every number decoded from the shipped artifacts, and every one far below the corruption held-out scores.',
    senses: [
      'Between 2026-12-17 and 2026-12-19 the project measured its shipped grammar models on the public real-error benchmarks of three languages and published the board. This entry replaces the six posts the site published across those three days — Kor-Lang8, KoLLA, K-NCT, Kor-Native and Kor-Learner, NaCGEC, and UA-GEC — and their URLs now resolve here. The through-line is one measurement repeated: the corruption held-out scores the line was tuned on do not transfer to what real learners actually write, and the only honest way to say so is to decode the shipped artifact on the public set and print the number.',
      'Korean came first, and the project had to build its benchmark. Kor-Lang8 was built on 2026-12-17 from the homed Lang-8 raw corpus with the official Standard_Korean_GEC recipe — Lang8-NAIST-extractor `-l2` Korean, then the official filter — yielding 13,079 pairs, with every filter stage reproducing the upstream README counts: 406,271, then 323,531, then 203,604, then 122,641, then 13,080, then done. Measured on the full set, the published Chinese·Japanese·Korean model decodes the 13,079 sources in 4 rounds at MIN_CONFIDENCE 0.5 and scores F0.5 0.352 (precision 0.68, recall 0.12) over 60,270 gold edits with `factory/gold_score.py`; the dedicated Korean model, grammar-ko, scores 0.021 on the same set, so the union model is much stronger on real Korean learner errors. This was the first public real-learner benchmark number for Korean — the earlier Korean figures were the project\'s own slices — and it sits far below the line\'s corruption held-out scores of 0.661 and 0.788.',
      'KoLLA, measured two days later, is a harder target: the Korean learner corpus with multi-reference grammatical-error annotations in M2 format, 1,418 sentences from 100 learner essays with two annotators per sentence, published as Zenodo record 16908784 under GPL-3.0-or-later by the KAIST MLP Lab. With the official m2scorer and `--max_unchanged_words 2`, choosing the best annotator per sentence, the published Chinese·Japanese·Korean model scores F0.5 0.0727 (precision 0.0870, recall 0.0439) and grammar-ko 0.0196 (precision 0.1579, recall 0.0043).',
      'K-NCT, the Korean Neural Grammatical Correction Test set of Koo et al. (IEEE Access 2023), holds 3,000 sentences with typed errors across spacing, punctuation, numerical and spelling or grammar classes; its `<eN>` markup strips to a plain source, leaving 2,672 gold edits against the clean reference. The published Chinese·Japanese·Korean model decodes the 3,000 sources in 4 rounds at MIN_CONFIDENCE 0.5 and scores F0.5 0.1418 (precision 0.1743, recall 0.0812), and grammar-ko scores 0.0372 (precision 0.1445, recall 0.0094) with the project\'s `gold_score` char-level span scorer.',
      'Kor-Native and Kor-Learner, the other two datasets of Yoon et al. (ACL 2023), closed the Korean board. They are held in the private kotoshu/kor-native-learner repository under the authors\' non-commercial terms, with access granted by the author on 2026-10-28; Kor-Native holds 2,634 test sentences and Kor-Learner 4,265. Measured with the official m2scorer and `--max_unchanged_words 2`, 4 decode rounds at MIN_CONFIDENCE 0.5 from the shipped artifacts: on Kor-Native, the union model scores F0.5 0.2536 (precision .3741, recall .1108) and grammar-ko 0.0031 (precision .0319, recall .0007); on Kor-Learner, the union model 0.1463 (precision .2564, recall .0538) and grammar-ko 0.0270 (precision .1662, recall .0062). The Korean public benchmark board therefore reads, for the union model and then the dedicated Korean model: Kor-Lang8 0.352 and 0.021, KoLLA 0.073 and 0.020, K-NCT 0.142 and 0.037, Kor-Native 0.254 and 0.003, Kor-Learner 0.146 and 0.027. The union model carries every real-error score; the dedicated Korean model was tuned on its own corruption pack.',
      'Chinese had one public set to answer to. NaCGEC is the NLPCC 2023 Shared Task 1 Chinese GEC test set of native-speaker texts: 5,869 test sentences and 7,484 gold edits, with the test gold released on 2023-08-22 in the task repository. The published Chinese·Japanese·Korean model decodes the 5,869 sources in 4 rounds at MIN_CONFIDENCE 0.5 after the corpus builder\'s zh segmentation, and scores F0.5 0.0097 (precision 0.021, recall 0.0031) with the project\'s `gold_score` char-level span scorer. The line\'s own real-error slices measure 0.111 on the NLPCC-style set and 0.349 on the CSCD-style set, and the shared-task leaderboard tops out at 49.42 F0.5 at word-level MaxMatch; the corruption held-out scores of 0.661 and 0.788 do not transfer to native-speaker real errors. A candidate trained on real-error data is the stated next step, and the cleared CSCD-NS and LCSTS-IME-2M corpus for it is already in the registry.',
      'Ukrainian closed the board. UA-GEC, of Syvokon et al. (UNLP 2023; Grammarly), is an open Ukrainian GEC corpus under CC-BY-4.0; its gec-only test split holds 166 documents and 2,696 sentences, with the m2 file adding the 166 document-heading sentences. The shipped deberta-uk artifact decodes the test sources in 4 rounds at MIN_CONFIDENCE 0.5 and scores F0.5 0.0130 (precision 0.0741, recall 0.0030) with the official m2scorer and `--max_unchanged_words 2`. The corruption held-out gate for that model, 0.7401 over 1,366 single-error sentences, does not transfer to real learner errors — the same gap the Korean and Chinese measurements show.',
      'What does the board say, and what should you adopt? The union model carries every real-error score recorded here, and the dedicated single-language models do not, with grammar-ko\'s 0.021 on Kor-Lang8 against the union model\'s 0.352 as the clearest case. If you correct Korean or Chinese real errors, adopt kotoshu/grammar-cjk at v11; if you correct Ukrainian, kotoshu/grammar-uk. Treat the numbers above as the baseline a replacement must beat on the same public set with the same scorer. A model is only claimed better than these figures once it has been decoded from its shipped artifact on that benchmark. The limitation is the target itself: every score on the board is low, and the corruption held-out scores of 0.661 and 0.788 do not transfer to what learners actually write.',
      'Method and provenance: every number here was measured from published, shipped artifacts rather than private checkpoints; the decode is 4 rounds at MIN_CONFIDENCE 0.5 throughout; and the scorer is named with each number — the official m2scorer with `--max_unchanged_words 2` for Kor-Lang8, KoLLA, Kor-Native, Kor-Learner and UA-GEC, and the project\'s `gold_score` char-level span scorer for K-NCT and NaCGEC. Dataset provenance is recorded in the source registry under the assets named in each measurement; Kor-Lang8 is homed in the private kotoshu/kor-lang8 repository under research-only terms, and Kor-Native and Kor-Learner remain behind the authors\' request form.',
      'Kor-Lang8 — 2026-12-17 — built from the homed Lang-8 corpus with the official recipe, 13,079 pairs: the union model scores F0.5 0.352 and grammar-ko 0.021, the first public Korean real-learner number.',
      'KoLLA — 2026-12-19 — the multi-reference Korean benchmark of 1,418 sentences: the union model 0.0727, grammar-ko 0.0196, official m2scorer.',
      'K-NCT — 2026-12-19 — the 3,000-sentence Korean test set: the union model 0.1418, grammar-ko 0.0372, with the char-level span scorer.',
      'Kor-Native and Kor-Learner — 2026-12-19 — the last two Korean datasets: 0.2536 and 0.1463 for the union model, 0.0031 and 0.0270 for grammar-ko, completing the Korean board.',
      'NaCGEC — 2026-12-19 — the NLPCC 2023 native-speaker Chinese test set: the union model F0.5 0.0097, the project\'s first public Chinese real-error number.',
      'UA-GEC — 2026-12-19 — the Ukrainian GEC benchmark: grammar-uk F0.5 0.0130 with the official m2scorer.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
      { label: 'The real-learner frontier', href: '/news/real-learner-frontier-english-cjk' },
      { label: 'The grammar shelf', href: '/news/grammar-shelf-nine-to-deberta' },
      { label: 'kotoshu/grammar-cjk', href: 'https://huggingface.co/kotoshu/grammar-cjk' },
    ],
  },

  {
    slug: 'urdu-pos-tagger-wiktionary-dictionary-1-0-11',
    date: '2026-12-04',
    kind: 'release',
    title: 'Urdu: a POS tagger on the CLE tagset, a Wiktionary spelling dictionary, and kotoshu 1.0.11',
    summary:
      'The Urdu POS tagger is published with a 96.9% held-out score, the Urdu spelling dictionary is rebuilt from Wiktionary, and kotoshu 1.0.11 carries the model backend; 1.0.9 and 1.0.10 are withdrawn from RubyGems.',
    senses: [
      'The Urdu POS tagger is published at huggingface.co/kotoshu/pos-ur: a 183MB ONNX token-classification graph that assigns the 35 tags of the CLE Urdu tagset, trained on the human-reviewed 100K-word corpus and measured through the gem at 96.93% token accuracy and 0.9015 macro-F1 on 12,952 held-out tokens. From 1.0.11 the gem reads it through KOTOSHU_UR_POS_MODEL, and PosTagger, Checker and Grammar::Checker answer every covered word from the model. Before release the weights passed the memorization and extraction testing the license requires: the graph can only emit tags, membership inference scored an AUC of 0.58 against a 0.60 tolerance, and no WordNet gloss appears in the tokenizer.',
      'The Urdu spelling dictionary is rebuilt from the English Wiktionary\'s Urdu entries: 21,004 single words under CC BY-SA 4.0, built by scripts/build_ur_wiktionary.py in kotoshu/dictionaries, with no affix flags or frequency fields. It replaces the earlier package, which had been compiled from the licensed CLE vocabulary, and kotoshu setup :ur resolves it as before. The model card, the gem\'s NOTICE and this site\'s About page carry the CLE citation the license requires for the tagset, the rules and the models.',
      'kotoshu 1.0.11 was published on 2026-12-03 with the model backend and the attribution. Versions 1.0.9 and 1.0.10 have been withdrawn from RubyGems: each shipped a small word-to-tag list derived from licensed material that the license does not allow us to distribute, and the gem repository\'s history no longer contains it. Install 1.0.11 in their place; nothing else in those releases changes.',
      'The serving side is deliberately boring. A model directory in the grammar-tagger layout - the ONNX graph, `labels.json`, the sentencepiece assets - is served through Grammar::Tagger, which answers every covered word, while the stable closed classes answer everything the model does not cover. The directory resolves only through the explicit `KOTOSHU_UR_POS_MODEL` opt-in: there is no implicit download, so an install that never sets the variable behaves exactly as it did before. PosTagger and Checker thread `ur_model_dir` and `ur_lexicon` through, and the gem\'s tagset grew from 32 to the 36 tags the annotation actually attests - FR (fraction), QM (multiplicative), FF (foreign fragment) and PRE (preposition) - with the reduced mapping covering all of them.',
      'The exported graph is the result of a recipe rather than a default. mdeberta-v3-base token classification, labels assigned to every subtoken of a word during training and first-subtoken prediction per word at serving, 8 epochs in bf16 under a cosine schedule with 10% warm-up, and the best checkpoint chosen by macro-F1. The vocabulary is pruned to the 6,999 pieces the serving paths actually reach, weights are stored as fp16 with Cast nodes and compute in fp32, and the ORT-versus-PyTorch row agreement on the parity gate is 1.0.',
      'fp16 storage was chosen on measurement, not fashion. The int8 export measured 91.5% token accuracy and 0.751 macro-F1 through the serving path on arm64 and 91.4% / 0.745 on an x86 runner, against 96.93% / 0.9015 for the fp16-storage package - five and a half points apart, at 386MB against 183MB. Both exports keep the same pruned vocabulary, so it was the dynamic quantization that cost the accuracy, not the pruning. The same pair of runs settles the platform question: x86 and arm64 agree within 0.2 of a point on the same artifact.',
      'The per-label record is published with the aggregate, including where the model fails. Every tag with at least 190 supporting tokens scores at least 0.87 F1 - NN 0.970, PSP 0.995, VBF 0.976, PU 1.000, JJ 0.932 - while PRE, with 13 tokens of support, and QM, with 10, stay at zero. Those two are a limitation of the data at that support: they are reported as such rather than averaged away; the CLE paper\'s own auto-tagger figure on the 100K subset is 96.8%, so the shipped package sits 0.13 of a point above it on a held-out split.',
      'The dictionary\'s shape is a policy, and the build script states it in its own docstring. The input is the kaikki.org machine-readable extract of the English Wiktionary\'s Urdu entries; every headword and every inflected form listed on an Urdu entry is a candidate, and a candidate is kept when it is a single token written entirely in the Arabic script and carries no formatting characters - tatweel, zero-width joiners, Quranic annotation - under a 30-character cap. The output is a flat hunspell dictionary: one word per line, no affix flags, no frequency or annotation fields, with `index.aff` carrying only the UTF-8 character set, the TRY suggestion alphabet and a n-gram suggestion limit. The package is `dictionary-ur` 2.0.0, the word list under CC BY-SA 4.0 and the scaffolding under BSD-3-Clause, and it contains no CLE data at all.',
      'What do you have to do? Nothing beyond setting one variable for the tagger. `kotoshu setup :ur` resolves the rebuilt dictionary exactly as it resolved the old package, so spelling correction in Urdu needs no flag, no migration and no re-arm from you, and the POS tagger answers once you point `KOTOSHU_UR_POS_MODEL` at the published model directory. What changed is what the gem is allowed to carry. Under Clause 5 of the CLE agreement the permitted shapes are trained tagger weights, tagset definitions, code and evaluation results, while standalone word-to-tag lists, tag-frequency tables and the corpus in any form are prohibited. That is precisely why the 854-entry sample lexicon had to leave and why two published versions were withdrawn for having shipped it.',
      'Method and provenance, as everywhere on this site: the dates are registry publish timestamps and git tag dates, and the scores come from `scripts/eval_pos_serving.rb`, which scores the shipped artifact through the gem\'s own serving path and prints aggregate metrics only. The memorization and extraction testing the license requires was run on Hugging Face Jobs as `cle-pos-16e-fp16` through `scripts/license_16e_pos.py`, with the record retained to 2028-12-03: the graph emits one of its labels per word and nothing else, membership inference reached an AUC of 0.58 against the 0.60 tolerance with a held-in self-control of 0.47, and 4,333 WordNet glosses checked against the tokenizer assets produced 0 verbatim hits.',
    ],
    links: [
      { label: 'The POS tagger', href: 'https://huggingface.co/kotoshu/pos-ur' },
      { label: 'kotoshu 1.0.11', href: 'https://github.com/kotoshu/kotoshu/releases/tag/v1.0.11' },
      { label: 'The gem\'s model backend', href: 'https://github.com/kotoshu/kotoshu/pull/338' },
    ],
  },

  {
    slug: 'typo-retrieval-live',
    date: '2026-09-14',
    kind: 'release',
    title: 'The hybrid typo-retrieval layer is live across the ecosystem',
    summary:
      'A 0.481 MB character bi-encoder now retrieves the twenty nearest vocabulary entries for a misspelling and the fastText full tier rescores them, with the layer wired end to end: registry v1.7.0 carries the artifacts, kotoshu 1.0.3 fetches them with one setup flag, and the Rust crate and WebAssembly package expose the same engine.',
    senses: [
      'The registry v1.7.0 release promotes the typo bi-encoder from an opt-in mirror to a first-class artifact pair, generated by the descriptor-driven release flow with the validator enforcing that the model and its character vocabulary travel together. kotoshu 1.0.3 adds `kotoshu setup LANG --typo`: one flag fetches the pair plus the full tier, reports the layer as cached on later runs, and arms it behind KOTOSHU_TYPO_RETRIEVAL with a byte-identical passthrough when off.',
      'The engine reproduces the frozen benchmark exactly through the shipped path - top1 0.118772 and top5 0.269829 on the 2,509 real English pairs, identical to the measured verdict - at 1.8 ms per query after the index builds eagerly with the Ruby GVL released (a 25-second derivation no longer pauses any thread). The pure-Rust forward pass matches onnxruntime to cosine 1.0. kotoshu-native 0.1.1 on PyPI now carries all 21 release artifacts, and the crate 0.2.0 and @kotoshu/wasm 1.1.0 cut the same surface for Cargo and npm. Prebuilt 26 MB KTM1 matrices - one per full-feature language, served by the registry - arm the same engine in about half a second instead of a 25-to-45-second index derivation.',
      'The artifact pair is small enough to describe exactly. `kotoshu://models/typo/typo-biencoder` is a character-level bi-GRU - 48-dimensional character embeddings, a 96-dimensional GRU, a 256-dimensional output, one encoder shared by the query and vocabulary sides - quantized to int8 dynamically, 480,786 bytes of graph beside a 22,081-byte character vocabulary of 1,821 entries. The descriptor pins the sha256 of the graph and of the vocabulary separately, and the release validator refuses a pair whose halves do not match, which is the whole point of promoting it from a mirror: a bi-encoder whose vocabulary drifts from its weights retrieves confidently and wrongly. Registry v1.7.0 as a whole carried 57 languages, 214 models and 3 language packs, 7.7 GiB in total at ONNX opset 11 and 17, under CC BY-SA 3.0 as a derivative of the FastText pretrained vectors.',
      'Training is on the record too, because a retrieval model is only reproducible if its recipe is. The objective was symmetric InfoNCE at temperature 0.05 with in-batch negatives, batch 512, 8 epochs at a learning rate of 0.003, a weight cap of 8 per pair, and the best checkpoint taken at epoch 4 on a probe hit@5 of 0.41. The data was 41,329 unique real correction pairs weighted to 79,630 rows from the GitHub Typo Corpus v1.0.0 - whose sha256 the metadata pins - plus 8,000 synthetic pairs each for German, Spanish and Russian, generated from the 30,000 most frequent vocabulary words and rejection-sampled into the full vocabulary. Every held-out clean pair was excluded from synthetic training by the benchmark build rule, and the seed is 42 with the generator split by [seed, epoch] for shuffling and [seed, 7] for the probe universe.',
      'What the hybrid is, mechanically: a candidate-set reduction and nothing more. The full fastText tier still scores the slate, and scores it exactly as it always did, so the tier\'s own ordering is untouched; what changes is that the tier now sees twenty entries instead of a whole vocabulary, which is why the layer can be adopted without re-tuning any threshold above it. The frozen benchmark exists to prove that claim rather than assert it, and the shipped path reproduces the measured verdict to the digit. The limitation is what the benchmark measures: top-1 is 0.118772 and top-5 is 0.269829 on the 2,509 real English pairs, which is why the layer only narrows the candidate set and the full tier still rescores the slate.',
      'The failure behaviour is specified rather than left to chance. With `KOTOSHU_TYPO_RETRIEVAL` unset the engine is a byte-identical passthrough, so arming changes no output until you switch it on; strict setup reports through the typed error instead of raising something untyped; typo setup degrades on any transport error rather than failing the whole run; and on Windows a closed port surfaces as the raw `Errno` class it is, which is what the fix in 1.0.3 was for.',
      'The 26 MB matrix is what turned arming into a download. The index ships as a KTM1 artifact - magic, version, count, dimensions, int8 rows and f32 scales - held index-parallel to the language\'s full-tier vocabulary, 100,000 rows of 256 dimensions for English, derived once by `kotoshu-rs examples/matrix_export`. A round-trip test freezes the equivalence: the slates served from the artifact are identical to the slates the derived index produces, and a language that has no matrix yet simply derives at load, so the download path is an optimization and never a dependency.',
      'How do you adopt it? With one flag and no configuration: `kotoshu setup LANG --typo` fetches the pair plus the full tier and reports the layer as cached on every later run. You can also reach the same engine from the other surfaces - kotoshu-native 0.1.1 on PyPI, the 0.2.0 crate on crates.io and @kotoshu/wasm 1.1.0 on npm, all published 2026-09-14 - so your Python service, Rust binary or browser bundle retrieves with the same weights and the same vocabulary, and the benchmark verdict travels with them.',
    ],
    links: [
      { label: 'Registry v1.7.0', href: 'https://github.com/kotoshu/models-fasttext-onnx/releases/tag/v1.7.0' },
      { label: 'gem on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'kotoshu-native on PyPI', href: 'https://pypi.org/project/kotoshu-native/' },
    ],
  },
]

/**
 * Delisted from the index and feeds. The record is kept here for history, and
 * the `redirects` map in astro.config.mjs sends each URL to the entry that
 * replaced it, so no published URL is left to 404.
 *
 * - site-launch: a meta post about the site itself (news editorial policy);
 *   /news/site-launch/ redirects to the first real entry.
 * - the twelve kotoshu 1.0 per-version release notes (1.0.0 to 1.0.19): folded
 *   into the release-train digest /news/kotoshu-1-0-release-train/, which
 *   carries the through-line and leaves the per-version detail to the
 *   changelog and the compare view.
 * - the fifty-four remaining short posts, folded into seven train digests, each
 *   of which names its span, states the through-line, gives the evidence and
 *   what to adopt, and closes with one sense per version:
 *   - the kotoshu 0.7.0 to 0.11.1 gem line → /news/kotoshu-0-7-to-0-11-release-train/
 *   - @kotoshu/wasm 0.2.0 to 0.5.0 and @kotoshu/worker 0.1.0 → /news/wasm-0-2-to-0-5-release-train/
 *   - the models registry v1.0.1 to v1.6.0 and its evidence → /news/models-registry-9-to-55-languages/
 *   - the servers, clients, Action and packaging wave → /news/ecosystem-servers-clients-packaging-wave/
 *   - the grammar shelf and the scorecard's stated protocols → /news/grammar-shelf-nine-to-deberta/
 *   - the real-learner rungs (English, CJK v11, German and Russian) → /news/real-learner-frontier-english-cjk/
 *   - the public Korean, Chinese and Ukrainian benchmarks → /news/real-error-benchmark-board/
 */
export const ARCHIVED_NEWS: NewsEntry[] = [

  {
    slug: 'gem-1-0-19-ruby-4-1-precompiled-engine',
    date: '2026-12-26',
    kind: 'release',
    title: 'kotoshu 1.0.19: a precompiled Ruby 4.1 engine for Linux x86_64 and arm64 and both macOS families',
    summary:
      'Ruby 4.1 installs on x86_64-linux, aarch64-linux, arm64-darwin and x86_64-darwin now resolve a platform gem built against Ruby 4.1.0 final — no compiler, no source build. The other six platform gems still build from source on 4.1 until the cross-build images carry the final Ruby.',
    senses: [
      'kotoshu 1.0.15 to 1.0.18 capped every platform gem below 4.1 because the cross-build image only carries 4.1.0-preview1 (ABI 5), whose binaries abort on the 4.1.0 final runtime; a Ruby 4.1 install had to compile the extension. rake-compiler-dock 1.13.0 (2026-12-26) ships Ruby 4.1.0 final images but no Rust toolchain, and the rbsys images that add Rust still carry preview1 (oxidize-rb/rb-sys#816).',
      'kotoshu 1.0.19 compiles the Ruby 4.1 slice natively on Ruby 4.1.0 final — ubuntu-22.04 x86_64 and arm64 (the dock image base, glibc 2.35), macos-15 arm64 and macos-15-intel with the 11.0 deployment target — and merges it into the cross-built gem as lib/kotoshu/4.1/kotoshu_native.<dlext> (scripts/merge_ruby_slice.rb). Those four platform gems declare Ruby >= 3.1 and < 4.2.dev.',
      'The musl gems (x86_64, aarch64, arm), arm-linux and both mingw-ucrt gems keep the < 4.1.dev cap: no Ruby 4.1 host exists for them yet (RubyInstaller ships no 4.1) and the rbsys images do not carry 4.1.0 final. A Ruby 4.1 install there builds the extension from source through the rb-sys stable-API fallback; the precompiled slice follows when the images do (kotoshu/kotoshu#405).',
      'The Ruby 4.1 CI legs on the four hosts install the platform gem and assert that the 4.1 versioned slice is the one that loaded, and the release verify job fails unless the RubyGems ruby_version of those four gems admits Ruby 4.1.',
    ],
    links: [
      { label: 'Install', href: '/install' },
      { label: 'The gem', href: 'https://rubygems.org/gems/kotoshu' },
    ],
  },

  {
    slug: 'gem-1-0-17-ruby-4-1-final-complete-platform-set',
    date: '2026-12-26',
    kind: 'release',
    title: 'kotoshu 1.0.17: Ruby 4.1.0 final support with the complete 12-artifact set',
    summary:
      'On Ruby 4.1.0 final a prebuilt lutaml before 0.12.48 loads a preview1-built 4.1 slice and segfaults; kotoshu keeps lutaml on its pure-Ruby KV lane for that combination, the 4.1 CI legs are required, and 1.0.17 restores the platform gems that 1.0.16 could not cross-build.',
    senses: [
      'Ruby 4.1.0 final reached the CI legs through ruby/setup-ruby v1.350.1: the 4.1 macOS leg segfaulted in lutaml/native.rb:134 (register_plan). The prebuilt lutaml 0.12.47 gem carries a Ruby 4.1 slice built against 4.1.0-preview1 (ABI 5), the final runtime declares ABI 8, and a release Ruby performs no ABI gate, so the slice loads and aborts (kotoshu/kotoshu#405).',
      'Kotoshu::LutamlCompat (added in 1.0.16): on Ruby 4.1 with a prebuilt lutaml gem before 0.12.48 it sets Lutaml::Model::Config.native_kv_lane to :ruby, the lane that returns before the extension is probed, so the slice is never loaded. A source-built lutaml, lutaml 0.12.48 and later (which withhold the 4.1 slice) and a lane the host chose explicitly keep their setting.',
      'The 1.0.16 release published only 4 of the 12 artifacts: inside the cross-build dock (host Ruby 4.1.0-preview1) the bundle could not install the lutaml 0.12.48 platform gems, which cap below 4.1, and the lutaml source build fails for every target but the host platform. kotoshu 1.0.17 pins lutaml 0.12.47 in the dock bundle only (while RUBY_CC_VERSION is set), and all 10 platform gems build again; the root Cargo workspace also excludes vendor/ and tmp/ so a Ruby 4.1 source build under vendor/bundle is not mistaken for a workspace member.',
      'The rake matrix runs its Ruby 4.1 ubuntu and macOS legs as required on the 4.1.0 final runtime (the required-rubies input of metanorma/ci#608). The precompiled 4.1 slice stays withheld until rake-compiler-dock ships Ruby 4.1.0 final in a stable image (rake-compiler/rake-compiler-dock#222); a Ruby 4.1 install builds the extension from source.',
    ],
    links: [
      { label: 'Install', href: '/install' },
      { label: 'The gem', href: 'https://rubygems.org/gems/kotoshu' },
    ],
  },

  {
    slug: 'gem-1-0-15-ruby-4-1-slice-withheld',
    date: '2026-12-25',
    kind: 'release',
    title: 'kotoshu 1.0.15: the Ruby 4.1 platform slice is withheld until the dock carries 4.1.0 final',
    summary:
      'Ruby 4.1.0 was released on 2026-12-25 with ABI 8, while the 1.13 dock image builds 4.1.0-preview1 (ABI 5); the Ruby 4.1 slice shipped in 1.0.14 is withdrawn, and a Ruby 4.1 install builds the extension from source.',
    senses: [
      'Ruby 4.1.0 was released on 2026-12-25 and declares binary ABI 8; the rake-compiler-dock 1.13 image used by the cross-builds was built on 2026-12-07 and carries 4.1.0-preview1, ABI 5. A release Ruby performs no ABI gate when it loads an extension, so the preview1-built Ruby 4.1 slice in kotoshu 1.0.14 loaded on 4.1.0 final — verified on ruby 4.1.0, revision 149c31e378 — against a superseded ABI. The sibling gems withheld the same leg (lutaml/lutaml#1937, parsanol/parsanol#701).',
      'kotoshu 1.0.15 is on RubyGems with the same 12 artifacts as 1.0.14, and every platform gem now declares Ruby >= 3.1 and < 4.1.dev (aarch64-mingw-ucrt >= 3.4 and < 4.1.dev). A Ruby 4.1 install therefore resolves the source gem and builds the extension from source through the rb-sys stable-API fallback; the tracking issue is kotoshu/kotoshu#405.',
      'The native-gems workflow gains a Ruby 4.1 leg that installs the source gem on Ruby 4.1 with a Rust toolchain and asserts that the native engine loads, which proves the published-form path a Ruby 4.1 user takes while the precompiled slice is withheld.',
      'The Ruby 4.1 slice returns to the platform gems when an rbsys image built against Ruby 4.1.0 final exists; the shared CI matrix runs Ruby 4.1 as experimental until metanorma/ci#608 graduates it (kotoshu made its own 4.1 legs required in 1.0.16).',
    ],
    links: [
      { label: 'Install', href: '/install' },
      { label: 'The gem', href: 'https://rubygems.org/gems/kotoshu' },
    ],
  },

  {
    slug: 'gem-1-0-14-ruby-4-1-platform-gems-yeptris',
    date: '2026-12-23',
    kind: 'release',
    title: 'kotoshu 1.0.14: Ruby 4.1 platform gems, Ractor support and Yeptris JSON',
    summary:
      'The platform gems extended to Ruby 4.1 on the rake-compiler-dock 1.13 image (that slice was withdrawn in 1.0.15); the public API runs from non-main Ractors, and JSON goes through Yeptris::JSON.',
    senses: [
      'kotoshu 1.0.14 is on RubyGems with the same 12 artifacts as 1.0.13: ruby (source), x86_64-linux, aarch64-linux, x86_64-linux-musl, aarch64-linux-musl, arm-linux, arm-linux-musl, arm64-darwin, x86_64-darwin, x64-mingw-ucrt, aarch64-mingw-ucrt and the x64-mingw32 stub. The platform gems declare Ruby >= 3.1 and < 4.2.dev, and aarch64-mingw-ucrt declares >= 3.4 and < 4.2.dev. The Ruby 4.1 slice was withdrawn in kotoshu 1.0.15: it was built against 4.1.0-preview1 (ABI 5), while 4.1.0 final declares ABI 8.',
      'The native slices are cross-compiled with oxidize-rb/actions/cross-gem on the rake-compiler-dock 1.13 image (the rbsys docker-rake-compiler-dock-1.13 tag), which carries Ruby 4.1.0 with 4.0.7, 3.4.11, 3.3.12, 3.2.11 and 3.1.7. The Ruby set is passed through RUBY_CC_VERSION, which rb-sys-dock reads directly when --ruby-versions is omitted; the release resolved lutaml 0.12.39, whose platform gems allow Ruby 4.1.',
      'JSON parsing and generation in the gem go through Yeptris::JSON from the yeptris runtime dependency (>= 0.6) rather than the json gem: Yeptris::JSON.load parses, Yeptris::JSON.dump writes compact output or pretty output with pretty: true, and Yeptris::JSON::ParseError reports parse failures. The library, the spec suite, the Rakefile sync task and the documented examples are migrated, and kotoshu code no longer requires the json gem.',
      'The release also carries the Ractor support merged after 1.0.13: the public API — Kotoshu.correct?, .suggest, .check, grammar_check, detect_language, the language and dictionary registries, and the native engine — runs from non-main Ractors, with per-Ractor state kept in Kotoshu::RactorLocal storage and static tables published shareable. Kotoshu::Native::LidModel#detect returns the typed Kotoshu::Language::Detection.',
    ],
    links: [
      { label: 'Install', href: '/install' },
      { label: 'The gem', href: 'https://rubygems.org/gems/kotoshu' },
    ],
  },

  {
    slug: 'gem-1-0-13-precompiled-platform-gems',
    date: '2026-12-20',
    kind: 'release',
    title: 'kotoshu 1.0.13: precompiled platform gems for every RubyGems platform',
    summary:
      'The release adds precompiled gems for musl, arm-linux, Windows on ARM and an x64-mingw32 stub — ruby plus 11 platform gems, all install without a compiler.',
    senses: [
      'kotoshu 1.0.13 is on RubyGems with a precompiled platform gem for every RubyGems platform (12 artifacts): ruby (source), x86_64-linux, aarch64-linux, x86_64-linux-musl, aarch64-linux-musl, arm-linux, arm-linux-musl, arm64-darwin, x86_64-darwin, x64-mingw-ucrt, aarch64-mingw-ucrt, and an x64-mingw32 stub.',
      'The platform gems are cross-compiled with oxidize-rb/actions/cross-gem (rb-sys-dock) for Ruby 3.1–4.0 — the parsanol-ruby pattern — and smoke-tested on their own hosts (Linux x86_64/ARM64, macOS ARM64/x86_64, Windows x64/ARM64) for the Rust engine loading with the auto default.',
      'The extension loader now also looks for the per-Ruby-ABI binary that cross-compiled gems carry (lib/kotoshu/<3.1..4.0>/kotoshu_native), with the flat path as fallback.',
      'The RubyGems verify guard was raised from 6 to the full 12-artifact platform set.',
    ],
    links: [
      { label: 'Install', href: '/install' },
      { label: 'The gem', href: 'https://rubygems.org/gems/kotoshu' },
    ],
  },

  {
    slug: 'kotoshu-1-0-12-source-registry-and-bom',
    date: '2026-12-12',
    kind: 'release',
    title: 'kotoshu 1.0.12: the source registry ships with the gem; lutaml 0.12; the BOM is published',
    summary:
      'The gem release carries the ratified source-registry specification at 1.0.0, run-envelope capture with a privacy gate, the corpus-recipe scripts and the restored language lanes, alongside the move to lutaml 0.12.',
    senses: [
      'kotoshu 1.0.12 was tagged on 2026-12-12 and published on RubyGems. The release carries the Source Registry and ML BOM Specification ratified at version 1.0.0, run-envelope capture in the training job specifications behind a privacy gate that keeps contract-restricted lines out of public records, the corpus-recipe scripts and the deberta-es, deberta-fr and deberta-ru lane configurations that the restored language states were trained from, and the published ML bill of materials under sbom/ in the repository.',
      'The dependency on lutaml-model was replaced by lutaml at version 0.12 or newer, and the Jekyll documentation bundle was separated into its own Gemfile so the two dependency sets can no longer conflict.',
      'The NOTICE now states that the Urdu spelling dictionary package is built from Wiktionary and is not a CLE derivative, and the release adds the Clause 16(e) extraction and memorization gate script for the Urdu POS tagger package, with aggregate metrics only.',
    ],
    links: [
      { label: 'Tag v1.0.12', href: 'https://github.com/kotoshu/kotoshu/releases/tag/v1.0.12' },
      { label: 'RubyGems versions', href: 'https://rubygems.org/gems/kotoshu/versions' },
      { label: 'The bill of materials', href: 'https://github.com/kotoshu/kotoshu/tree/main/sbom' },
    ],
  },

  {
    slug: 'gem-1-0-9-grammar-release',
    date: '2026-11-29',
    kind: 'release',
    title: 'kotoshu 1.0.9: the grammar release',
    summary:
      'The gem release carries the grammar-rule tiers for fourteen languages, the rubyzip security fix, and the native platform builds — closing a seventeen-day gap between the merged fixes and RubyGems.',
    senses: [
      'The rubyzip constraint relaxes to >= 2.3, < 4, verified in the shipped gemspec, so Bundler resolves rubyzip 3.4.0 alongside kotoshu and the GHSA-47m2-wp7j-p9vc path-traversal flagging clears for downstream apps.',
      'Grammar-rule tiers ship in the gem for fourteen languages — ninety-plus original rules, each verified unambiguous in clean text, with Serbian intentionally absent on documented grounds.',
      'The release also closes a pipeline gap: the version bump now lands on a release branch with the kotoshu-ci identity, so future cuts cannot be blocked by branch protection.',
    ],
    links: [
      { label: 'The release', href: 'https://github.com/kotoshu/kotoshu/releases/tag/v1.0.9' },
      { label: 'RubyGems', href: 'https://rubygems.org/gems/kotoshu/versions/1.0.9' },
    ],
  },

  {
    slug: 'gem-1-0-6-fixes',
    date: '2026-09-15',
    kind: 'release',
    title: 'kotoshu 1.0.6: four fixes and an honest library',
    summary:
      'Expired caches resolve instead of raising, the dictionary catalog reaches its repo again, a suggestion crash on tied scores is gone, and every URL the library builds now points somewhere live.',
    senses: [
      'An expired-but-present cache resolves: `Kotoshu.correct?` no longer raises `ResourceNotSetupError` for a language whose cached dictionary metadata predates bookkeeping, and `kotoshu setup --list` agrees with resolve. TTL now means refresh-at-setup, never absence-at-read.',
      '`Dictionaries::Catalog` fetches from the `v1` branch - every catalog download had been a 404 against a branch the dictionary repository abandoned. `NgramSuggest` no longer crashes with `comparison of Array with Array` when tied root scores span mixed dictionary entry shapes; the sort compares scores only. The deprecated dictionaries URL default and a dead model-URL fallback joined the fix.',
      'The typo layer hardened: a prebuilt matrix now carries the sha of the exact full-tier vocabulary it was derived over, and an arm that does not pair with the cached tier derives instead of answering wrong slates. The signature file parses for the first time, all 32 example walkthroughs run, and `kotoshu-lsp` 0.1.2 floors on the 1.0 engine line.',
    ],
    links: [
      { label: 'gem on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'CHANGELOG', href: 'https://github.com/kotoshu/kotoshu/blob/main/CHANGELOG.md' },
    ],
  },

  {
    slug: 'gem-1-0-5-instant-arming',
    date: '2026-09-14',
    kind: 'release',
    title: 'kotoshu 1.0.5: typo arming becomes a download',
    summary:
      'The typo-retrieval layer now ships prebuilt matrices for all six full-feature languages, setup backfills them on existing installs, and the engine records how it armed - plus a weekly guard against stale extension pins. The Rust crate follows at 0.2.1.',
    senses: [
      '`kotoshu setup LANG --typo` now ends with the language\'s 26 MB KTM1 matrix in the cache, and an install set up before the matrices existed picks one up on its next setup run instead of deriving the index at load time. Arming measures about half a second where deriving took 25 to 45 seconds, and German - the language where the hybrid\'s benchmark win is largest - arms in 511 ms against 44.9 s derived.',
      'The engine records which path won: `Kotoshu::Typo::Engine#armed_via` answers `:matrix` or `:derived`, `Kotoshu::ResourceManager.setup?(lang, resource: :typo_matrix)` probes the artifact, and `kotoshu setup --list` prints per-resource detail such as `en: spelling, model, typo, typo-matrix`. A stale extension can no longer silently fall back to deriving - a weekly workflow compares the extension\'s kotoshu-rs pin against main and fails loudly with the fix recipe, and the release verify job installs the shipped gem and asserts the native surface before green-lighting a cut.',
      'The Rust crate follows at 0.2.1 with the public matrix surface (`TypoEngine::from_matrix`, `TypoIndex::parse_ktm1`/`write_rows`), and the model registry grew a fetchability gate: every primary, mirror, and vocab URL is probed with ranged requests on each pull request and before every release, so a dead mirror can never reach a tag again.',
    ],
    links: [
      { label: 'gem on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'crate on crates.io', href: 'https://crates.io/crates/kotoshu' },
      { label: 'registry', href: 'https://github.com/kotoshu/models-fasttext-onnx' },
    ],
  },

  {
    slug: 'gem-1-0-2',
    date: '2026-09-12',
    kind: 'release',
    title: 'kotoshu 1.0.2: the Rust engine installs precompiled',
    summary:
      'gem install kotoshu now resolves a precompiled native platform gem on Linux, macOS, and Windows, so the Rust engine runs with no compiler toolchain, and the backend default became auto: use the native engine when it loads, fall back to pure Ruby when it does not.',
    senses: [
      'Five platform gems ship alongside the pure-Ruby gem — x86_64-linux, aarch64-linux, arm64-darwin, x86_64-darwin, and x64-mingw-ucrt — each carrying the compiled extension inside the gem and built natively on its own runner. The CI matrix proves every one by installing the platform gem into a toolchain-free environment and asserting that the native engine engages. RubyGems picks the platform gem automatically on a matching machine, and every other platform, including musl Linux, resolves the pure-Ruby gem exactly as before.',
      'The backend setting now defaults to auto, which selects the native engine when the extension loads and silently uses pure Ruby when it does not; KOTOSHU_BACKEND=native and KOTOSHU_BACKEND=ruby still force an engine explicitly. No output changes anywhere: both engines remain pinned to the frozen 2,630-vector conformance contract. The Docker CI image follows in the same arc by dropping its build-tool layer in favor of the platform gem.',
    ],
    links: [
      { label: 'gem on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'Install paths', href: '/install' },
    ],
  },

  {
    slug: 'gem-1-0-1',
    date: '2026-09-12',
    kind: 'release',
    title: 'kotoshu 1.0.1: deterministic ranking by construction',
    summary:
      'The gem now embeds the frozen Kelly frequency tiers, so a machine with a cold cache ranks suggestions exactly like the frozen conformance vectors, without any download, CI seeding, or dataset switch at cache expiry.',
    senses: [
      'This release closes the last dataset-divergence path. The frequency provider now falls back from the cache to the frozen embedded tiers before the local YAML file, and the embedded table is generated from the same arrays the Rust engine compiles in, with provenance and the upstream checksum stored inside the file. The empty-cache conformance comparison over all 2,630 vectors passes byte for byte with no cache present at all.',
      'The patch also threads the baseline suggestion-skip through the Jekyll generator, so baselined builds stop paying the sweep for covered words, matching the CLI and Rake paths. kotoshu-server 1.0.1 fixes its runtime floor, because the ~> 0.6 cap it had shipped with silently excluded the 1.x gem.',
    ],
    links: [
      { label: 'gem on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'Determinism writeup', href: '/news/gem-0-11-1' },
    ],
  },

  {
    slug: 'kotoshu-1-0',
    date: '2026-09-10',
    kind: 'release',
    title: 'kotoshu 1.0.0: the stability freeze',
    summary:
      'The coordinated 1.0 cut: the Ruby gem, @kotoshu/wasm, and kotoshu-server all reach 1.0.0 with the public surface frozen and the 2,630-vector Ruby==Rust conformance contract gated in CI on both sides.',
    senses: [
      'Version 1.0 freezes the strict two-stage resource model, in which setup is never implicit and the hot path never downloads; the CLI exit codes 0 through 3 and the JSON and SARIF output shapes; the kotoshu.resources/v1 registry schema and the /v1 HTTP prefix; the extension points for custom dictionary types and suggestion algorithms; and the behavioral contract itself, which is the set of 2,630 frozen conformance vectors that the Ruby and Rust engines must both match byte for byte, now enforced by CI jobs in both repositories.',
      'The last blocker before the cut was found by running the audit checklist, not by a user: suggestion ranking silently changed when the frequency cache passed its 7-day TTL, because the reader fell back to a differently-curated local dataset. Fixed, tested with the cache deliberately expired, and the compare job added so the invariant can never drift silently again.',
      'At 1.0 the gem is on RubyGems, @kotoshu/wasm is on npm with loadPack language packs for English, German, and Portuguese, and kotoshu-server ships model-aware checking. The GitHub action runs in six repositories including this one, and kotoshu-lsp, PyPI, crates.io, the Go client, and the zero-install playground complete the channel picture.',
    ],
    links: [
      { label: 'Docs home', href: '/docs' },
      { label: 'gem on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'Performance and correctness', href: '/docs/performance' },
    ],
  },

  {
    slug: 'gem-0-11-1',
    date: '2026-09-10',
    kind: 'release',
    title: 'kotoshu 0.11.1: baselines that work on real repositories',
    summary:
      'The baseline command now accepts directories and globs, ignores the personal dictionary, and skips the suggestion sweep, and check --baseline no longer generates suggestions for the occurrences it suppresses.',
    senses: [
      'Dogfooding action-kotoshu@v2 on the gem repository itself surfaced four defects in baseline init, all fixed: directories and globs expand exactly like check directory mode; a target matching no file is refused with the same File not found instead of silently vanishing; the personal dictionary is never consulted, so baselines freeze what every machine sees; and file reads scrub invalid bytes.',
      'The baseline generator also skips the suggestion sweep whose output it was discarding, which turned 49 CPU-minutes over the gem repository into 84 seconds. The gate side received the same treatment, so check --baseline only generates suggestions for occurrences that will surface. On this repository\'s own CI gate, 1,905 covered occurrences no longer generate suggestions, and the check phase dropped from 13 minutes to 14 seconds with identical output.',
      'The gem repository now runs its own spellcheck workflow — the sixth repo in the rollout and the first Ruby one, closing the loop that found these bugs.',
    ],
    links: [
      { label: 'gem on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'CI baselines docs', href: '/docs/integrations' },
    ],
  },

  {
    slug: 'gem-0-11-0',
    date: '2026-09-07',
    kind: 'release',
    title: 'All staged languages reachable; Korean and Nepali gain full support in kotoshu 0.11.0',
    summary:
      'setup no longer gates on a module, so 95 staged languages work out of the box with script-aware fallbacks, and Korean and Nepali join the full-feature 35.',
    senses: [
      'The basic tier (plan 107) derives AVAILABLE_LANGUAGES from the dictionaries manifest instead of a hardcoded module list, so every staged language installs and checks, with script-aware tokenizers and per-script keyboard fallbacks applied automatically. Modules are now upgrades rather than gates, and nn is wired as the 33rd full-feature language.',
      'Korean and Nepali reach full feature (plan 108) through a Hangul eojeol tokenizer on the Dubeolsik 2-set grid (KS X 5002) and a Devanagari tokenizer that keeps matras and conjuncts whole on the InScript grid, covering the last big-population languages without support. The total is 35 full-feature languages, with live specimen round trips in both scripts.',
      'The cut also carries the 1.0 public-surface cleanup: the global DictCommand leak is fixed, dead command classes and unused aliases are removed (1,095 lines), and the experimental checkers are documented. The suite runs 3,985 examples with conformance untouched.',
    ],
    links: [
      { label: 'kotoshu on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'gem PR #160 — basic tier', href: 'https://github.com/kotoshu/kotoshu/pull/160' },
      { label: 'gem PR #161 — ko and ne', href: 'https://github.com/kotoshu/kotoshu/pull/161' },
    ],
  },

  {
    slug: 'gem-0-10-0',
    date: '2026-09-07',
    kind: 'release',
    title: 'Personal dictionaries in the check path and native detection in kotoshu 0.10.0',
    summary:
      'kotoshu check finally consults the personal dictionary, and Kotoshu.detect_language identifies 176 languages through the pure-Rust lid reader.',
    senses: [
      'The personal dictionary reaches the check path (plan 105): a word added with kotoshu personal add stops being an error on the next check - case-insensitive, no metadata, one load per process, mirroring the editor integration. Opt out with --no-personal or KOTOSHU_PERSONAL_DICTIONARY=false. Until now the README story was false on the CLI path.',
      'Kotoshu.detect_language -> { code, score } (plan 106): the lid-176 model through the native extension, ~42 microseconds warm, 55/55 parity with the reference on the frozen corpus (en 0.87, de 0.99, ja 0.998, ar 0.97 live). Pure-Ruby installs keep the 7-language heuristic; kotoshu-server /v1/detect upgrades to the 176-language path in 0.1.2.',
    ],
    links: [
      { label: 'kotoshu on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'gem PR #155', href: 'https://github.com/kotoshu/kotoshu/pull/155' },
      { label: 'gem PR #156', href: 'https://github.com/kotoshu/kotoshu/pull/156' },
    ],
  },

  {
    slug: 'gem-0-9-3',
    date: '2026-09-07',
    kind: 'release',
    title: 'Twelve more languages ship in the gem with kotoshu 0.9.3',
    summary:
      'Full-feature batch 3 reaches RubyGems with 32 languages carrying modules and keyboards, plus the right-to-left tokenizer fix, on the 0.9.2 indexed-sweep base.',
    senses: [
      'Cut from main after PR #151: ar, id, fa, he, bg, sr, hr, sk, sl, lt, lv, et as full-feature modules (national keyboard grids, AVAILABLE_LANGUAGES 20 to 32, 49 engine-verified specimens). The script-aware word regex fix means kotoshu check -l ar|fa|he extracts real words from RTL documents.',
      'The release sits on the 0.9.2 sweep index, so the new languages get the indexed sweep from the first install, and gem install kotoshu now resolves 0.9.3 for lsp and server users too.',
    ],
    links: [
      { label: 'kotoshu on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'Language matrix', href: '/languages' },
    ],
  },

  {
    slug: 'full-feature-32',
    date: '2026-09-07',
    kind: 'release',
    title: 'Twelve more full-feature languages bring the total to 32',
    summary:
      'Arabic, Indonesian, Persian, Hebrew, and eight European languages join the full-feature set: gem modules, national keyboards, and engine-verified specimens.',
    senses: [
      'Plan 100 batch 3 promotes ar, id, fa, he, bg, sr, hr, sk, sl, lt, lv, and et from the degraded path to full feature. Enumeration was data-driven: every language present in both the dictionaries manifest and the models registry that lacked a module, ranked by speakers. ko and ne rank higher by speakers but need Hangul jamo and Devanagari tokenizers outside this batch.',
      'Six national keyboard grids (Arabic 101, Persian ISIRI 9147, Hebrew SI-1452, Bulgarian BDS, Serbian Cyrillic, Croatian/Slovenian QWERTZ) plus five parameterized Latin family members. AVAILABLE_LANGUAGES grows 20 to 32. A real bug fixed on the way: the script-aware word regex never reached the ar/fa/he tokenizers, so Kotoshu.check extracted zero words from RTL documents — those tokenizers now declare their script sets (fa includes ZWNJ).',
      'Forty-nine specimen pairs engine-verified across the twelve languages, plus RTL sentence round trips. Suite 3,887 examples, 0 failures.',
    ],
    links: [
      { label: 'Language matrix', href: '/languages' },
      { label: 'gem PR #151', href: 'https://github.com/kotoshu/kotoshu/pull/151' },
    ],
  },

  {
    slug: 'gem-0-9-2',
    date: '2026-09-07',
    kind: 'release',
    title: 'The sweep index reaches Ruby in kotoshu 0.9.2',
    summary:
      'Per-word sweep invariants now live in a lazily memoized per-dictionary index, which gives 2.2x on the English average and up to 6x on short words, with byte-identical outputs.',
    senses: [
      'This release is the twin of the wasm 0.3.2 release: Kotoshu::Suggestions::SweepIndex memoizes character lengths, Soundex codes, and length buckets on the dictionary, built at the first sweep. The edit-distance strategy draws its length window from the buckets with word-list order restored so ranking tie order is untouched, the phonetic strategy compares memoized codes, and the n-gram gate reads indexed lengths; the strategies also stop copying the whole word list per sweep.',
      'Warm benchmarks on full cached dictionaries under MRI 3.4.8 show the English average dropping from 1,472 to 661 ms per suggest (2.2x), the Spanish average from 2,591 to 1,396 ms (1.9x), and short words gaining up to 6.2x, with Teh at 185 ms, wrold at 656 ms, and gatoss at 1,249 ms. Mutation safety is explicit: every add_word, remove_word, clear, and merge path resets the memo, pinned by specs on real Hunspell and PlainText dictionaries.',
      'Outputs byte-identical across 14 en+es combinations; the 2,630 conformance vectors untouched and replay green; suite 3,795 examples, 0 failures; rubocop clean over 447 files. Soundex now lives once in Algorithms::Soundex, shared by strategy and index.',
    ],
    links: [
      { label: 'kotoshu on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'gem PR #148 — the sweep index', href: 'https://github.com/kotoshu/kotoshu/pull/148' },
    ],
  },

  {
    slug: 'gem-0-9-1',
    date: '2026-09-07',
    kind: 'release',
    title: 'The sweep fix reaches Ruby in kotoshu 0.9.1',
    summary:
      'Pure-Ruby suggestions drop from tens of seconds to under a second on full dictionaries, and the Damerau sweep ships for gem users, so Teh suggests The in first place.',
    senses: [
      'The patch release carries both suggestion-quality changes for gem users. The Damerau edit sweep charges transpositions one step, enumerates substitutions and insertions over the aff TRY string, and validates forms through affix-aware lookup, which puts Teh to The and definately to definitely in first place. The sweep-performance port builds one word index per generate instead of scanning the dictionary per keyboard variant, adds a length pre-gate ahead of the n-gram scan, computes Jaccard in one pass without the intermediate key-union array, and builds Soundex in reused buffers.',
      'Benchmarked on full en_US (48,262 words, MRI 3.4.8, pure-Ruby backend): Teh 20.6 s to 0.59 s, mispellings 140.2 s to 0.75 s, recieve 36.2 s to 0.70 s, definately 55.7 s to 0.87 s, asdfghjkl 39.6 s to 0.86 s. Suggestion outputs are byte-identical — the 2,630 conformance vectors are untouched, and equivalence fuzz against the old algorithms (6,004 find-word inputs, 22,011 soundex inputs, 2,986 similarity pairs) found zero mismatches.',
      'The dictionary data files that had ridden along under docs/verification-evidence are no longer packaged — the gem is 269 library files, no stray hunspell data. Suite 3,777 examples, 0 failures; rubocop clean.',
    ],
    links: [
      { label: 'kotoshu on RubyGems', href: 'https://rubygems.org/gems/kotoshu' },
      { label: 'gem PR #146 — the Damerau sweep', href: 'https://github.com/kotoshu/kotoshu/pull/146' },
      { label: 'gem PR #147 — the indexed sweep', href: 'https://github.com/kotoshu/kotoshu/pull/147' },
    ],
  },

  {
    slug: 'gem-0-9-0',
    date: '2026-09-06',
    kind: 'release',
    title: 'kotoshu 0.9.0 adds Norwegian and fixes dictionary corruption',
    summary:
      'Norwegian Bokmål and the no alias join the twenty language modules, and the long-reported remove_word corruption bug is fixed on RubyGems.',
    senses: [
      'Norwegian joins the module roster: registry v1.3.0 ships nb converted from fastText’s Bokmål-dominated cc.no while nn keeps cc.nn — and the gem now resolves both `nb` and the ISO macro-language `no` to the same Bokmål module, with å æ ø tokenizing as word characters through the shared Latin tokenizer.',
      'The dictionary-mutation bugs first reported in PR #93 are fixed and released: remove_word deleted the wrong word after a prior removal, the PlainText length index drifted out of sync on add and remove, and the suggest hot path could download implicitly — it is now cache-only with offline mode enforced, and `KOTOSHU_OFFLINE` genuinely works through default configuration.',
      'Also in the cut: `NearestNeighbor` accepts the full cosine range (in-vocabulary words no longer crash semantic analysis on rounding drift or true negatives), and the plan corpus — every TODO.impl record from 01 to 98 — is finally tracked in the repository.',
    ],
    links: [
      { label: 'kotoshu 0.9.0 on RubyGems', href: 'https://rubygems.org/gems/kotoshu/versions/0.9.0' },
      { label: 'CHANGELOG', href: 'https://github.com/kotoshu/kotoshu/blob/main/CHANGELOG.md' },
    ],
  },

  {
    slug: 'gem-0-8-0',
    date: '2026-09-06',
    kind: 'release',
    title: 'kotoshu 0.8.0 ships the integrations wave',
    summary:
      'The wave-1 program reaches RubyGems in one cut, bringing Unicode word detection for Greek and Cyrillic, directory-mode checking, baselines, inline ignores, and framework integrations for Rails, RSpec, Rake, and Jekyll.',
    senses: [
      'kotoshu 0.8.0 puts the whole wave-1 program on RubyGems in one cut: the thirteen language modules and nineteen keyboard layouts, directory-mode checking, CI baselines, inline ignore directives, a pre-commit hook, and four framework integrations, with no new runtime dependencies anywhere. The release also repairs remote `kotoshu setup` for staged languages through a sublayout-first, flat-fallback strategy, lets `kotoshu/tasks` and `kotoshu/jekyll` load standalone, and compares baseline paths canonically.',
      'Unicode word detection is the headline fix: word extraction had accepted only ASCII letters, so Greek and Ukrainian users could not check any text through the CLI. Extraction now follows the configured language’s tokenizer, using Greek for `el` and Cyrillic for `uk` with the in-word apostrophe kept (Мар’яна), and Latin capitals such as Å and Ä for Latin languages, while languages without a script tokenizer keep the historical behavior and the frozen conformance vectors are unchanged. Swedish dictionary loading is fixed alongside: `COMPOUNDRULE )k` uses `)` itself as a flag character, and every flag is now escaped at compile time so the affix reader no longer raises.',
      'Directory mode — `kotoshu check DIR [DIR ...]` — checks every file with a known text extension under `--include` / `--exclude` control, honoring `.gitignore` and `.ignore` through a standard glob subset (last-match wins, anchoring, nested scoping; files inside ignored directories cannot be re-included) and skipping hidden files plus `.git`, `node_modules`, `vendor`, and `target` by default. JSON and SARIF emit one combined document with per-file entries, `--baseline` applies per file, and single-file and stdin behavior is byte-identical to before.',
      'Ignores and baselines arrive as a pair: `kotoshu:disable-line`, `disable-next-line [WORDS]`, and the nestable `disable-file` / `enable-file` block are recognized in each format’s comment syntax, with suppressed words moving to `suppressed_errors` — listed by `--show-suppressed` and marked in result JSON and SARIF. `kotoshu baseline init` records existing debt count-based, so baselines survive reformatting; `check --baseline` lets covered errors pass, fails new ones, and reports stale entries as the debt shrinks.',
      'The integrations are opt-in and dependency-free: an ActiveModel `SpellingValidator` that raises one validation error per misspelling with the top suggestion in the message (real ActiveModel standalone — Rails not required), RSpec matchers whose failures list each misspelling and its suggestions, a Rake task over repository text files, and a safe Jekyll generator that fails the build on new spelling errors while a `.kotoshu-baseline.json` in the site source keeps baselined debt from blocking builds. The pre-commit hook (id `kotoshu`, `language: system`) ships too — honestly documented as requiring Ruby and the gem on PATH.',
      'Norwegian is not in this cut. The registry added nb at v1.3.0 today, but the gem-side `no` → `nb` alias and the Norwegian language module are next-cut work; 0.8.0’s thirteen new modules are the wave-1 thirteen and no more.',
    ],
    links: [
      { label: 'kotoshu 0.8.0 on RubyGems', href: 'https://rubygems.org/gems/kotoshu/versions/0.8.0' },
      { label: 'CHANGELOG', href: 'https://github.com/kotoshu/kotoshu/blob/main/CHANGELOG.md' },
      { label: 'Integrations — docs', href: '/docs/integrations' },
      { label: 'Ignores & baselines — docs', href: '/docs/ignores' },
    ],
  },

  {
    slug: 'full-feature-19',
    date: '2026-09-05',
    kind: 'release',
    title: 'Nineteen languages reach full-feature support',
    summary:
      'Thirteen language modules and a wave of keyboard layouts land in the gem, and full-feature support grows from six languages to nineteen.',
    senses: [
      'Language modules for ca, cs, da, el, hu, it, nl, pl, ro, sv, tr, uk, and vi — thin compositions over the shared Latin tokenizer and normalizer, with real care where the script demands it: Turkish dotless-i case folding, Greek final-sigma and accent normalization, and Greek and Cyrillic script tokenizers that keep non-Latin words whole.',
      'Keyboard layouts grow from five to nineteen: the Turkish-Q, Ukrainian-JCUKEN, and Greek-Phonetic national grids are mirrored from the models-repo eval harness with a drift spec guarding the mirror, and an eleven-member Latin family carries the real Nordic å/æ/ø and å/ä/ö keys over the qwerty and qwertz base grids.',
      'The CLI learns directory mode — `kotoshu check DIR` walks trees, honors `.gitignore` and `.ignore`, and applies baselines per file — with baselines wired into CI so existing errors never block a build while new ones still fail it.',
      'Framework integrations with no new runtime dependencies: a Rails/ActiveModel spelling validator, RSpec matchers that print each misspelling with its suggestions, a Rake task over repository text files, and a Jekyll generator that fails the build on new spelling errors.',
    ],
    links: [
      { label: 'kotoshu — CHANGELOG', href: 'https://github.com/kotoshu/kotoshu/blob/main/CHANGELOG.md' },
      { label: 'Framework integrations — docs', href: '/docs/integrations' },
      { label: 'Directory mode — CLI reference', href: '/docs/cli' },
      { label: 'Language matrix', href: '/languages' },
    ],
  },

  {
    slug: 'gem-0-7-0',
    date: '2026-09-05',
    kind: 'release',
    title: 'kotoshu 0.7.0 ships model tiers and the native extension',
    summary:
      'The biggest gem release so far brings tiered models with a registry, the native extension, and a conformance-frozen engine.',
    senses: [
      'The model tiers are `full` at about 120 MB, `fluency` at about 15 MB as the new default, and `mini` at about 3 MB, and they resolve through the models repository’s registry with SHA-256-verified primary, mirror, and vocab downloads. `KOTOSHU_MODEL_TIER`, `setup --model --tier`, and a tier-less legacy-cache bridge keep older caches loading.',
      'The optional native extension compiles the Rust core into the gem, `KOTOSHU_BACKEND=ruby|native|auto` selects it, and the Ruby and Rust engines agree on all 2,630 frozen conformance vectors.',
      'A confidence cascade skips the ONNX rerank when the composite strategies are already confident — semantic quality where it matters, plain speed where it does not.',
      'Hunspell correctness: CHECKCOMPOUNDPATTERN replacement support, dot-split casing, INITCAP ngram-root skip, and AF alias flag parsing. The integrational suite runs 176 examples with zero failures.',
    ],
    links: [
      { label: 'kotoshu 0.7.0 on RubyGems', href: 'https://rubygems.org/gems/kotoshu/versions/0.7.0' },
      { label: 'CHANGELOG', href: 'https://github.com/kotoshu/kotoshu/blob/main/CHANGELOG.md' },
      { label: 'Model tiers — docs', href: '/docs/caching' },
    ],
  },

  {
    slug: 'engine-correctness-wave',
    date: '2026-09-04',
    kind: 'event',
    title: 'Engine correctness wave: compound semantics and green conformance',
    summary:
      'CHECKCOMPOUNDPATTERN replacement semantics are ported, and all 2,630 conformance vectors pass in both the Ruby and the Rust engine.',
    senses: [
      'The gem’s CHECKCOMPOUNDPATTERN replacement semantics, the subtlest rule in the compound family, are ported to the Rust core, with the conformance vector pack regenerated from the gem’s engine.',
      'All 2,630 frozen vectors, comprising 1,315 `correct` and 1,315 `suggest` cases, pass in the Ruby engine, the Rust engine, and over the C ABI. Both sides of the conformance suite run in CI, so behavior cannot drift.',
    ],
    links: [
      { label: 'kotoshu-rs', href: 'https://github.com/kotoshu/kotoshu-rs' },
    ],
  },

  {
    slug: 'wasm-0-5-0',
    date: '2026-09-10',
    kind: 'release',
    title: 'loadPack ships in @kotoshu/wasm 0.5.0',
    summary:
      'A single language pack now carries the dictionary, the embedding tier, the vocabulary, and the bucket table, and one loadPack call turns one fetch into the complete set of engine handles.',
    senses: [
      'loadPack(packBytes) parses the KPK1 container, verifies the checksum of every section before constructing anything, and returns dictionary and model handles, with the model already bucket-attached when the pack carries a bucket table. The package published through keyless publishing after the owner cleared a publishing-policy setting on the npm side.',
      'The playground uses it for English, German, and Portuguese, so three or more round trips collapse into one, and per-artifact loading remains the fallback for languages without a pack.',
    ],
    links: [
      { label: '@kotoshu/wasm on npm', href: 'https://www.npmjs.com/package/@kotoshu/wasm' },
      { label: 'Playground', href: '/playground' },
    ],
  },

  {
    slug: 'worker-0-1-0',
    date: '2026-09-09',
    kind: 'release',
    title: 'The engine worker ships as @kotoshu/worker 0.1.0',
    summary:
      'The playground worker protocol ships on npm as createEngine, covering load, check, suggest-batch, semantic, and detect, with the same pinned resources, the same caching, and no install step.',
    senses: [
      '@kotoshu/worker exposes createEngine(onMessage), which speaks the full protocol the playground runs: dictionary loading with progress, batched priority suggestions, the opt-in semantic tier with buckets, and language detection, plus a ready new Worker() entry and the pure semantic-merge half. It runs in the browser and in Node.',
      'CI now enforces what docs used to claim: latency gates (en 56 ms average vs the 120 ms budget, pt 346 vs 700) and frozen wasm memory ceilings (en 46.9/64 MB resident with tier and buckets).',
    ],
    links: [
      { label: '@kotoshu/worker on npm', href: 'https://www.npmjs.com/package/@kotoshu/worker' },
      { label: 'kotoshu-rs PR #28', href: 'https://github.com/kotoshu/kotoshu-rs/pull/28' },
    ],
  },

  {
    slug: 'wasm-0-4-0',
    date: '2026-09-07',
    kind: 'release',
    title: 'Language detection and OOV bucket tables in @kotoshu/wasm 0.4.0',
    summary:
      'loadLid and detectLanguage bring 176-language identification, and bucket-backed out-of-vocabulary embedding lets Teh reach The through the model path.',
    senses: [
      'The lid-176 model (~1 MB + vocab) ships through the registry v1.4.0 mirror. The playground detect control loads it once, scores the editor text, and proposes a language switch — never auto-switches an explicit choice.',
      'Bucket-table siblings for English and German close the model-side Teh gap: n-grams absent from the vocabulary fall back to hashed bucket rows, while in-vocabulary behavior stays byte-identical.',
    ],
    links: [
      { label: '@kotoshu/wasm on npm', href: 'https://www.npmjs.com/package/@kotoshu/wasm' },
      { label: 'Playground', href: '/playground' },
    ],
  },

  {
    slug: 'wasm-0-3-2',
    date: '2026-09-07',
    kind: 'release',
    title: 'The per-dictionary sweep index ships in @kotoshu/wasm 0.3.2',
    summary:
      'Per-word sweep invariants now live in a per-dictionary index built once at the first sweep, so heavy dictionaries gain another 1.2 to 6x, Portuguese foremost.',
    senses: [
      'The 0.3.1 rewrite still walked the whole word list per sweep, decoding each word before its gate — the length window, the Soundex code, the n-gram length bound — all values that never change with the query. 0.3.2 builds them once per dictionary: char lengths, Soundex codes packed into four bytes, and length buckets that let the edit-distance sweep touch only its two-length window (word-list order restored before the ranking sort, so tie order and outputs are untouched).',
      'Benchmarks over the pinned dictionaries show the average per sweep dropping for Portuguese from 1,398 to 423 ms with the worst case from 1,931 to 656 ms, for Spanish from 522 to 89 ms, for Norwegian from 346 to 277 ms, for German from 184 to 148 ms, for Russian from 226 to 205 ms, for Italian from 144 to 127 ms, and for English from 52 to 45 ms. The one remaining heavy case is a short French word whose length window covers a dense slice of the French vocabulary, which is the floor for this algorithm as frozen by the conformance contract.',
      'Conformance unchanged at 2,630 vectors, outputs byte-identical; every transposed-word typo in the benchmark still recovers its intended word in the top five.',
    ],
    links: [
      { label: '@kotoshu/wasm on npm', href: 'https://www.npmjs.com/package/@kotoshu/wasm' },
      { label: 'kotoshu-rs PR #23 — the sweep index', href: 'https://github.com/kotoshu/kotoshu-rs/pull/23' },
      { label: 'Playground', href: 'https://www.kotoshu.org/playground/' },
    ],
  },

  {
    slug: 'wasm-0-3-1',
    date: '2026-09-07',
    kind: 'release',
    title: 'Suggestion sweeps complete in under a second with @kotoshu/wasm 0.3.1',
    summary:
      'The suggestion sweep is 10 to 200x faster on full dictionaries, returning the same suggestions byte for byte in milliseconds instead of seconds.',
    senses: [
      'A full-en_US sweep had been taking seconds, with Teh at 3.6 s, recieve at 17.3 s, and mispellings at 38.4 s measured over the published 0.3.0 module, because four allocation and scan patterns compounded per dictionary word: find_word scanned the whole word list per keyboard variant with a lowercase allocation per word, the n-gram strategy built a map of String trigrams per dictionary word, Soundex allocated a String per word, and the edit loops allocated a fresh char vector per word.',
      'The sweep now builds one word index per call (exact set plus lowercase-form map, borrowed for words already lowercase), packs trigrams into fixed-width integer keys in a reused scratch map with a length pre-gate, compares fixed Soundex keys, and reuses char buffers. Outputs are byte-identical: the 2630 conformance vectors all pass, and the benchmark set returns the same lists — Teh 320 ms, mispellings 189 ms, definately 145 ms, recieve 93 ms.',
      'The playground also sweeps as one batch now: the misspellings pane sends a single message for all its words, the worker walks the queue with a yield between words so a popover click jumps ahead, and a fresh check replaces the pending batch instead of stacking behind it.',
    ],
    links: [
      { label: '@kotoshu/wasm on npm', href: 'https://www.npmjs.com/package/@kotoshu/wasm' },
      { label: 'kotoshu-rs PR #21 — the indexed sweep', href: 'https://github.com/kotoshu/kotoshu-rs/pull/21' },
      { label: 'Playground', href: 'https://www.kotoshu.org/playground/' },
    ],
  },

  {
    slug: 'wasm-0-3-0',
    date: '2026-09-07',
    kind: 'release',
    title: 'The Damerau sweep ranks the right word first in @kotoshu/wasm 0.3.0',
    summary:
      'The Damerau edit sweep and model-generated candidates reach the browser: Teh now suggests The first, definately suggests definitely, and the playground shows every load and inference step.',
    senses: [
      'The engine-side fix changes the suggestion sweep to enumerate adjacent transpositions at cost 1, substitutions and insertions over the aff TRY string, and deletions, each validated through affix-aware lookup so that dictionary forms like `definite/IYVP` surface with their surface spelling. The root causes fixed were that the sweep had only ever enumerated stems, so suffixed words like `definitely` could not appear at any distance; that the INITCAP form `The` was lookup-valid but charged case plus transposition as two steps; and that the phonetic and keyboard strategies carried private edit-distance copies that still charged swaps double. Acceptance on full en_US, byte-identical across both engines: `Teh` to `The` at rank 1, `definately` to `definitely` at rank 1, with `recieve` to `receive` and `wrold` to `world` unregressed.',
      '`semanticSuggest(model, word, k)` joins the wasm surface: the int8 tier embeds an out-of-vocabulary word through its character n-grams and returns the nearest vocabulary words — candidate generation the edit-distance sweep cannot produce. The playground merges those neighbors into suggestion lists ahead of its context rerank, labeled with their cosine.',
      'The playground itself grew instrumentation: every artifact download — engine, dictionary, the optional semantic tier — reports a phase-labeled byte bar, checking reports the busy dot and elapsed milliseconds, the misspellings pane sweeps with per-word spinners and a done-of-total count, and the suggestion popover closes with a sweep and rerank timing footer. 2630 conformance vectors regenerated for the new sweep, zero divergence between the Ruby and Rust engines.',
    ],
    links: [
      { label: '@kotoshu/wasm on npm', href: 'https://www.npmjs.com/package/@kotoshu/wasm' },
      { label: 'gem PR #146 — the Damerau sweep', href: 'https://github.com/kotoshu/kotoshu/pull/146' },
      { label: 'kotoshu-rs PR #19 — the Rust port', href: 'https://github.com/kotoshu/kotoshu-rs/pull/19' },
      { label: 'Playground', href: 'https://www.kotoshu.org/playground/' },
    ],
  },

  {
    slug: 'wasm-0-2-0',
    date: '2026-09-06',
    kind: 'release',
    title: 'Semantic reranking in the browser with @kotoshu/wasm 0.2.0',
    summary:
      'The wasm engine gains the semantic path with loadModel and rerank over the int8 tiers, and CORS-open mirrors put all 55 languages within reach of a browser tab.',
    senses: [
      '`loadModel(model_bytes, vocab_bytes)` loads an int8-per-row embedding tier — mini ~3 MB, fluency ~15 MB — from ONNX bytes plus its `.vocab.json` sibling, returning a `KotoshuModel` that is the wasm twin of the gem’s ONNX provider, scored in pure Rust. `rerank(model, word, context)` returns the mean-cosine context score in [-1, 1] — 0.0 when the word or every token is out of vocabulary — so suggestion lists can be reordered in the browser the way the server does it. TypeScript declarations ship in the package.',
      'The mirrors make that fetchable: registry mirror URLs send `Access-Control-Allow-Origin: *` while GitHub release assets send no CORS header at all, so a browser tab can resolve a model tier for any of the 55 languages and pull it without a server in between. Version 0.2.0 was built and signed by the kotoshu-rs release workflow with a provenance attestation and zero dependencies.',
      'The Ruby API got its hosted reference the same morning: the YARD documentation is live at kotoshu.github.io/kotoshu/ — served from the site domain, deployed from the gem repository’s main branch — and already covers the 0.8.0 surfaces: model tiers and the confidence cascade, inline ignores, CI baselines, and the pre-commit hook.',
    ],
    links: [
      { label: '@kotoshu/wasm on npm', href: 'https://www.npmjs.com/package/@kotoshu/wasm' },
      { label: 'kotoshu-rs', href: 'https://github.com/kotoshu/kotoshu-rs' },
      { label: 'YARD API reference', href: 'https://kotoshu.github.io/kotoshu/' },
    ],
  },

  {
    slug: 'registry-v1-6-0',
    date: '2026-09-10',
    kind: 'release',
    title: 'Language packs and the typo-biencoder hybrid in registry v1.6.0',
    summary:
      'One fetch now loads a whole language through KPK1 packs for English, German, and Portuguese, and the typo-biencoder hybrid becomes the first alternative model to beat the full tier on every gate.',
    senses: [
      'A language pack concatenates the dictionary files, the mini tier, the vocabulary, and the bucket table into one KPK1 artifact with per-section checksum footers, so three round trips become one. loadPack on the wasm surface and pack mode in @kotoshu/worker both fall back to per-artifact loading when no pack exists.',
      'The model bake-off closed with a winner: the 0.48 MB typo-biencoder hybrid, which retrieves with the tiny bi-encoder and rescores with fastText, beats the full tier on every real-pair component at 3 to 4 ms per lookup. English gains +6.3 points on top-5 with a confidence interval of +4.9 to +7.7 over 2,509 pairs, German gains +28.6, Spanish gains +10, and no component regresses. The hybrid is registered opt-in as kotoshu://models/typo/typo-biencoder, and the candidates rejected on measurement along the way were int4, the MiniLM rerank, ModernBERT, and the standalone bi-encoder.',
      'The registry now carries 383 release assets, and the lid primary URLs work again after pointing at unattached assets since v1.5.0.',
    ],
    links: [
      { label: 'models-fasttext-onnx', href: 'https://github.com/kotoshu/models-fasttext-onnx' },
      { label: 'Performance docs', href: '/docs/performance' },
    ],
  },

  {
    slug: 'registry-v1-5-0',
    date: '2026-09-08',
    kind: 'release',
    title: 'Bucket tables for 47 languages in registry v1.5.0',
    summary: 'Model-generated candidates now reach out-of-vocabulary misspellings in 45 more languages, and eight languages were rejected on measurement with full evidence ladders.',
    senses: ['Forty-five new bucket-table siblings of 10 to 12 MB each let semanticSuggest embed the out-of-vocabulary n-grams the vocabulary lacks, in every language the fidelity gates passed. French rose from 0.696 to 1.000, Spanish from 0.667 to 1.000, and Russian from 0.623 to 1.000 in out-of-vocabulary resolution on real-corpus probes.','Eight languages (ar, cs, fa, he, ja, pl, vi, zh) were rejected on measurement, with the gates never weakened; full ladder evidence is committed for a future decision. Serbian and Swedish ship at K=65536 with a recorded size deviation.','The registry now holds 213 resources at revision 7, and the playground picks up every addition automatically.'],
    links: [{ label: 'models-fasttext-onnx', href: 'https://github.com/kotoshu/models-fasttext-onnx' }],
  },

  {
    slug: 'models-v1-3-0',
    date: '2026-09-06',
    kind: 'release',
    title: 'Semantic models cover 55 languages; Norwegian Bokmål arrives',
    summary:
      'The registry adds Norwegian Bokmål, with nb converted from fastText’s cc.no while nn keeps cc.nn, for a total of 55 languages and 165 tiered models behind the same eval gates.',
    senses: [
      'Registry v1.3.0 ships nb × 3 tiers — mini 2.9 MiB, fluency 14.5 MiB, full 114.4 MiB — bringing the registry to 55 languages, 165 resources, and 7.1 GiB at ONNX opset 11, behind the same measured per-tier evals that gate every other language.',
      'fastText publishes no `cc.nb`: the nb models are converted from `cc.no` and carry Bokmål provenance — `models/nb/metadata.json` records the source URL and sha256 of `cc.no.300.vec` — while `nn` ships separately from `cc.nn`, so both written standards of Norwegian are in the registry under their own codes.',
      'The registry itself carries no `no` entries: the ISO macro-language code resolves to `nb` on the engine side, and that alias — with the Norwegian language module — is next-cut gem work, not part of 0.8.0.',
      'That answers the no→nb/nn question this record left as an owner decision at v1.2.0, and it exhausts the convertible pool: what remains — fi sourcing and the nds resource-spec call — is owner decision, not pending work.',
    ],
    links: [
      { label: 'models-fasttext-onnx v1.3.0', href: 'https://github.com/kotoshu/models-fasttext-onnx/releases/tag/v1.3.0' },
      { label: 'Language matrix', href: '/languages' },
    ],
  },

  {
    slug: 'models-v1-2-0',
    date: '2026-09-05',
    kind: 'release',
    title: 'Semantic models cover 54 languages',
    summary:
      'The models registry grows from 22 to 54 languages, with 32 new languages shipped including the first right-to-left languages, behind unchanged eval gates.',
    senses: [
      'Registry v1.2.0 ships 32 new languages × 3 tiers for a total of 54 languages and 162 registry resources. Arabic, Persian, and Hebrew arrive as the registry’s first right-to-left languages, with new dictionaries verified against upstream license headers where none existed.',
      'The gates did not move, with fluency held at rank correlation 0.97 and top-1 0.95 and mini at 0.90 and 0.85, never weakened, and the whole batch clears them comfortably, with fluency at 0.9999 to 1.0000 correlation and mini near-lossless. The keyboard-aware evaluation grew ten more curated national grids so the newcomer languages are judged on their own keyboards.',
      'Not everything that converts ships. The nds language passed both gates but is ISO 639-2 only, while the registry’s language contract is two-letter codes; fi has no license-clear Hunspell source upstream; and fo, rw, ie, fur, and tlh have no fastText Common Crawl vectors at all. Every drop is recorded with its reason in the README.',
      'The candidate pool is now exhausted: every convertible language either ships or is dropped for a stated reason, so the coverage backlog is empty. What remains, namely the no→nb/nn alias, fi sourcing, and the nds Resource Spec call, is an owner decision rather than pending work.',
    ],
    links: [
      { label: 'models-fasttext-onnx v1.2.0', href: 'https://github.com/kotoshu/models-fasttext-onnx/releases/tag/v1.2.0' },
      { label: 'Language matrix', href: '/languages' },
    ],
  },

  {
    slug: 'models-v1-1-0',
    date: '2026-09-05',
    kind: 'release',
    title: 'Semantic models cover 22 languages',
    summary:
      'The models registry grows from 9 to 22 languages, with thirteen new FastText reranking tiers shipped behind the same eval gates.',
    senses: [
      'Registry v1.1.0 adds ca, cs, da, el, hu, it, nl, pl, ro, sv, tr, uk, and vi — every batch-one language whose dictionary exists — for a total of 22 languages × 3 tiers, 66 registry resources.',
      'The gates did not move: every fluency tier holds rank correlation 0.9999 with top-1 of at least 0.958, every mini tier is near-lossless, and a language that fails its gates ships nothing.',
      'The keyboard-aware eval grew with them — QWERTY/QWERTZ supplements plus curated Turkish-Q, Ukrainian ЙЦУКЕН, and Greek-phonetic noise grids — so newcomer languages are judged on their own keyboards.',
      'The released registry.json is byte-identical to the committed one: local rebuilds reproduce the CI sha256 exactly, so future expansions are verifiable, not trusted.',
    ],
    links: [
      { label: 'models-fasttext-onnx v1.1.0', href: 'https://github.com/kotoshu/models-fasttext-onnx/releases/tag/v1.1.0' },
      { label: 'Language matrix', href: '/languages' },
    ],
  },

  {
    slug: 'models-registry-v1-0-1',
    date: '2026-09-03',
    kind: 'release',
    title: 'Models registry v1.0.1 serves nine languages in three tiers',
    summary: 'FastText-ONNX embedding models for nine languages ship in full, fluency, and mini tiers.',
    senses: [
      'One registry, addressed as `kotoshu://models/{lang}/{tier}`, resolves every model with SHA-256 checksums, license, and minimum engine version; clients try the primary URL, then the mirror, then the vocab.',
      'Per-tier evaluation reports are published for each language. `fluency` is int8 with the top 50,000 words and near-lossless, while `mini` is the wasm and edge tier at about 3 MB.',
      'The `full` tier at about 120 MB also serves from a media-host mirror, so the first setup does not lean on release bandwidth.',
    ],
    links: [
      { label: 'models-fasttext-onnx', href: 'https://github.com/kotoshu/models-fasttext-onnx' },
      { label: 'Model tiers — docs', href: '/docs/caching' },
    ],
  },

  {
    slug: 'evidence-2026-09',
    date: '2026-09-12',
    kind: 'docs',
    title: 'Synthetic typo corpora, published error budgets, and suggestion reporting',
    summary:
      'Four new 5,000-pair dictionary-grounded typo corpora, a published per-tier error budget, one-click wrong-suggestion reporting in the playground, and a rebuilt Docker CI image.',
    senses: [
      'The synthetic corpora are verifiable by construction: every correction is a dictionary stem, every misspelling is reachable by a declared keyboard-noise operation, and the whole file is a seeded pure function of the dictionary pin. The headline measurement is that even the full tier can embed only about 1.5% of these realistic misspellings, which quantifies the gap between embedding tiers and actual misspellings and motivates the dictionary sweep.',
      'The performance documentation now carries the tier error budget, listing worst-case rank correlation and top-1 agreement across all 55 languages next to the gates that enforce them, so every claim about a cheaper tier carries its measured number.',
      'The playground popover gained a report link: one click opens a pre-filled issue with the word, the offered suggestions, the language, and the engine version, and nothing else. Verified reports feed the corpora.',
      'The Docker CI image could not install kotoshu at all once the native extension shipped; a newly added version guard caught the failure on its first run, and the image now builds the Rust accelerator properly.',
    ],
    links: [
      { label: 'Error budgets', href: '/docs/performance' },
      { label: 'Playground', href: '/playground' },
    ],
  },

  {
    slug: 'kotoshu-py-0-1-3-semalume-wheel-matrix',
    date: '2026-12-22',
    kind: 'release',
    title: 'kotoshu 0.1.3 on PyPI: one macOS universal2 wheel, manylinux2014 everywhere, i686 added',
    summary:
      'One macOS universal2 wheel, manylinux2014 for all six glibc arches (i686 added; armv7l at the glibc 2.17 floor) and musllinux_1_2 i686 — 17 abi3 wheels plus an sdist, all smoke-tested.',
    senses: [
      'kotoshu 0.1.3 is on PyPI with 17 abi3 wheels plus the sdist: Linux manylinux2014 (x86_64, i686, aarch64, armv7l, ppc64le, s390x; riscv64 ships as manylinux_2_39) and musllinux_1_2 (x86_64, i686, aarch64, armv7l; ppc64le and riscv64 also), one macOS universal2 wheel (x86_64 + arm64 slices), and Windows x64, x86 and ARM64. One wheel per platform serves every CPython from 3.10.',
      'New over 0.1.2: the two macOS wheels become one universal2 wheel (maturin universal2-apple-darwin), smoked on both Apple Silicon and Intel runners; manylinux2014 images for i686, ppc64le and s390x; manylinux2014 armv7l via a zig-linked cross compile at the glibc 2.17 floor (the manylinux project ships no manylinux2014 armv7l image); musllinux i686 zig-crossed.',
      'Every wheel is smoke-tested with scripts/python_wheel_smoke.py before upload; the release workflow is the kotoshu-py release.yml tag pipeline (kotoshu-v0.1.3), keyless via PyPI trusted publishing.',
    ],
    links: [
      { label: 'Install', href: '/install' },
      { label: 'Python client', href: '/docs/clients/python' },
      { label: 'PyPI', href: 'https://pypi.org/project/kotoshu/' },
    ],
  },

  {
    slug: 'kotoshu-py-0-1-2-full-wheel-matrix',
    date: '2026-12-20',
    kind: 'release',
    title: 'kotoshu 0.1.2 on PyPI: the wheel matrix covers every CPython platform',
    summary:
      'The release adds musllinux (x86_64, aarch64, armv7l, ppc64le, riscv64), Windows x86 and Windows ARM64 wheels — 16 abi3 wheels plus an sdist, all smoke-tested.',
    senses: [
      'kotoshu 0.1.2 is on PyPI with 16 abi3 wheels plus the sdist: Linux manylinux (x86_64, aarch64, armv7l, ppc64le, s390x, riscv64) and musllinux (x86_64, aarch64, armv7l, ppc64le, riscv64), macOS x86_64 and arm64, and Windows x64, x86 and ARM64. One wheel per platform serves every CPython from 3.10.',
      'New over 0.1.1: musllinux x86_64 and aarch64 via cibuildwheel on their native runners; musllinux ppc64le and riscv64 via cibuildwheel under QEMU; musllinux armv7l via a zig-linked cross compile (maturin --zig) — rustup ships no musl host installer for armv7l; Windows x86 via the i686-pc-windows-msvc cross target; Windows ARM64 natively on the windows-11-arm runner.',
      'Every wheel is smoke-tested with scripts/python_wheel_smoke.py before upload; the release workflow is the kotoshu-py release.yml tag pipeline (kotoshu-v0.1.2), keyless via PyPI trusted publishing. s390x ships manylinux only: Rust has no s390x musl std target.',
    ],
    links: [
      { label: 'Install', href: '/install' },
      { label: 'Python client', href: '/docs/clients/python' },
      { label: 'PyPI', href: 'https://pypi.org/project/kotoshu/' },
    ],
  },

  {
    slug: 'python-one-package-abi3',
    date: '2026-12-06',
    kind: 'release',
    title: 'Python: one package — kotoshu 0.1.1 ships the engine (abi3) and the client',
    summary:
      'pip install kotoshu now installs the Rust engine in-process as an abi3 wheel plus the kotoshu-server client; kotoshu-native is retired by a final stub release.',
    senses: [
      'kotoshu 0.1.1 is one package on PyPI. The Rust engine ships inside the wheel as an abi3 extension, so one wheel per platform serves every CPython from 3.10: linux x86_64 and aarch64, macOS x86_64 and arm64, windows x64, plus the architectures of the emulated matrix. kotoshu.native.dictionary checks Hunspell files in-process, and every wheel is smoke-tested under 3.10 and 3.13 in CI before it ships.',
      'The kotoshu-server client moves into the same package as the http extra (pip install kotoshu[http]): kotoshu.Client returns the typed results it always returned, and KOTOSHU_BACKEND=native|http|auto behaves as before. Code written against the old kotoshu-native wheel keeps working: import kotoshu_native is provided as a compatibility name.',
      'The retired kotoshu-native name is not re-released: its 0.1.1 wheel keeps working standalone, and the kotoshu package provides the kotoshu_native import name for code migrating to it. The Python package lives in the kotoshu-py repository.',
    ],
    links: [
      { label: 'kotoshu on PyPI', href: 'https://pypi.org/project/kotoshu/' },
      { label: 'The change', href: 'https://github.com/kotoshu/kotoshu-py/pull/7' },
      { label: 'Python docs', href: '/docs/clients/python' },
    ],
  },

  {
    slug: 'server-0-1-2',
    date: '2026-09-07',
    kind: 'release',
    title: '/v1/detect covers 169 languages in kotoshu-server 0.1.2',
    summary:
      'Detection prefers the lid-176 model through the gem 0.10.0 native path, and the engine field reports which detector served the answer.',
    senses: [
      'POST /v1/detect returns { language, confidence, engine }: lid-176 (176 languages, lazy model setup on first request) when kotoshu >= 0.10.0 and the native extension can load the model; heuristic (the 7-language fallback) otherwise - old gems, KOTOSHU_BACKEND=ruby, offline setup failures, or KOTOSHU_DETECT=heuristic. Setup failures log once and degrade; never a 5xx.',
      'The release also fixes a pre-existing failing build on main, where App::VERSION had drifted from the release-workflow bumps, and documents the engine field in the README and the OpenAPI schema.',
    ],
    links: [
      { label: 'kotoshu-server on RubyGems', href: 'https://rubygems.org/gems/kotoshu-server' },
      { label: 'server PR #6', href: 'https://github.com/kotoshu/kotoshu-server/pull/6' },
    ],
  },

  {
    slug: 'server-lsp-0-1-1',
    date: '2026-09-06',
    kind: 'release',
    title: 'kotoshu-server and kotoshu-lsp 0.1.1 republish with their real contents',
    summary:
      'The two ecosystem gems republish with their actual contents after the empty 0.1.0 cuts: kotoshu-server brings semantic models over HTTP, and kotoshu-lsp brings a personal dictionary that un-flags words.',
    senses: [
      'kotoshu-server 0.1.1 makes `gem install kotoshu-server` work. The 0.1.0 cut had been published with an empty file list because its gemspec collected files through `git ls-files` in a build environment without git. Version 0.1.1 ships the real server: `/v1/check` with the optional `model` flag providing cascade-guarded ONNX reranking memoized per language, `/v1/languages` reporting model availability, and boot-time opt-in through `KOTOSHU_SERVER_MODEL_LANGS` and `KOTOSHU_SERVER_MODEL_TIER`, bringing semantic quality to every SDK user with no implicit downloads.',
      'kotoshu-lsp 0.1.1 reads the personal dictionary at `~/.config/kotoshu/personal.dic`, reloads it when the file changes, and answers `kotoshu.addToPersonalDictionary` server-side, so adding a word republishes diagnostics in any LSP editor and the flag clears immediately. The first-diagnostic column bug (a −11 offset on didOpen) is fixed as well.',
      'Both published through RubyGems trusted publishing — the OIDC exchange, the version bump, and the push all ran in CI with no stored credentials. The empty 0.1.0s stay listed: rubygems does not allow self-yanking versions older than 30 days; install unpinned and you get 0.1.1.',
    ],
    links: [
      { label: 'kotoshu-server 0.1.1 on RubyGems', href: 'https://rubygems.org/gems/kotoshu-server/versions/0.1.1' },
      { label: 'kotoshu-lsp 0.1.1 on RubyGems', href: 'https://rubygems.org/gems/kotoshu-lsp/versions/0.1.1' },
      { label: 'HTTP API — docs', href: '/docs/clients/http' },
    ],
  },

  {
    slug: 'action-v2',
    date: '2026-09-07',
    kind: 'release',
    title: 'GitHub Action v2 adds gem directory mode and baselines',
    summary:
      'The files input now walks the whole repository tree, and baselines, include/exclude, and SARIF suppression notes ship in the wrapper that CI actually runs.',
    senses: [
      'Version 1 expanded globs in bash and had no baseline input, even after the gem shipped directory mode and baselines in 0.8.0. Version 2 passes paths straight to kotoshu check, adds baseline, include, exclude, show_suppressed, and category inputs, and merges per-file SARIF runs so upload-sarif accepts the report.',
      'A self-test workflow runs the action against a fixture repository with two misspellings and a committed baseline: baselined entries pass as notes, new errors fail, and gitignored files stay out. The action requires gem 0.8.0 or newer, and the v2 tag was cut by the owner.',
    ],
    links: [
      { label: 'Action docs', href: '/docs/clients/action' },
      { label: 'action-kotoshu PR #2', href: 'https://github.com/kotoshu/action-kotoshu/pull/2' },
    ],
  },

  {
    slug: 'keyless-publishing',
    date: '2026-09-05',
    kind: 'event',
    title: 'Keyless publishing on every channel',
    summary:
      'Releases now reach npm, RubyGems, and crates.io through CI-held OIDC trust — no long-lived tokens stored anywhere.',
    senses: [
      'npm publishes `@kotoshu/client` and `@kotoshu/wasm` keyless: the release workflow exchanges GitHub’s OIDC identity for registry trust, and every artifact carries a provenance attestation.',
      'crates.io trusted publishing (RFC 3691) is registered and verified for the `kotoshu` crate — the exchange was proven by a smoke dispatch before the first release. The first publish of a crate still needs a token; keyless covers 0.1.1 onward.',
      'RubyGems is wired the same way — the gem’s release workflow plus the owner-side registration — so `gem push` never runs on a stored credential.',
    ],
    links: [
      { label: 'kotoshu-rs — publishing ledger', href: 'https://github.com/kotoshu/kotoshu-rs/blob/main/TODO.impl/06-publishing.md' },
      { label: 'npm provenance', href: 'https://docs.npmjs.com/generating-provenance-statements' },
      { label: 'crates.io trusted publishing', href: 'https://crates.io/docs/trusted-publishing' },
    ],
  },

  {
    slug: 'npm-and-crates-io-live',
    date: '2026-09-05',
    kind: 'release',
    title: 'The engine ships on npm and crates.io',
    summary: '@kotoshu/client and @kotoshu/wasm are on npm and the kotoshu crate is on crates.io, all at 0.1.0.',
    senses: [
      '`@kotoshu/client` 0.1.0 is the typed HTTP client for Node 18+, Deno, Bun, and browsers, covering check, suggest, detect, and correct.',
      '`@kotoshu/wasm` 0.1.0 is the whole engine compiled to WebAssembly at 291 KiB gzipped; a consumer constructs a dictionary from `.aff`/`.dic` contents and checks words in-process and offline.',
      '`kotoshu` 0.1.0 on crates.io is the Rust core itself, exposing `Dictionary::load`, `correct`, ranked `suggest`, the batch C ABI, and the models registry behind the `resources` feature.',
    ],
    links: [
      { label: '@kotoshu/client on npm', href: 'https://www.npmjs.com/package/@kotoshu/client' },
      { label: '@kotoshu/wasm on npm', href: 'https://www.npmjs.com/package/@kotoshu/wasm' },
      { label: 'kotoshu on crates.io', href: 'https://crates.io/crates/kotoshu' },
    ],
  },

  {
    slug: 'pypi-live',
    date: '2026-09-04',
    kind: 'release',
    title: 'Python packages ship on PyPI',
    summary: 'The Python HTTP client and the maturin wheel that embeds the Rust engine both ship at 0.1.0.',
    senses: [
      '`kotoshu` 0.1.0 is the Python client, exposing `Client.check`, `suggest`, `detect`, and `correct` over the HTTP API with the same result types the other SDKs use.',
      '`kotoshu-native` 0.1.0 is a maturin-built wheel embedding the Rust engine. `KOTOSHU_BACKEND=native|http|auto` picks the backend, and word-level checking runs fully offline with no server involved.',
      'Result handling is identical across backends: the same `Suggestion` rows come back whether the engine runs in-process or over the wire.',
    ],
    links: [
      { label: 'kotoshu on PyPI', href: 'https://pypi.org/project/kotoshu/' },
      { label: 'kotoshu-native on PyPI', href: 'https://pypi.org/project/kotoshu-native/' },
    ],
  },

  {
    slug: 'ring-around-the-gem',
    date: '2026-08-01',
    kind: 'release',
    title: 'The ecosystem around the gem: LSP, server, Go client, and Action',
    summary: 'kotoshu-lsp, kotoshu-server, kotoshu-go, and action-kotoshu all reach their first releases.',
    senses: [
      '`kotoshu-lsp` provides diagnostics, quick-fixes, and hover suggestions in any editor that speaks LSP.',
      '`kotoshu-server` provides seven JSON endpoints over Rack, Sinatra, and Puma, forming the deployment surface for every SDK.',
      '`kotoshu-go` and `action-kotoshu` provide a Go client with context-aware methods and a GitHub Action that lands SARIF in the Security tab.',
    ],
    links: [
      { label: 'kotoshu-lsp', href: 'https://github.com/kotoshu/kotoshu-lsp' },
      { label: 'kotoshu-server', href: 'https://github.com/kotoshu/kotoshu-server' },
      { label: 'kotoshu-go', href: 'https://github.com/kotoshu/kotoshu-go' },
      { label: 'action-kotoshu', href: 'https://github.com/kotoshu/action-kotoshu' },
    ],
  },

  {
    slug: 'scorecard-states-measurement-protocols',
    date: '2026-12-18',
    kind: 'docs',
    title: 'The grammar scorecard now states the protocol behind every score',
    summary:
      'Every scorecard row carries a disclosure naming the measurement protocol that produced its score, and the footnote names the two scoring instruments.',
    senses: [
      'Each grammar scorecard row now carries a Measurement protocol disclosure that states the protocol that produced its score: the official M² scorer on CoNLL-14 for English, and the strict span scorer with its artifact guards on a held-out benchmark for the other languages.',
      'The footnote now states the two scoring instruments — the English score uses the official M² scorer on CoNLL-14, every other score uses the strict span scorer — and that the protocol under each row is the record for that score.',
      'The same pass corrected stale claims: the install page states the current releases (gem 1.0.12, crate 0.4.1, server 1.2.1, lsp 0.1.3) and counts (36 full-feature languages, 98 staged dictionaries); the HTTP guide states the current server release; the frequency roster and the per-language notes follow the 20-list manifest.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
      { label: 'Install', href: '/install' },
    ],
  },

  {
    slug: 'frequency-lists-variant-pure-chinese',
    date: '2026-12-18',
    kind: 'event',
    title: 'The frequency lists are now variant-pure: four Chinese lists and 20 language lists in the manifest',
    summary:
      'The frequency-list-kelly repository filtered cross-script entries from the Chinese lists, retired the script-mixed zh list to legacy/, and its manifest now lists 20 languages.',
    senses: [
      'The Chinese frequency lists are now variant-pure: a character-level OpenCC Hans/Hant classification dropped cross-script entries from zh-Hans-CN (9 entries, 90,389 → 90,380), zh-Hant (381 entries, 55,144 → 54,763), zh-Hant-TW (655 entries, 61,239 → 60,584), and zh-Hant-HK (995 entries, 65,121 → 64,126); ranks were renumbered, the tiers rebuilt, and metadata.script_filter records the filter.',
      'The legacy script-mixed zh.json list is no longer shipped from data/; it is kept under legacy/zh.json. data/no.json is now labeled Norwegian Bokmål (metadata.variant).',
      'The manifest now declares 23 resources — 20 language lists (including the four Chinese variants) and the ar, el, and ru transliteration tables — and the language page lists all 20 frequency languages.',
    ],
    links: [
      { label: 'Frequency lists repository', href: 'https://github.com/kotoshu/frequency-list-kelly' },
      { label: 'Language support', href: '/languages' },
    ],
  },

  {
    slug: 'urdu-weights-license-controlled-model-bom-published',
    date: '2026-12-13',
    kind: 'event',
    title: 'Urdu weights move behind the license boundary; every model gains a published provenance record',
    summary:
      'The Urdu grammar-correction weights are no longer publicly downloadable, and a machine-readable provenance record for every model now ships with the source repository.',
    senses: [
      'The Urdu grammar-correction weights and their model card have been moved behind the Ribose–CLE license boundary as of 2026-12-11, and they are no longer publicly downloadable; the acknowledgment of the Center for Language Engineering resources remains on the About page, and the Urdu spelling dictionary in the gem continues to be built from Wiktionary and contains no licensed material.',
      'Every published model now carries a machine-readable provenance record: the CycloneDX 1.6 ML bill of materials in the kotoshu source repository under sbom/ lists each training source with its license, its content hashes and its lineage, and the record is regenerated from the project\'s source registry by pull request whenever a source changes.',
      'The grammar-models page now states the measured size of every shipped ONNX file rather than a catalog figure, and its Chinese·Korean entry states the status notice from that model card: the shipped checkpoint measures F0.5 0.003 and 0.022 on held-out Chinese, and a repair trained on verified data is in flight.',
      'The same page now states where the models stand against the published state of the art, with every external number attributed: the English model reports F0.5 0.5458 on CoNLL-2014 against 72.8 for the leaderboard state of the art (Omelianchuk et al., BEA 2024) and 65.3 to 66.5 for the 2019 GECToR baselines of the same architecture, and the page states plainly that the other languages have not been measured on the public real-learner benchmarks of their languages.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
      { label: 'The bill of materials', href: 'https://github.com/kotoshu/kotoshu/tree/main/sbom' },
      { label: 'About', href: '/about' },
    ],
  },

  {
    slug: 'shelf-completion-campaign',
    date: '2026-11-28',
    kind: 'release',
    title: 'Shelf completion: German measured, three gates lost honestly, rules for nine languages',
    summary:
      'The completion campaign closed every open lane: German received its first corruption-gold benchmark (0.8018), three experimental rungs lost their gates and the incumbents stand, starter rule tiers shipped for nine more languages, and every model card now carries a platform-labeled performance measurement.',
    senses: [
      'German grammar-de v2 published at F0.5 0.8018 (precision 0.9686) on the fixed 1,500-sentence held-out benchmark — German’s first corruption-gold measurement; the previous weights were judged by an LLM and the card states the instrument change rather than comparing across instruments.',
      'Three experimental rungs lost their pre-committed gates, and each incumbent stands with the verdict recorded: the full-MEGA English scale-up (0.4803 against 0.5458 on CoNLL-14), the CJK deberta candidate (held-out Chinese collapsed even as real-error slices improved), and the Korean real-error fold-in (0.4397 against 0.5558 — real-learner corrections taught noisier editing). A benchmark program is only as credible as its losses.',
      'Starter grammar-rule tiers shipped for nine more languages — German, Polish, Dutch, Portuguese, Ukrainian, Turkish, Greek, Korean, and Russian — ninety original rules written to the false-positive budget: every pattern is unambiguously wrong in clean text, legally ambiguous pairs are excluded, and no third-party rule data is used.',
      'Every published model card now carries a measured decode performance row with its platform named — the measurement classes are labeled and never mixed. The measurement pipeline itself moved to cloud runners, where the full CoNLL-14 decode completes in under an hour.',
    ],
    links: [
      { label: 'The full scorecard', href: '/grammars' },
      { label: 'Models on Hugging Face', href: 'https://huggingface.co/kotoshu' },
    ],
  },

  {
    slug: 'deberta-shelf',
    date: '2026-11-25',
    kind: 'release',
    title: 'The deberta shelf: every published grammar model re-trained on deberta-v3-base',
    summary:
      'The deberta-v3-base encoder has replaced mdeberta across the published grammar shelf — fourteen languages re-gated on their fixed held-out benchmarks, and every gate produced a higher number. The largest single gain is Italian at +115%.',
    senses: [
      'The wave re-gated each language on the identical fixed benchmark its previous weights measured on, so every comparison holds the data constant and changes only the encoder. Ten gates ran this quarter, and ten produced higher numbers.',
      'The published shelf now reads: English 0.5458 on the CoNLL-14 full set (3.4× LanguageTool), French 0.9803, Italian 0.8035, Polish 0.7698, Ukrainian 0.7401, Turkish 0.7526, Dutch 0.739, Serbian 0.739, Portuguese 0.7902, Greek 0.6471, Korean 0.5558, Spanish 0.668, and Urdu 0.9137 on its CLE-derived gate.',
      'Every artifact ships as a single fp16 ONNX file with Cast-to-fp32 nodes, verified on Apple Silicon and x86-64 Linux; each model card carries a measured MIN_CONFIDENCE calibration sweep through the product decoder, and serving.json ships the calibrated default.',
      'The largest single gain is Italian: F0.5 0.374 to 0.8035 (+115%, recall 4.4× at equal precision) on the identical 1,468-sentence benchmark. The smallest gain is Spanish at +7.7% against its precision-first baseline, and the strongest previous bar — Ukrainian 0.676 — also fell, to 0.7401.',
      'Each language keeps the fixed corruption-gold benchmark of its earlier line, a seed-pinned pack rebuild, and a lineage note naming the weights it supersedes; the superseded weights remain in each repository history.',
    ],
    links: [
      { label: 'The full scorecard', href: '/grammars' },
      { label: 'Models on Hugging Face', href: 'https://huggingface.co/kotoshu' },
    ],
  },

  {
    slug: 'grammar-models-multilingual',
    date: '2026-10-30',
    kind: 'release',
    title: 'Grammar models: nine languages, measured honestly',
    summary:
      'The neural grammar family gets its public ledger — English, French, Spanish, and German shipped today with fp32 cross-architecture weights; Russian and the CJK trio are in final evaluation.',
    senses: [
      'English anchors the family: F0.5 0.522 on the CoNLL-14 full set under the official M² scorer — 2.49× LanguageTool on the same test.',
      'French and Spanish ship re-measured fp32 weights (F0.5 0.782 and 0.620 on held-out benchmarks under the strict span scorer), fixing an x86-only inference defect found and killed this week.',
      'Every shipped file is a single ONNX artifact verified on Apple Silicon and x86-64 Linux — no Python runtime, same loader filename, one confidence check away from publish.',
      'Russian and the Chinese·Japanese·Korean model are trained and packaged; their scores appear when they survive the measurement pipeline — not before.',
    ],
    links: [
      { label: 'The full scorecard', href: '/grammars' },
      { label: 'Models on Hugging Face', href: 'https://huggingface.co/kotoshu' },
    ],
  },

  {
    slug: 'grammar-en-v050-deberta-real-mix',
    date: '2026-12-19',
    kind: 'event',
    title: 'grammar-en v0.5.0-deberta-real-mix: CoNLL-14 gate 0.5835, calibrated 0.5884',
    summary:
      'The public kotoshu/grammar-en model now carries the real-mix rung — cLang-8 plus the 400k MEGA slice — moving the English gate from 0.5808 to 0.5835 and the calibrated serving surface from 0.5866 to 0.5884.',
    senses: [
      'The candidate trained on the 2,754,934-row mix — the 2,354,934 cLang-8 rows plus the 400,000-row MEGA slice — won its sweep on the official CoNLL-14 M² scorer (full 1,312 sentences, 4 decode rounds from the shipped artifact).',
      'Gate (MIN_CONFIDENCE 0.0): F0.5 0.5835 (P 0.6235, R 0.4644) against v0.4.0-deberta-real at 0.5808 (P 0.6188, R 0.4663). The calibration sweep: 0.0 → 0.5835, 0.3 → 0.5884, 0.5 → 0.5854, 0.7 → 0.5831 — best at 0.3, where serving.json now ships.',
      'The kotoshu/grammar-en repo carries the new weights (repo sha eb9483c6) with the card and serving.json {"min_confidence": 0.3}; the v0.4.0-deberta-real weights remain in the repo history. The corpus inherits the Lang-8 research-only terms; the release is a research model under CC-BY-NC-SA-4.0.',
      'Registered in the source registry: grammar-en lineage adds gector-corpus-en-mega-slice, run en-historical-20261219-01, and ckpt-en-deberta-real-mix becomes the line\'s current-best state.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
      { label: 'The model card', href: 'https://huggingface.co/kotoshu/grammar-en' },
    ],
  },

  {
    slug: 'real-learner-data-german-russian-losses',
    date: '2026-12-18',
    kind: 'event',
    title: 'Real-learner data lifted English only: the German and Russian rungs are recorded losses',
    summary:
      'The cLang-8 recipe was extended to German and Russian, four candidates were trained and measured, and none beat its incumbent; the verdicts and the corpora are recorded.',
    senses: [
      'The official cLang-8 pairing recipe was extended to German and Russian on 2026-12-16: the google-research-datasets/clang8 pairing at a pinned revision, labeled with the gem\'s filters — 112,474 GECToR-labeled German rows and 44,557 Russian rows. The CoNLL-14 leak filter is English-only.',
      'German: the cLang-8-only candidate (112,474 rows) measured F0.5 0.287 (P .39, R .14), and the mix candidate (1,546,892 rows = the 1,434,418-row German corpus + cLang-8) measured 0.7266 (P .99, R .35) — against the published de model at 0.7633 at the same MIN_CONFIDENCE and a 0.8018 gate.',
      'Russian: the cLang-8-only candidate (44,557 rows) measured F0.5 0.1047 (P .19, R .04), and the mix candidate (226,732 rows = the 182,175-row v11 corpus + cLang-8) measured 0.6574 (P .81, R .37) — against the published v12 model at 0.7335.',
      'None of the four candidates was adopted: the published models stand, and the checkpoints remain research-only T4 candidates in the source registry (runs de-train-20261216-01, de-train-20261217-01, ru-train-20261216-01, ru-train-20261217-01). The same real-learner recipe lifted English from 0.5458 to 0.5808 (v0.4.0-deberta-real).',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
    ],
  },

  {
    slug: 'grammar-en-v040-deberta-real-published',
    date: '2026-12-17',
    kind: 'event',
    title: 'grammar-en ships the real-learner rung: CoNLL-14 F0.5 0.5808, +3.5 points',
    summary:
      'The kotoshu/grammar-en model repo now carries v0.4.0-deberta-real, trained on the cLang-8 corpus — the published English model moves from 0.5458 to 0.5808 on the official CoNLL-14 M² scorer.',
    senses: [
      'The public model repo kotoshu/grammar-en now carries v0.4.0-deberta-real: the deberta-v3-base rung trained on the 2,354,934-row cLang-8 real-learner corpus (the official pairing of the Lang-8 raw corpus with the gT5 targets; 2,372,119 pairs, the count the upstream README documents). The v0.3.0-deberta weights remain in the repo history.',
      'Measured on the official CoNLL-14 test set with the official M² scorer — the full 1,312 sentences, four decode rounds from this exact shipped artifact: gate F0.5 0.5808 (precision 0.6188, recall 0.4663), +3.5 points over v0.3.0-deberta (0.5458) and 3.5× LanguageTool. The MIN_CONFIDENCE sweep rises 0.5808 → 0.5846 → 0.5855 → 0.5866 at 0.0/0.3/0.5/0.7; serving.json now ships 0.7 (0.5866 calibrated).',
      'The corpus inherits the Lang-8 research-only terms; the owner decided to publish the model as a research model under the same CC-BY-NC-SA-4.0 line as the other grammar weights.',
      'Registered in the source registry: grammar-en lineage → corpus-en-real-clang8 + deberta-v3-base; run en-historical-20261216-01; ckpt-en-deberta-real is the line\'s current-best state and the previous MEGA-slice state is T4.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
      { label: 'The model card', href: 'https://huggingface.co/kotoshu/grammar-en' },
    ],
  },

  {
    slug: 'grammar-cjk-v11-weights-shipped',
    date: '2026-12-16',
    kind: 'event',
    title: 'grammar-cjk ships the v11 weights: 0.661 / 0.788 on held-out Chinese, 0.319 on Japanese',
    summary:
      'The kotoshu/grammar-cjk model repo now carries v11 — Chinese, Japanese and Korean in one ONNX file — with its measured results re-verified and recorded.',
    senses: [
      'The public model repo kotoshu/grammar-cjk now carries v11: one mdeberta model over Simplified Chinese, Traditional Chinese, Korean and Japanese (int8 ONNX, 487 MB, 93,560-piece union sentencepiece vocabulary). It replaces the v0.2.0 weights that had remained in the repo since 2026-10-22 and which re-measured at zero edits.',
      'Re-verified 2026-12-16 by re-scoring the stored decodes with factory/gold_score.py: F0.5 0.661 on zh-Hans (precision 0.658, recall 0.673) and 0.788 on zh-Hant (0.771 / 0.866); real-error slices 0.111 (NLPCC-style) and 0.349 (CSCD-style); Korean held-out 0.129; Japanese JWTD 0.319. The numbers are stable at MIN_CONFIDENCE 0.3 and 0.5; the decode is 4 rounds, Chinese word-segmented with the corpus build\'s dictionary, Japanese via suika.',
      'The v11 candidate won the campaign\'s face-off (2026-11-17) and stood after the v12 and v13 challengers lost; it trained on the CJK v11 mix (1,454,363 GECToR-labeled rows). The artifact parity gate passed (ORT-versus-torch row agreement 1.0).',
      'Recorded in the source registry: the grammar-cjk lineage resolves to the v11 corpus and mdeberta-base, the historical run cjk-historical-20261117-01 pins the repo state, and the model card carries the measured table and the corrected history.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
      { label: 'The model card', href: 'https://huggingface.co/kotoshu/grammar-cjk' },
    ],
  },

  {
    slug: 'english-real-learner-candidate-beats-published-model',
    date: '2026-12-15',
    kind: 'event',
    title: 'A real-learner-trained English candidate measures 0.5791 on CoNLL-2014, above the published model',
    summary:
      'Training on the cLang-8 real-learner corpus lifts the project\'s English F0.5 from 0.5458 to 0.5791 on the official M² scorer; the candidate is research-only and not adopted.',
    senses: [
      'The training corpus is cLang-8: the official pairing of the homed Lang-8 raw corpus with the gT5 target sentences produced 2,372,119 pairs — the row count the upstream README documents — and the gem\'s labeling recipe, with the CoNLL-14 leak filter, kept 2,354,934 GECToR-labeled rows. A DeBERTa-v3 model was trained on them on HF Jobs (a10g-large, 22 hours 53 minutes).',
      'Measured on the official CoNLL-2014 test set with the official M² scorer, four decode rounds: the candidate (torch decode of the private checkpoint) scores F0.5 0.5791 (precision 0.6302, recall 0.4374) at a 0.5 confidence floor, against 0.5585 for the published v0.3.0-deberta at the same floor (its gate at 0.0 is 0.5458). The gap to the 2019 GECToR baselines of the same architecture narrows from about twelve to about eight points.',
      'The candidate inherits the Lang-8 research-only terms: at this point the corpus and the checkpoint stayed private in the source registry and the evaluation decoded the private checkpoint directly. The owner has since decided to publish the rung (see the 2026-12-17 entry).',
      'Every step is recorded: the corpus build (HF job 6b1f6f8e…), the training run (en-train-20261215-01), and the evaluation decode and score record in the kotoshu-code dataset.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
    ],
  },

  {
    slug: 'chinese-remeasured-evaluation-pipeline-fixed',
    date: '2026-12-15',
    kind: 'event',
    title: 'Chinese evaluation pipeline fixed; the shipped v0.2.0 weights re-measured at zero',
    summary:
      'A broken evaluation path fed raw Chinese text to a whitespace-splitting tagger; after the fix the model repo\'s v0.2.0 weights make no edits, and the v11 candidate is now shipped.',
    senses: [
      'The evaluation pipeline decoded every Chinese sentence as a single token: the decoder splits input on whitespace and raw Chinese text carries no spaces, so the tagger could not edit anything. This path produced both earlier posted notices on the Chinese·Korean card — the 0.996 / 1.000 table of 2026-10-21 (scorer artifact) and the 0.003 / 0.022 non-functional notice of 2026-10-29, whose near-zero recall is what a decode with no edits produces.',
      'The pipeline is fixed: Chinese slices are word-segmented one-to-one with the corpus build\'s own dictionary before decoding (the dictionary is jieba\'s word-frequency list with the part-of-speech column dropped, verified bit-exact and pinned in the source registry), and the segmenter keeps a strict one-line-per-sentence mapping so decode and gold stay aligned.',
      'Re-measured on the fixed pipeline (2026-12-15 and 2026-12-16), the v0.2.0 weights that the model repo carried make no edits: F0.5 0.0 on the zh-Hans, zh-Hant, CSCD and Korean held-out slices and 0.005 on the NLPCC-style slice. The 2026-10-29 notice was right about those weights; the 2026-10-22 0.996 / 1.000 table was a scorer artifact.',
      'A correction: the model repo had kept its 2026-10-22 weights although the site and the campaign record treated a newer v11 candidate as shipped. An earlier re-measurement reported here (0.776 / 0.869) described the intermediate cjk package in the artifacts dataset, not the shipped weights. The v11 weights are now shipped in the repo and the record is corrected (see the 2026-12-16 entry).',
      'The same evaluation-path bug did not touch the other published benchmarks: Korean text is natively space-delimited, and the English number is scored on whitespace-tokenized CoNLL-2014 through the official M2 scorer.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
      { label: 'The corrected model card', href: 'https://huggingface.co/kotoshu/grammar-cjk' },
    ],
  },

  {
    slug: 'kor-native-learner-korean-benchmarks',
    date: '2026-12-19',
    kind: 'event',
    title: 'Kor-Native and Kor-Learner measured: cjk v11 scores F0.5 0.254 and 0.146 on the Korean benchmarks',
    summary:
      'The last two Korean GEC benchmarks were measured — Kor-Native and Kor-Learner — completing the Korean public benchmark board for the union model and the dedicated Korean model.',
    senses: [
      'Kor-Native (2,634 test sentences) and Kor-Learner (4,265) are the other two datasets of Yoon et al. (ACL 2023), held in the private kotoshu/kor-native-learner repository under the authors\' non-commercial terms (access granted by the author 2026-10-28).',
      'Measured with the official m2scorer (--max_unchanged_words 2), 4 decode rounds at MIN_CONFIDENCE 0.5 from the shipped artifacts: Kor-Native — cjk v11 F0.5 0.2536 (P .3741, R .1108), grammar-ko 0.0031 (P .0319, R .0007); Kor-Learner — cjk v11 0.1463 (P .2564, R .0538), grammar-ko 0.0270 (P .1662, R .0062).',
      'Korean public benchmark board: Kor-Lang8 (cjk 0.352, ko 0.021), KoLLA (0.073, 0.020), K-NCT (0.142, 0.037), Kor-Native (0.254, 0.003), Kor-Learner (0.146, 0.027). The union model carries the real-error scores; the dedicated Korean model was tuned on its own corruption pack.',
      'Recorded in the source registry (asset kor-native-learner).',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
    ],
  },

  {
    slug: 'knct-korean-benchmark',
    date: '2026-12-19',
    kind: 'event',
    title: 'K-NCT measured: the Chinese·Japanese·Korean model scores F0.5 0.1418 on the Korean GEC test set',
    summary:
      'The published cjk v11 and grammar-ko artifacts were measured on K-NCT — a public 3,000-sentence Korean grammatical-error correction test set — the third public Korean benchmark number.',
    senses: [
      'K-NCT (Korean Neural Grammatical Correction Test set, Koo et al., IEEE Access 2023; seonminkoo/K-NCT) holds 3,000 sentences with typed errors across spacing, punctuation, numerical and spelling/grammar classes; the <eN> markup strips to a plain source, 2,672 gold edits against the clean reference.',
      'Measured: the published Chinese·Japanese·Korean model (v11) decodes the 3,000 sources in 4 rounds at MIN_CONFIDENCE 0.5 and scores F0.5 0.1418 (precision 0.1743, recall 0.0812); the dedicated Korean model (grammar-ko) scores 0.0372 (precision 0.1445, recall 0.0094) with the project\'s gold_score char-level span scorer.',
      'Context: Kor-Lang8 (cjk 0.352, ko 0.021) and KoLLA (cjk 0.073, ko 0.020) are the other two public Korean measurements. The corruption held-out scores (0.661 / 0.788 union, 0.5558 ko) remain the only large numbers for Korean.',
      'Recorded in the source registry (asset k-nct).',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
    ],
  },

  {
    slug: 'kolla-korean-benchmark',
    date: '2026-12-19',
    kind: 'event',
    title: 'KoLLA measured: the Chinese·Japanese·Korean model scores F0.5 0.0727 on the Korean multi-reference benchmark',
    summary:
      'The published cjk v11 and grammar-ko artifacts were measured on KoLLA — the Korean learner corpus with multi-reference GEC annotations — another public real-learner number for Korean.',
    senses: [
      'KoLLA (Zenodo record 16908784, GPL-3.0-or-later; KAIST MLP Lab) carries multi-reference grammatical-error annotations in M2 format: 1,418 sentences from 100 learner essays, two annotators per sentence.',
      'Measured: the published Chinese·Japanese·Korean model (v11) decodes the 1,418 sources in 4 rounds at MIN_CONFIDENCE 0.5 and scores F0.5 0.0727 (precision 0.0870, recall 0.0439); the dedicated Korean model (grammar-ko) scores 0.0196 (precision 0.1579, recall 0.0043) — official m2scorer, --max_unchanged_words 2, choosing the best annotator per sentence.',
      'Context: Kor-Lang8 measures cjk v11 at 0.352 and grammar-ko at 0.021; KoLLA\'s two-annotator multi-ref gold is a harder target. The corruption held-out scores (0.661 / 0.788 union, 0.5558 ko) do not transfer to real learner errors.',
      'Recorded in the source registry (asset kolla; grammar-ko notes). Kor-Native and Kor-Learner remain unmeasured: they are distributed only through the authors\' request form.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
    ],
  },

  {
    slug: 'nacgec-chinese-real-error-benchmark',
    date: '2026-12-19',
    kind: 'event',
    title: 'NaCGEC measured: the Chinese·Japanese·Korean model scores F0.5 0.0097 on the public Chinese GEC test set',
    summary:
      'The published cjk v11 artifact was measured on NaCGEC — the NLPCC 2023 Shared Task 1 native-speaker Chinese GEC test set — the project\'s first public Chinese real-error benchmark number.',
    senses: [
      'NaCGEC is the NLPCC 2023 Shared Task 1 Chinese GEC test set (native-speaker texts): 5,869 test sentences and 7,484 gold edits, the test gold released 2023-08-22 in the task repository (masr2000/NaCGEC).',
      'Measured: the published Chinese·Japanese·Korean model (v11) decodes the 5,869 sources in 4 rounds at MIN_CONFIDENCE 0.5 after the corpus builder\'s zh segmentation, and scores F0.5 0.0097 (precision 0.021, recall 0.0031) with the project\'s gold_score char-level span scorer.',
      'Context: the line\'s own real-error slices measure 0.111 (NLPCC-style) and 0.349 (CSCD-style), and the shared-task leaderboard tops out at 49.42 F0.5 (word-level MaxMatch). The corruption held-out scores (0.661 / 0.788) do not transfer to native-speaker real errors.',
      'Recorded in the source registry (asset nacgec; grammar-cjk notes). A candidate trained on real-error data — the cleared CSCD-NS / LCSTS-IME-2M corpus is in the registry — is the next step.',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
    ],
  },

  {
    slug: 'ua-gec-ukrainian-benchmark',
    date: '2026-12-19',
    kind: 'event',
    title: 'UA-GEC measured: grammar-uk scores F0.5 0.0130 on the Ukrainian GEC benchmark',
    summary:
      'The published Ukrainian model was measured on UA-GEC (CC-BY-4.0) with the official m2scorer — a public real-learner benchmark measurement for Ukrainian.',
    senses: [
      'UA-GEC (Syvokon et al., UNLP 2023; Grammarly; CC-BY-4.0) is an open Ukrainian GEC corpus. Its gec-only test split holds 166 documents and 2,696 sentences — the m2 file adds the 166 document-heading sentences.',
      'Measured: the shipped deberta-uk artifact decodes the test sources in 4 rounds at MIN_CONFIDENCE 0.5 and scores F0.5 0.0130 (precision 0.0741, recall 0.0030) with the official m2scorer (--max_unchanged_words 2).',
      'The corruption held-out gate (0.7401 on 1,366 single-error sentences) does not transfer to real learner errors — the same gap that the Korean and Chinese public-benchmark measurements show.',
      'Recorded in the source registry (asset ua-gec; grammar-uk notes).',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
    ],
  },

  {
    slug: 'kor-lang8-first-korean-public-benchmark',
    date: '2026-12-17',
    kind: 'event',
    title: 'Kor-Lang8 measured: the Chinese·Japanese·Korean model scores F0.5 0.352 on the public Korean benchmark',
    summary:
      'The project built Kor-Lang8 from the homed Lang-8 corpus with the official recipe and measured the line on it — the first public real-learner benchmark number for Korean.',
    senses: [
      'Kor-Lang8 was built 2026-12-17 from the homed Lang-8 raw corpus with the official Standard_Korean_GEC recipe (Lang8-NAIST-extractor -l2 Korean, then the official filter): 13,079 pairs, with every filter stage reproducing the upstream README counts (406,271 → 323,531 → 203,604 → 122,641 → 13,080 → Done).',
      'Measured on the full set: the published Chinese·Japanese·Korean model (v11) decodes the 13,079 sources in 4 rounds at MIN_CONFIDENCE 0.5 and scores F0.5 0.352 (precision 0.68, recall 0.12) over 60,270 gold edits with factory/gold_score.py. The dedicated Korean model (grammar-ko) scores 0.021 on the same set — the union model is much stronger on real Korean learner errors.',
      'This is the first public real-learner benchmark number for Korean (the earlier Korean figures were the project\'s own slices), and it is far below the line\'s corruption held-out scores (0.661 / 0.788) — real learner errors remain the gap. Kor-Native and Kor-Learner are not measured.',
      'Homed in the private kotoshu/kor-lang8 (research-only) and recorded in the source registry (asset kor-lang8).',
    ],
    links: [
      { label: 'Grammar models', href: '/grammars' },
    ],
  },

  {
    slug: 'site-launch',
    date: '2026-09-01',
    kind: 'event',
    title: 'kotoshu.org goes live',
    summary: 'The ecosystem site opens as a catalog of the project, its languages, and its documentation.',
    senses: [
      'The site carries one page per audience, one page per language, seven documentation pages, and a playground that runs the real engine against any kotoshu-server.',
      'The design treats the site itself as a dictionary, with headwords, part-of-speech lines, and numbered senses throughout.',
    ],
    links: [
      { label: 'Language support', href: '/languages' },
      { label: 'Documentation', href: '/docs' },
    ],
  },
]

export function newsNeighbors(slug: string): { prev?: NewsEntry; next?: NewsEntry } {
  const idx = NEWS.findIndex((e) => e.slug === slug)
  if (idx === -1) return {}
  // "Next" is the newer entry (index order is newest first).
  return {
    prev: idx < NEWS.length - 1 ? NEWS[idx + 1] : undefined,
    next: idx > 0 ? NEWS[idx - 1] : undefined,
  }
}
