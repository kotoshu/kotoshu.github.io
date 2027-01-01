/**
 * The neural grammar models — measured, not marketed.
 *
 * Every number here was produced by the frozen measurement pipeline:
 * decodes run on the shipped artifact, scored against held-out gold by
 * the span scorer with its artifact guards (inflation rejection,
 * character-level CJK comparison, span-size matching). CoNLL-14 uses
 * the official M2 scorer. When a number can't survive that pipeline,
 * it doesn't appear on this page.
 */

export interface GrammarModel {
  /** HF repo under github.com/kotoshu. */
  repo: string
  lang: string
  native: string
  /** ISO publish date of the current weights. */
  date: string
  /** Measured size of the shipped ONNX file, stated as shipped. */
  size: string
  status: 'published' | 'evaluation'
  /** Present when the weights are not publicly distributed. */
  availability?: string
  benchmark?: {
    /** Human-readable benchmark name. */
    name: string
    /** Our headline metric on that benchmark. */
    metric: string
    score: string
    /** Comparison line, only where independently verifiable. */
    comparison?: string
    /** Scoring protocol — stated on the page, always. */
    protocol: string
  }
  note?: string
  /** Suite capability flags for this language. */
  capabilities?: {
    gec: boolean
    spell: boolean
    rules: boolean
  }
  /** Replaces the plain "yes" in the capability table when the shipped
   *  weights do not currently deliver the capability. */
  gec_note?: string
  /** Measured decode performance for this exact artifact, with the
   *  measurement platform named honestly (arm64 workstation or x86-64
   *  runner — the classes are not comparable and are never mixed). */
  perf?: {
    ms_per_sentence: number
    rounds: number
    peak_rss_mb: number
    platform: string
    /** Optional measured decode option for the same artifact. */
    note?: string
  }
}

export const GRAMMAR_MODELS: GrammarModel[] = [
  {
    repo: 'grammar-en',
    lang: 'English',
    native: 'English',
    date: '2026-12-31',
    capabilities: { gec: true, spell: true, rules: true },
    perf: {
      ms_per_sentence: 172.2,
      rounds: 4,
      peak_rss_mb: 3256.3,
      platform: "x86-64 runner",
      note: "Length-sorted batch decoding (GectorDecoder#correct_batch, batch 8, 16 threads) over the same 1,312 CoNLL-14 sentences is token-identical and takes 122.7 ms/sentence (127.4 ms including model load; p50 105.1 ms, p95 216.2 ms decode wall time), peak RSS 3,263 MB; single-sentence decode with 16 threads is 153.6 ms/sentence (measured 2027-01-02 on an x86-64 runner).",
    },
    size: '845 MB',
    status: 'published',
    benchmark: {
      name: 'CoNLL-14 (official M² scorer)',
      metric: 'F0.5',
      score: '0.6082',
      comparison:
        '3.6× LanguageTool (0.168) on the same full set; +2.47 pt over v0.5.0-deberta-real-mix (0.5835 gate) and +3.54 pt over its calibrated serving surface (0.5884). Leaderboard context: GECToR, the same sequence-tagging architecture, reports 65.3–66.5 on this benchmark (2019) and the state of the art is 72.8 (BEA 2024) — see "Where the models stand" below.',
      protocol:
        'Official M² scorer, full test set (1,312), decodes from this exact shipped artifact through the SpmBpe serving path, 4 rounds at MIN_CONFIDENCE 0.0 with the sentence-level accept head disabled (tagger alone: P 0.6630, R 0.4570; the accept head is applied only when explicitly enabled, which the gate protocol does not do). Calibrated serving surface on the same artifact: 0.6172 at MIN_CONFIDENCE 0.8 without the head (P 0.7069, R 0.4093) and 0.6238 with the shipped sentence-level accept head at threshold 0.5 (P 0.7382, R 0.3852; 95% CI [0.6040, 0.6431]; paired bootstrap against the head-off serving row +0.0067, 95% CI [0.0002, 0.0130], p = 0.0432). The 10-point floor sweep runs 0.6082 → 0.6091 → 0.6091 → 0.6095 → 0.6105 → 0.6126 → 0.6147 → 0.6167 → 0.6172 → 0.6144 at 0.0–0.9, all head-off. The previous v0.5.0-deberta-real-mix weights (serving 0.5884 at 0.3; 0.6029 with the sentence-level accept head) remain in the repo history.',
    },
    note: 'The merged large rung (v0.6.0-deberta-large-merged): deberta-v3-large, 1 round on the 2,795,005-row merged corpus — the real-mix (cLang-8 2,354,934 + the 400,000-row MEGA slice) plus the W&I+LOCNESS learner rows (34,067) and the real-error strict mined rows (6,004). +2.47 pt over v0.5.0-deberta-real-mix (0.5835 gate) and the calibrated best rises 0.5884 → 0.6172 (MIN_CONFIDENCE 0.8), then 0.6238 with the shipped sentence-level accept head (threshold 0.5 in serving.json, accept_head.json; +0.66 pt over head-off serving, paired 95% CI +0.02 to +1.30 pt); +0.46 pt calibrated over the best single candidate, deberta-en-large (0.6126). The v0.5.0-deberta-real-mix weights (deberta-v3-base) remain in the repo history. 845 MB fp16, 110,783 pieces — the large-encoder English exception class. The corpus inherits the Lang-8 research-only terms and the model is published as a research model under CC-BY-NC-SA-4.0.',
  },
  {
    repo: 'grammar-fr',
    lang: 'French',
    native: 'Français',
    capabilities: { gec: true, spell: false, rules: true },
    perf: { ms_per_sentence: 119.4, rounds: 4, peak_rss_mb: 1169.3, platform: "x86-64 runner" },
    date: '2026-11-21',
    size: '284 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.9803',
      protocol:
        'Strict span scorer with artifact guards; 1,239-sentence held-out probe decoded from this exact artifact via the SpmBpe serving path, 1 round (P 0.997, R 0.918). Ruby product surface on the same artifact: 0.9485 at MIN_CONFIDENCE 0.999 (P 0.9777, R 0.8475; shipped in serving.json), up from 0.9268 at the default 0.5 (+2.17 pt); at 0.0 it is 0.9302.',
    },
    note: 'deberta-v3-base rung: slow-spm tokenizer + per-word alignment, max_len 128, 3-round schedule. +0.17 F0.5 over the previous mdeberta weights (0.811) at half the shipped size; fp16 weight storage with Cast-to-fp32 nodes (quantize_dynamic collapses deberta activations). v1 remains in the repo history.',
  },
  {
    repo: 'grammar-es',
    lang: 'Spanish',
    native: 'Español',
    capabilities: { gec: true, spell: false, rules: true },
    perf: { ms_per_sentence: 145.7, rounds: 4, peak_rss_mb: 1145.8, platform: "x86-64 runner" },
    date: '2026-11-21',
    size: '279 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.9688',
      protocol:
        'Strict span scorer; freshly corrupted 908-sentence held-out slice (seed-pinned), decoded from this exact artifact via the SpmBpe serving path, 1 round (P 0.9868, R 0.9031). Re-measured 2026-12-30 — the earlier 0.668 / 0.6999 figures did not reproduce on the shipped artifact (the old 473 MB artifact scores 0.5439). Ruby product surface on the same artifact: 0.9178 at MIN_CONFIDENCE 1.0 (P 0.9641, R 0.7698; shipped in serving.json), up from 0.8531 at the default 0.5 (+6.47 pt); at 0.0 it is 0.8554.',
    },
    note: 'deberta-v3-base rung: slow-spm tokenizer + per-word alignment, max_len 128, 3-round schedule. The previous es artifact (473 MB) scores 0.5439 through the same lane (the earlier 0.620 figure did not reproduce); fp16 weight storage with Cast-to-fp32 nodes. v1 remains in the repo history.',
  },
  {
    repo: 'grammar-de',
    lang: 'German',
    native: 'Deutsch',
    capabilities: { gec: true, spell: false, rules: true },
    date: '2026-11-27',
    size: '282 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.8018',
      protocol:
        'Strict span scorer; the same fixed 1,500 held-out single-error sentences (German-Q layout adjacency, umlaut diacritics), decoded from this exact artifact through the SpmBpe serving path, 1 round (P 0.9686, R 0.4748). Calibrated serving surface on the same artifact: 0.8018 at MIN_CONFIDENCE 0.0 (shipped in serving.json), up from 0.7633 at the default 0.5 (+3.85 pt).',
    },
    perf: { ms_per_sentence: 69.5, rounds: 4, peak_rss_mb: 1145.1, platform: "x86-64 runner" },
    note: "deberta-v3-base rung: German's first corruption-gold benchmark. The previous mdeberta weights (2026-10-12) were measured with an LLM-judge gate — a different instrument — so no comparison is stated. Same balanced corruption-pack recipe (German-Q adjacency extracted from the checker's own keyboard grid, umlaut diacritic class; seed 20261123), 3-round schedule, fp16 weight storage. F0.5 declines monotonically with MIN_CONFIDENCE; serving.json ships 0.0.",
  },
  {
    repo: 'grammar-ru',
    lang: 'Russian',
    native: 'Русский',
    capabilities: { gec: true, spell: false, rules: true },
    perf: { ms_per_sentence: 89.1, rounds: 4, peak_rss_mb: 998.4, platform: "x86-64 runner" },
    date: '2026-11-21',
    size: '223 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.8333',
      protocol:
        'Strict span scorer; 812 held-out single-error sentences, decoded from this exact artifact through the SpmBpe path, 1 round (P 0.99, R 0.51). Ruby product surface on the same artifact: 0.7413 at MIN_CONFIDENCE 0.9 (P 0.8724, R 0.4631; shipped in serving.json), up from 0.7335 at the default 0.5 (+0.78 pt); at 0.0 it is 0.7382.',
    },
    note: 'deberta-v3-base rung on the same 182,175-row mix (112,567 verified corruption pack + 69,608 GLM-5.3-Flash-verified corrections from the completed v10 teacher pass): slow-spm tokenizer + per-word alignment, max_len 128, 3-round schedule. +0.40 F0.5 over the v11.1 mdeberta weights (0.4315 on the identical gate); fp16 weight storage with Cast-to-fp32 nodes. v11.1 remains in the repo history. Real-learner evaluation pending a licensed corpus.',
  },
  {
    repo: 'grammar-cjk',
    lang: 'Chinese · Japanese · Korean',
    native: '中文 · 日本語 · 한국어',
    capabilities: { gec: true, spell: false, rules: false },
    date: '2026-11-17',
    size: '487 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out + real-error benchmarks (re-verified 2026-12-16)',
      metric: 'F0.5 (zh-Hans / zh-Hant)',
      score: '0.661 / 0.788',
      comparison:
        'Real-error: NaCGEC 0.0097 (P .021, R .0031; gold_score, 4 rounds, mc0.5); project slices NLPCC-zh 0.111, CSCD-zh 0.349; Korean held-out 0.129 (Kor-Lang8 0.352, KoLLA 0.073, K-NCT 0.142, Kor-Native 0.254, Kor-Learner 0.146); Japanese held-out (JWTD) 0.319.',
      protocol:
        'Decoded from this exact artifact, 4 rounds; the recorded 0.661 / 0.788 are the MIN_CONFIDENCE 0.0 operating point (precision 0.66 / 0.77). Calibrated serving surface on the same artifact: 0.8070 (zh-Hans) / 0.9048 (zh-Hant), weighted 0.8558, at MIN_CONFIDENCE 0.95 shipped in serving.json (sweep from 0.7585 at the default 0.5, +9.73 pt). Chinese slices word-segmented with the corpus build\'s own dictionary, Japanese via suika, Korean whitespace; scorer factory/gold_score.py (corruption-gold span F0.5); 254 + 253 held-out single-error sentences.',
    },
    perf: { ms_per_sentence: 251.5, rounds: 4, peak_rss_mb: 1247.7, platform: "x86-64 runner" },
    note: 'One shared mdeberta model over Simplified Chinese, Traditional Chinese, Korean and Japanese (int8 ONNX, 93,560-piece union sentencepiece vocab). v11 supersedes the v0.2.0 weights previously in the repo, which through the fixed evaluation pipeline make no edits on the zh held-out slices (F0.5 0.0); the 2026-10-22 0.996 / 1.000 table was a scorer artifact, and the 2026-10-29 notice was right about those weights.',
  },
  {
    repo: 'grammar-ko',
    lang: 'Korean',
    native: '한국어',
    capabilities: { gec: true, spell: false, rules: true },
    date: '2026-11-25',
    size: '264 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out single-error benchmark',
      metric: 'F0.5',
      score: '0.5558',
      comparison:
        '4.3× the grammar-cjk Korean weights (0.129) on the same 1,582-sentence slice. Public real-learner benchmarks: Kor-Lang8 0.021, KoLLA 0.020 (m2scorer, 4 rounds, mc0.5), K-NCT 0.037 (gold_score), Kor-Native 0.003, Kor-Learner 0.027 (m2scorer).',
      protocol:
        'Strict span scorer; the same fixed 1,582 held-out sentences (643 gold edits), decoded from this exact artifact through the SpmBpe serving path, 1 round (P 0.6378, R 0.367). Calibrated serving surface on the same artifact: 0.6545 at MIN_CONFIDENCE 1.0 (P 0.8138, R 0.367; shipped in serving.json), up from 0.5632 at the default 0.5 (+9.13 pt).',
    },
    perf: { ms_per_sentence: 86.3, rounds: 4, peak_rss_mb: 1196.2, platform: "x86-64 runner" },
    note: 'deberta-v3-base rung: +0.16 F0.5 (+41%) over the v1 mdeberta weights (0.394, remain in repo history) at a similar size — recall 2.3× (0.16 → 0.367) at equal precision. Same balanced corruption-pack lineage (359,212 pairs; particle swaps, attested conjugation swaps, homophone confusables; seed 20261123), 3-round schedule, fp16 weight storage.',
  },
  {
    repo: 'grammar-ur',
    lang: 'Urdu',
    native: 'اردو',
    date: '2026-11-20',
    size: '184 MB',
    status: 'published',
    availability:
      'The weights and their model card are not publicly distributed; they live behind the Ribose–CLE license boundary as of 2026-12-11.',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.9137',
      protocol:
        'Strict span scorer; 1,500 held-out single-error sentences, precision 0.96, recall 0.76. Decoded from this exact artifact through the SpmBpe serving path, 1 round; the deberta encoder replaces the mdeberta v2 (0.640, 420 MB) at a third of the size. Ruby product surface on the same artifact: 0.8433 at MIN_CONFIDENCE 0.6 (P 0.9481, R 0.5847; shipped in serving.json), up from 0.8336 at the default 0.5 (+0.97 pt); 0.8377 at 0.7.',
    },
    capabilities: { gec: true, spell: false, rules: true },
    perf: { ms_per_sentence: 56.9, rounds: 1, peak_rss_mb: 881.3, platform: "x86-64 runner" },
    note: "Urdu v3 (deberta-v3-base, fp16 pruned). Trained on a synthetic corruption pack derived from the CLE Urdu Digest Corpus 1M and CLE Urdu WordNet (Ribose⇄CLE license); released after a MEASURED Clause 16(e) run — zero verbatim corpus reproductions at the 25-word threshold over 200 held-in documents, membership AUC 0.529 / attack success 0.0%, no completion surface, zero tokenizer leakage. v2 (mdeberta) remains in repo history. The Urdu spelling dictionary (kotoshu/dictionaries ur/) is built from Wiktionary and contains no CLE data; the licensed corpus is credited on the About page. The weights moved behind the license boundary on 2026-12-11.",
  },
  {
    repo: 'grammar-pt',
    lang: 'Portuguese',
    native: 'Português',
    capabilities: { gec: true, spell: false, rules: true },
    date: '2026-11-23',
    size: '197 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.7902',
      protocol:
        'Strict span scorer; the same fixed 1,467 held-out single-error sentences across six balanced classes, decoded from this exact artifact through the SpmBpe serving path, 1 round (P 0.9819, R 0.4438). Calibrated serving surface on the same artifact: 0.7902 at MIN_CONFIDENCE 0.0 (shipped in serving.json), up from 0.6218 at the default 0.5 (+16.84 pt).',
    },
    perf: { ms_per_sentence: 76.0, rounds: 4, peak_rss_mb: 917.2, platform: "x86-64 runner" },
    note: 'deberta-v3-base rung: +0.22 F0.5 (+38%) over the wave-1 mdeberta weights (0.571, remain in repo history) at under half the shipped size. Same balanced corruption-pack recipe (seed 20261123), 3-round schedule, fp16 weight storage.',
  },
  {
    repo: 'grammar-nl',
    lang: 'Dutch',
    native: 'Nederlands',
    capabilities: { gec: true, spell: false, rules: true },
    date: '2026-11-23',
    size: '200 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.739',
      protocol:
        'Strict span scorer; the same fixed 1,458 held-out single-error sentences, decoded from this exact artifact through the SpmBpe serving path, 1 round (P 0.903, R 0.428). Calibrated serving surface on the same artifact: 0.7390 at MIN_CONFIDENCE 0.0 (shipped in serving.json), up from 0.5756 at the default 0.5 (+16.34 pt).',
    },
    perf: { ms_per_sentence: 77.6, rounds: 4, peak_rss_mb: 924.3, platform: "x86-64 runner" },
    note: 'deberta-v3-base rung: +0.17 F0.5 (+31%) over the wave-2 mdeberta weights (0.565, remain in repo history) at under half the shipped size. Same balanced corruption-pack recipe (no diacritic class — Dutch orthography; seed 20261123), 3-round schedule, fp16 weight storage.',
  },
  {
    repo: 'grammar-pl',
    lang: 'Polish',
    native: 'Polski',
    capabilities: { gec: true, spell: false, rules: true },
    date: '2026-11-23',
    size: '194 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.7698',
      protocol:
        'Strict span scorer; the same fixed 1,490 held-out single-error sentences across six balanced classes (including the full Polish diacritic set ą ć ę ł ń ó ś ź ż), decoded from this exact artifact through the SpmBpe serving path, 1 round (P 0.9794, R 0.4148). Calibrated serving surface on the same artifact: 0.7698 at MIN_CONFIDENCE 0.0 (shipped in serving.json), up from 0.6336 at the default 0.5 (+13.62 pt).',
    },
    perf: { ms_per_sentence: 87.7, rounds: 4, peak_rss_mb: 907.7, platform: "x86-64 runner" },
    note: 'deberta-v3-base rung: +0.35 F0.5 (+84%) over the wave-2 mdeberta weights (0.418, remain in repo history) at under half the shipped size. Same balanced corruption-pack recipe (seed 20261123), 3-round schedule, fp16 weight storage with Cast-to-fp32 nodes.',
  },
  {
    repo: 'grammar-it',
    lang: 'Italian',
    native: 'Italiano',
    capabilities: { gec: true, spell: false, rules: true },
    date: '2026-11-25',
    size: '284 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.8035',
      protocol:
        'Strict span scorer; the same fixed 1,468 held-out single-error sentences across six balanced classes (Italian accents à è é ì ò ù), decoded from this exact artifact through the SpmBpe serving path, 1 round (P 0.9633, R 0.483). Calibrated serving surface on the same artifact: 0.8035 at MIN_CONFIDENCE 0.0 (shipped in serving.json), up from 0.7780 at the default 0.5 (+2.55 pt).',
    },
    perf: { ms_per_sentence: 87.7, rounds: 4, peak_rss_mb: 1151.4, platform: "x86-64 runner" },
    note: 'deberta-v3-base rung: +0.43 F0.5 (+115%) over the wave-1 mdeberta weights (0.374, remain in repo history) at half the shipped size — recall 4.4× (0.11 → 0.483) at equal precision, the largest delta of the rung. Same balanced corruption-pack recipe (seed 20261123), 3-round schedule, fp16 weight storage.',
  },
  {
    repo: 'grammar-uk',
    lang: 'Ukrainian',
    native: 'Українська',
    capabilities: { gec: true, spell: false, rules: true },
    date: '2026-11-23',
    size: '184 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.7401',
      comparison:
        'Public real-learner benchmark: UA-GEC (gec-only test, 2,696 sentences) F0.5 0.0130 (P .0741, R .0030; official m2scorer, 4 rounds, MIN_CONFIDENCE 0.5).',
      protocol:
        'Strict span scorer; the same fixed 1,366 held-out single-error sentences (Cyrillic keyboard adjacency, і/ї/ґ swaps), decoded from this exact artifact through the SpmBpe serving path, 1 round (P 0.9551, R 0.3895). Calibrated serving surface on the same artifact: 0.7401 at MIN_CONFIDENCE 0.0 (shipped in serving.json), up from 0.6343 at the default 0.5 (+10.58 pt).',
    },
    perf: { ms_per_sentence: 79.8, rounds: 4, peak_rss_mb: 864.4, platform: "x86-64 runner" },
    note: 'deberta-v3-base rung: +0.064 F0.5 (+9.5%) over the wave-2 mdeberta weights (0.676 — the highest bar on the shelf — remain in repo history) at under half the shipped size. Same balanced corruption-pack recipe (seed 20261123), 3-round schedule, fp16 weight storage.',
  },
  {
    repo: 'grammar-tr',
    lang: 'Turkish',
    native: 'Türkçe',
    capabilities: { gec: true, spell: false, rules: true },
    date: '2026-11-23',
    size: '194 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.7526',
      protocol:
        'Strict span scorer; the same fixed 1,485 held-out single-error sentences (Turkish-Q layout adjacency, ç ğ ı ö ş ü diacritics), decoded from this exact artifact through the SpmBpe serving path, 1 round (P 0.9614, R 0.4027). Calibrated serving surface on the same artifact: 0.7526 at MIN_CONFIDENCE 0.0 (shipped in serving.json), up from 0.6256 at the default 0.5 (+12.70 pt).',
    },
    perf: { ms_per_sentence: 79.4, rounds: 4, peak_rss_mb: 906.0, platform: "x86-64 runner" },
    note: 'deberta-v3-base rung: +0.156 F0.5 (+26%) over the wave-2 mdeberta weights (0.597, remain in repo history) at under half the shipped size. Same balanced corruption-pack recipe (seed 20261123), 3-round schedule, fp16 weight storage.',
  },
  {
    repo: 'grammar-sr',
    lang: 'Serbian',
    native: 'Српски',
    capabilities: { gec: true, spell: false, rules: false },
    date: '2026-11-23',
    size: '184 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.739',
      protocol:
        'Strict span scorer; the same fixed 1,361 held-out single-error sentences (Serbian Cyrillic layout adjacency — ђ љ њ ћ џ), decoded from this exact artifact through the SpmBpe serving path, 1 round (P 0.963, R 0.3828). Calibrated serving surface on the same artifact: 0.7390 at MIN_CONFIDENCE 0.0 (shipped in serving.json), up from 0.6193 at the default 0.5 (+11.97 pt).',
    },
    perf: { ms_per_sentence: 87.8, rounds: 4, peak_rss_mb: 864.7, platform: "x86-64 runner" },
    note: 'deberta-v3-base rung: +0.23 F0.5 (+45%) over the wave-2 mdeberta weights (0.509, remain in repo history) at under half the shipped size. Same balanced corruption-pack recipe (seed 20261123), 3-round schedule, fp16 weight storage.',
  },
  {
    repo: 'grammar-el',
    lang: 'Greek',
    native: 'Ελληνικά',
    capabilities: { gec: true, spell: false, rules: true },
    date: '2026-11-23',
    size: '183 MB',
    status: 'published',
    benchmark: {
      name: 'Held-out corruption benchmark',
      metric: 'F0.5',
      score: '0.6471',
      protocol:
        'Strict span scorer; the same fixed 1,486 held-out single-error sentences (Greek layout adjacency, ά έ ή ί ό ύ ώ accents), decoded from this exact artifact through the SpmBpe serving path, 1 round (P 0.9349, R 0.29). Calibrated serving surface on the same artifact: 0.6471 at MIN_CONFIDENCE 0.0 (shipped in serving.json), up from 0.5477 at the default 0.5 (+9.94 pt).',
    },
    perf: { ms_per_sentence: 103.7, rounds: 4, peak_rss_mb: 869.2, platform: "x86-64 runner" },
    note: 'deberta-v3-base rung: +0.28 F0.5 (+76%) over the wave-2 mdeberta weights (0.367, remain in repo history) at under half the shipped size. Same balanced corruption-pack recipe (6 Greek classes, licensed hunspell vocabulary, seed 20261123), 3-round schedule, fp16 weight storage with Cast-to-fp32 nodes.',
  },
]

export const GRAMMAR_PLATFORMS = {
  line: 'Verified on Apple Silicon (arm64) and x86-64 Linux',
  detail:
    'Single-file ONNX per model, loaded through the gem with no Python runtime. Every shipped file passes a cross-architecture confidence check before publish.',
} as const

export const GRAMMAR_PROTOCOL = {
  title: 'Every score is measured by the same frozen pipeline',
  body: 'Every score on this page comes from the same frozen pipeline: decodes run against the exact published artifact, and the scorer rejects the failure modes that inflate grammar-correction numbers, including output inflation, CJK tokenization artifacts and span-size artifacts. Where a comparison appears, the baseline was run on the same test set. A number that cannot survive this pipeline is not published.',
} as const

/**
 * Where the published models stand against the published state of the art.
 * Every external number is attributed to its source; nothing here is
 * estimated. The section exists so that the project's own benchmark is read
 * next to the field's public benchmarks rather than in isolation.
 */
export const GRAMMAR_STATE_OF_THE_ART = {
  title: 'Where the models stand against the published state of the art',
  english: {
    ours: '0.6082',
    leaderboard: [
      { score: '72.8', what: 'a majority-voting ensemble of seven systems (Omelianchuk et al., BEA 2024) — the state of the art on this leaderboard' },
      { score: '71.12', what: 'GRECO, a system combination chosen by quality estimation (Qorib and Ng, EMNLP 2023)' },
      { score: '66.5 / 65.3', what: 'GECToR, the sequence-tagging architecture this project uses (Omelianchuk et al., 2019)' },
      { score: '54.79', what: 'a convolutional sequence-to-sequence model (Chollampatt and Ng, 2018)' },
    ],
    source: 'http://nlpprogress.com/english/grammatical_error_correction.html',
    sourceLabel: 'the NLP-progress leaderboard for CoNLL-2014',
    reading:
      'On the one public benchmark this project reports, the English model sits above the 2018 leaderboard entry and about four and a half to six F0.5 points below the 2019 GECToR baselines of the same architecture family. The leaders are ensembles and combined systems built on large pretrained models, while this project constrains every model to a single ONNX file that runs on a CPU without a Python runtime; the constraint explains neither the whole gap nor any part of it by itself, and the gap to the same-architecture baselines is the project\'s own to close.',
  },
  chinese: {
    ours: '0.111 on the NLPCC-style held-out slice (this project\'s slice and gold scorer, not the official NLPCC-2018 test)',
    leaderboard: [
      { score: '38.06', what: 'action-guided sequence generation on NLPCC-2018 (Li et al., AAAI 2022)' },
      { score: '48.74', what: 'a 4-billion-parameter Chinese corrector on NaCGEC (Tian et al., 2025)' },
    ],
    source: 'https://ojs.aaai.org/index.php/AAAI/article/view/21345',
    sourceLabel: 'the AAAI 2022 paper and arXiv:2511.17562',
  },
  unmeasured:
    'The held-out corruption benchmarks reported for the other languages are constructed by this project and are not comparable to any public leaderboard. Public real-learner benchmarks have been measured for the Chinese·Japanese·Korean line — its Japanese slice (from JWTD, Kawahara et al., 2020) scores 0.319; Korean: Kor-Lang8 (Yoon et al., ACL 2023; 13,079 pairs) 0.352 (precision 0.68, recall 0.12; dedicated Korean model 0.021), KoLLA 0.073 (0.020), K-NCT 0.142 (0.037), Kor-Native 0.254 (0.003), Kor-Learner 0.146 (0.027); and the NaCGEC test set 0.0097 — and for Ukrainian: UA-GEC 0.0130. No other model has been measured on a public real-learner benchmark of its language. Until they are, the per-language scores on this page describe performance on this project\'s own benchmarks and nothing wider.',
} as const
