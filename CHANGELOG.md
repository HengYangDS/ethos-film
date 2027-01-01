# Changelog

All notable changes to the ETHOS introduction films and their build are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/), and versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [2.2.0] - 2027-01-01

### Changed

- The films take the version 2.2.0. The film's links draw their flows with filmkit 0.60.0's
  shared flow primitive (`filmkit/drawing/flows.js`), replacing the private copy in
  `picture/film/drawing/links.js`, and `picture/film/playback.js` publishes each flow in
  `window.__filmLayout` so the motion audit reads it. The audit's flow sweep found three
  flows over the film's declared pace limit of 450 px/s on 2.1.9's picture design, and both
  spots were fixed: in scene 07 the duty-to-owner link's flow gives its pace to the columns'
  glide that crosses it at right angles (`crossYield`; worst 440 px/s, was 476), and in scene
  08 the release and publish rail flow continues the handoff's point across the stage cut
  (`railClock`; 305 px/s at the cut, was 11019). Both editions pass `check-picture` with no
  pace finding and a worst of 440 px/s. The rebuilt films differ from 2.1.9's where the flows
  were fixed (scenes 07 and 08); the captions, transcripts and covers are byte-identical to
  2.1.9's.
- The repository runs `filmkit` 0.59.0 instead of 0.58.0. 0.59.0 adds an optional
  `[sound.previous]` sound gate comparing a retaken thought with the previous edition's take,
  `filmkit edit` reporting the picture words an edit leaves behind, and a research page on the
  engine's threshold lines; this film declares none and behaves as before. Both editions were
  rebuilt under 0.59.0 and their films, captions, transcripts and covers are byte-identical to
  release 2.1.9's, so no edition is cut.
- The repository runs `filmkit` 0.58.0 instead of 0.57.0. 0.58.0 adds an optional
  `[text_review] required = true` film declaration that refuses narration without a passed text
  review; this film declares none and behaves as before. Both editions were rebuilt under 0.58.0
  and their films, captions, transcripts and covers are byte-identical to release 2.1.9's, so no
  edition is cut.

Review round 33 reviewed the rebuilt films: the Chinese review scored 100.0 with no finding, the
English review 99.8 with four notes and no material finding, and the lowest dimension score is 99.

## [2.1.9] - 2026-12-30

### Changed

- The repository runs `filmkit` 0.57.0 instead of 0.55.1, and the films take the version 2.1.9.
  0.56.0 lets a film declare how long its chapter card stands at full opacity: the
  `chapter_hold` value under `[picture]` in `content/film.toml` is 0.3 s, which keeps each
  chapter's scene opening where 2.1.8 had it (the card fully opaque 0.3 s after its ink-in, the
  scene opening 0.6 s after the chapter's picture starts) and keeps the timeline's chapter
  picture lead at 0.6 of the gap; both designed chapter pauses afford it (Chinese 2.15 s,
  English 2.6 s, against the least 0.3 + 1.35 s that `filmkit check`'s `chapter-pause` asks).
  0.56.0 starts a chapter's first scene 0.1 s after the card starts to leave (was 0.15 s), so
  the card's fade starts 0.05 s later at each of the four chapter cards. Both editions were
  rebuilt under 0.57.0: the soundtrack's decoded audio, the films' container, captions,
  transcript and cover are 2.1.8's, and every picture frame is within the recorded 45 dB floor
  of 2.1.8's except the four chapter-card dissolves (Chinese 41 frames, English 37 frames,
  lowest 42.3 and 42.0 dB). 0.57.0 lets a film declare a language the engine does not hold
  (`languages/<code>.toml`); this film declares none.
  Review round 32 reviewed the rebuilt films: the Chinese review scored 100.0 with no finding,
  the English review 99.8 with four notes and no material finding, and the lowest dimension
  score is 99.

## [2.1.8] - 2026-12-30

### Changed

- The films take the version 2.1.8. Edition 2.1.7's script, narration, picture, captions,
  transcript and cover are unchanged; the films are re-stamped so that this release's tagged
  changelog and release page state the recorded round-30 review of the 2.1.7 films (Chinese
  100.0 with no finding, English 99.8 with four notes and no material finding). The `v2.1.7`
  tag's own changelog was written before that review was re-run on the 2.1.7-stamped films and
  cites the first run (English 99.7 with five notes); the tag cannot be moved, and the corrected
  sentence is in commit 48f8408 on `dev`. Review round 31 reviewed the rebuilt films: the Chinese
  review scored 100.0 with no finding, the English review 99.8 with four notes and no material
  finding, and the lowest dimension score is 99.

## [2.1.7] - 2026-12-29

### Changed

- The films take the version 2.1.7. Every spacing floor filmkit's frame audit reads is now
  declared in `content/film.toml` `[picture.spacing]` (`row` 1.5, `stack` 0.75, `column` 1.0,
  `mark` 0.3 em), and every pair the audit gated was fixed in layout across scenes 03, 05, 06,
  07, 08 and 09. Links that connect a rounded shape or a card start and end on its outline: the
  05.3 claim-panel link leaves the panel's top edge at its corner radius and meets the local
  proof plane on its bottom edge, the 04.6 links leave their card on its right border, and the
  links that end at a name keep the mark floor's clear. The two Chinese legend notes of 09.4 are
  authored as their lines at a phrase boundary (round 29's ZH-R29-01). No narration, timing,
  caption, transcript or cover changes. Review round 30 reviewed the rebuilt films: the Chinese
  review scored 100.0 with no finding, the English review 99.8 with four notes and no material
  finding, and the lowest dimension score is 99.

## [2.1.6] - 2026-12-29

### Changed

- The repository runs `filmkit` 0.55.1 instead of 0.53.1, and the films take the version 2.1.6.
  0.55.0 moves each edition's picture words and caption size into the edition's own
  `content/<code>/picture.json`: the stage hands them to the page as `film.picture` and
  `filmkit/timeline.js` exports `film` and `word(id)` instead of `en` and `L`, so each picture
  module reads its drawn words by id, the caption size comes from `film.picture`, and the film's
  own cue phrases and per-edition layout values stand in `picture/film/edition.js`. 0.55.1 is
  the 0.55 line's patch: it hands the edition's picture values to the headless picture tools and
  binds `content/<code>/picture.json` in the caption proof and the picture gate record. Both
  editions were rebuilt under 0.55.1; their scripts, soundtrack, drawn frames, captions,
  transcript and cover stay 2.1.5's, and the release records the rewritten picture modules and
  the two picture files among its film-bound sources. Review round 29 reviewed the rebuilt
  films: the Chinese review scored 99.7 with 1 Chinese note, the English review 99.8 with 4
  English notes, and the lowest dimension score is 96; the review records
  `ethos-zh-production-review.md` and `ethos-en-production-review.md` on the page record it.

## [2.1.5] - 2026-12-28

### Changed

- The English edition's thought 08.1 takes the clearer take 305607 instead of 107632 (18.02 dB
  against 17.46 dB by the 16-grid median on the take WAV); its fit rounding fraction is 0.4757 s
  against 2.1.3's 0.3903 s, which moves the English timeline about 0.043 s later at scene 04. To
  hold the mass gate there, the English edition's delete stage of 04.3 steps 45 px toward the
  centre as the corrections are named; the Chinese edition's picture and narration are unchanged.
  No script text, pronunciation, caption, cast, manifest or cover changes, and the film takes
  the version 2.1.5.
- Lock ETHOS `0.3.0-beta.3` instead of `0.3.0-beta.2` and rebind the hook runtime to it. No
  specification requirement changes (`skip_specs`).

## [2.1.4] - 2026-12-28

### Changed

- The English edition paints the two legend notes of 09.4 in the full spoken words, the cues that time them
  unchanged: the notes now read "distinctions made only where they decide action" and "evidence and
  claims each keeping to their scope", which the voice already says, and no longer the shortened
  forms. No script text, narration, caption, timing or Chinese picture changes, and the film takes the
  version 2.1.4.
- Lock ETHOS `0.3.0-beta.2` instead of `0.3.0-beta.1` and rebind the hook runtime to it. No
  specification requirement changes (`skip_specs`).
- The repository runs `filmkit` 0.53.1 instead of 0.53.0. 0.53.1 repairs two defects: `filmkit
release --json` writes its result document again, and the headless audits rebuild a stored
  text-metrics table that another engine wrote (the table now records the writing engine's
  version), so the stale 0.52.1 table that made `compare-pictures:zh` refuse under 0.53.0 is no
  longer reused. Its declared supply moves: Vale to 3.33.1, `puppeteer-core` to 26.3.0 and
  `@puppeteer/browsers` to 3.3.3, and `[tool.uv]` holds the engine's 16 runtime packages at the
  versions 0.53.1 was released on. Both editions were rebuilt under 0.53.1 and all eight films
  are byte-identical to release 2.1.3, so no edition is cut: the published films stay 2.1.3, and
  the tag `v2.1.3` stays the way to reproduce them.
- The repository runs `filmkit` 0.53.0 instead of 0.51.0. 0.52.0 judges pictures by the digests of
  their drawn frames, without decoding them: render receipts state the digests of the rows inside
  and outside the caption band, and the encoders hold every frame to 45 dB luma PSNR. 0.53.0 reads
  each declared face's vertical metrics from its font, so the caption band covers the ink the
  captions draw, and adds the declared scene form placed by the constraint solver `@lume/kiwi`.
  Both editions were rebuilt under 0.53.0 and all eight films are byte-identical to release 2.1.3,
  so no edition is cut: the published films stay 2.1.3, and the tag `v2.1.3` stays the way to
  reproduce them. `package.json` and its lock add `@lume/kiwi` 0.4.4.
- The repository runs ETHOS 0.3.0-beta.1 instead of 0.2.0. 0.3.0-beta.1 adds the shared design
  rule on derived measures and protected outcomes to `openspec/config.yaml`. The pinned tools
  move to node 26.15.1, Python 3.14.11 and uv 0.14.0. Vale stays at 3.31.0 and `uv.lock` stays
  on filmkit 0.51.0's released packages: the engine's register check runs Vale 3.31.0, and
  `filmkit check` refuses a `uv.lock` that holds the engine's runtime at other versions. No film
  source, script, cast, manifest, picture, test, gate or declared command changes, and no release
  is cut.
- The repository runs `filmkit` 0.51.0 instead of 0.50.0. The release adds a check that holds a film's
  sound gate to recordings of faults that reviewers named; these films keep none, so
  `filmkit check` names that question as not judged. Both editions were rebuilt under 0.51.0 and all
  eight films are byte-identical to release 2.1.3, so no edition is cut: the published films stay
  2.1.3, and the tag `v2.1.3` stays the way to reproduce them.
- The repository runs ETHOS 0.2.0 instead of 0.2.0-beta.15, through 0.2.0-beta.18. 0.2.0 adds
  the CLI Surface section to the product design contract (`--help`, usage errors and
  `--version`) and admits stable version tags in ETHOS's own release pipeline. 0.2.0-beta.18 adds
  the Screen Surface standard and two reporting obligations of the repository paradigm,
  `screen-output` and `structured-logging`, that change no verdict; the paradigm report names no
  screen write in this repository, so `.ethos/profile.toml` declares no `[screen]` modules. The
  generated CI upload step now runs only when verification ran and its result file exists. No
  film source, script, cast, manifest, picture, test, gate or declared command changes, and no
  release is cut.

## [2.1.3] - 2026-12-22

### Changed

- Both editions are rebuilt with `filmkit` 0.50.0 instead of 0.49.1. filmkit 0.50.0 conforms every
  command to the Screen Surface contract: each engine tool writes one JSON document on standard
  output and its progress and diagnostics as structured log records on standard error, the `filmkit`
  command renders each verb's result as a human frame, or the document with `--json`, a refusal is
  one problem, and the exit status tells success from failure in both renderings. What each command
  computes and records is unchanged, and the release record's npm and Python versions equal
  0.49.1's. The films take the version 2.1.3 in their metadata; their words, narration, captions,
  picture, creation date and every stream stay 2.1.2's. Review round 26 reviewed the rebuilt films:
  the Chinese review scored 100.0 with 0 Chinese notes, the English review 99.7 with
  4 English notes, and the lowest dimension score is 99; the review records
  `ethos-zh-production-review.md` and `ethos-en-production-review.md` on the page record it.
- Release 2.1.3 changes only how the films are built: it publishes no film of its own and names
  2.1.2 as the release whose films it rebuilds. The 2.1.0 page keeps its record and its 1080p
  captioned films; the 2.1.3 page carries the release's record and the report of its clean-clone
  rebuild, `report.json`.

### Fixed

- The `[2.1.2]` entry below now names the page that keeps the films: the two 1080p captioned films
  stay on the 2.1.0 page; tag `v2.1.2` keeps the entry as released, and the 2.1.2 release page
  states the correction.

## [2.1.2] - 2026-12-21

### Changed

- Both editions are rebuilt with `filmkit` 0.49.1 instead of 0.47.2. The engine composes the
  picture from the modules under `picture/film/` over its own drawing library into
  `build/runtime/work/composition/film.js`, so `picture/film.js` and `picture/bundle.mjs` leave the
  repository; the film's chapters and segments are declared once in `content/film.toml`; the
  withdrawn picture keys leave. 0.49.1 is the 0.49 line's patch: the stage check resolves the
  composed script by the place rule, so `filmkit build check-picture` accepts a composed picture.
  filmkit 0.49.1 changes no delivered picture, word or narration
  take. The films take the version 2.1.2 in their metadata; their words, narration,
  captions, creation date and every stream stay 2.1.1's. Review round 25 reviewed the rebuilt
  films: the Chinese review scored 100.0 with 0 Chinese notes, the English review 99.7
  with 4 English notes, and the lowest dimension score is 99; the review records
  `ethos-zh-production-review.md` and `ethos-en-production-review.md` on the page record it.
- Release 2.1.2 changes only how the films are built: it publishes no film of its own and
  names 2.1.1 as the release whose films it rebuilds. The 2.1.0 page keeps its record and its
  1080p captioned films; the 2.1.2 page carries the release's record and the report of its
  clean-clone rebuild, `report.json`.

## [2.1.1] - 2026-12-18

### Changed

- Both editions are rebuilt with `filmkit` 0.47.2 instead of 0.47.1, the 0.47 line's fix to the
  clean-clone check: a clean clone of a tag rebuilds the films and verifies its own records again.
  filmkit 0.47.2 changes no delivered byte. The films take the version 2.1.1 in their metadata;
  their words, narration, captions, picture, creation date and every stream stay 2.1.0's. Review
  round 24 reviewed the rebuilt films, and the review records `ethos-zh-production-review.md` and
  `ethos-en-production-review.md` on the page record it.
- Release 2.1.1 changes only how the films are built: it publishes no film of its own and names
  2.1.0 as the release whose films it rebuilds. The 2.1.0 page keeps its record and its 1080p
  captioned films; the 2.1.1 page carries the release's record and the report of its clean-clone
  rebuild, `report.json`.

## [2.1.0] - 2026-12-15

### Added

- Vale 3.31.0 in the Mise supply, which applies filmkit's register check: the version that filmkit
  0.47.0's record of what it was released on states, and the only one its register check runs.
- The documentation root `docs/`, which ETHOS reads where the profile declares none, with one page
  in its role home `architecture`: `docs/architecture/sources-and-engine.md` takes the README's
  layout table word for word and adds which tool reads each part. The README's section "Layout"
  routes to it, and the Markdown formatter reads `docs/`.

### Changed

- Both editions speak the texts the owner approved on 21 and 22 November 2026, in the formal
  register and for elegance: 43 Chinese thoughts in nine segments and 23 English thoughts in eight
  change, with the titles of the Chinese segments 07 and 08 and both editions' synopses and player
  summaries. `filmkit edit --sheets` entered each from the bytes of the sheets as they were put to
  him. The first sentence of each synopsis and player summary names no runtime, as he chose on 29
  November 2026: 「这部影片介绍 ETHOS。」 and "This film introduces ETHOS."
- Each edition's runtime follows its settled narration, rounded up to a whole second, where 2.0.1
  fitted each soundtrack to exactly 900 seconds with designed pauses. The length is stated where
  filmkit writes it from the built film: the player's byline, the language page and the transcript.
- The film's source is ETHOS v0.2.0-beta.12, where 2.0.1 read v0.2.0-beta.1: the manifest keeps
  its 17 members and renews 13 of their digests, and the work-lane concept quotes the first
  sentence of the glossary's Work Lane entry, its essence restated by that definition. No word of
  either edition changes with it.
- Both editions are narrated anew from the two shared voices. The English thoughts 03.7, 04.2,
  04.3, 08.1 and 09.3 are taken again so that each caption cue reads at 25 characters per second or
  less, and 09.3 once more so that it ends on its last word. The owner heard both narrations and
  accepted them on 13 December 2026.
- The English caption of 08.8 breaks before its adverbial, "more than once", so that its two cues
  read at 25.0 and 11.7 characters per second; segment 08 authors its caption lines.
- The picture's cues and labels follow the approved words, 169 of them in 28 scene modules, and
  the Chinese font subsets are cut again to the characters the film draws, 13 added and 14 dropped.
- The picture names that earlier rounds had cut short to keep clear of the captions are drawn in
  full, the 51 rows of the sheet the owner chose on 1 December 2026, 26 Chinese and 25 English.
- Each stage stands on the frame's centre. The new module `picture/film/framing/standing.js` seats
  it once from its cut, measured from its own drawing, and where a state that arrives later needs
  room, the stage settles before that state arrives, in steps under 96 px. The title signature is
  drawn outside scene 01, a claim panel builds each part on its own words, a flow's clock yields to
  the glide that carries it, and a glide peaks at 435 px/s, where it peaked at 440 px/s.
- In 02.3 the chain's names stay until the words that say a summary takes their place and leave as
  the summaries arrive, where they left together on the sentence's first words (review round 21's
  note EN-R21-06).
- The Chinese pronunciation declares the three words that its homophone rules respell, 行情
  háng qíng, 去重 qù chóng and 就当 jiù dàng, the last two with why the dictionary reads their
  written 重 and 当 otherwise, and the rules no longer state the reading that filmkit 0.43.0's
  loader refuses. filmkit check, which now reads each watched occurrence by the voice's own
  token, refuses none. No spoken text changes, and the narration's dry run carries every Chinese
  take to its new request.
- The scripts declare no spoken text: filmkit 0.43.0 derives each segment's spoken text from its
  text and its edition's pronunciation, and filmkit edit --successors removed the copies the
  scripts held, each equal to the derived text. The review prompt names each record it cites by
  its file and lists their places through the engine's {outputs}.
- Each edition's files stand where filmkit 0.43.0 derives them: the Chinese script and cast in
  content/zh/, each reference recording at assets/audio/<code>/narration-reference.wav, the
  identity recording at assets/audio/narrator-identity.wav and each cover at
  assets/cover/ethos-cover-<code>.png; the release record stays at content/release.json. The
  pronunciation contract is split into each edition's content/<code>/pronunciation.json and the
  declaration's [pronunciation], and the analyst readings into each edition's
  content/<code>/readings.json. The declaration states the author and the credits' length once;
  the scripts and casts lose every key the engine withdrew, each cast's derivation taking its scope
  and the voice's performance notes, and the copies of the narration beside the scripts are gone.
  `filmkit edit --successors` wrote the names that 0.39.0 renames: the declaration's
  `delivery_folder`, the folder a delivery fills below the user's videos folder, and in each
  edition's pronunciation `embedded_names` and the normalization kind `name`.
- The entry page states lang="mul" at its root, the tag of a page in several languages; each
  edition's link keeps its own language.
- The declaration states the row floor the frame audit reads, 1.5 em, and the film-bound sources
  that filmkit release records; the comment over its capture says what the capture decides under a
  native canvas.
- The film's tests reach the engine through `filmkit.api` and its Node test entry alone, and draw
  the picture over the timeline the engine derives from each script. The narration-mirror test,
  the listening-plan test and the test of the removed timeline library go, and with them the gate
  film-checks' dimension narration-mirrors. The font test sets each script's text in the marks of
  its edition's language, `typeset(text, code)`. The release tests read the record at
  content/release.json and hold the format policy's increment film-media-bound-sources, selected
  by its id, to the declaration's film-bound sources; filmkit verify --release compares the
  sources with the record.
- Each edition's cast names the voice it will speak from, the voice the owner chose for every film
  from the December editions on: the Chinese zh-direct-55849 and the English take 03.1 of the full
  DDWG film in the released voice. filmkit edit bound each from the record of its voice that the
  films' maintainer wrote for both films, so each cast holds its derivation from the identity
  recording, step by step, and no retake; NOTICE names both voices.
- The format policy leaves to the engine the sources it writes whole, as filmkit 0.43.0's film
  layout declares them: each edition's readings, content/en/readings.json and
  content/zh/readings.json, which its edit writes, and the release record, content/release.json,
  which filmkit release writes, each as two-space JSON. No formatter rewrites them, ETHOS's source
  format no longer reports the readings as drifting, and the gate film-sources holds each to the
  engine's form through the question written of filmkit check.
- The review prompt cites the formal register, names each edition's files through the fields that
  filmkit fills for every edition, and judges each sentence at each level by what the level asks
  and by the dimensions it holds. Its rejected pattern 4 holds the clarity floor for the whole
  soundtrack and for each segment, as the owner chose on 29 November 2026, and the pattern of a
  runtime that is not a whole multiple of five minutes goes, leaving thirteen.
- The review declaration holds the English voice to the clarity floor of 18 dB, as it holds the
  Chinese, the standard the owner set on 17 November 2026, for the whole soundtrack and for each
  segment; a single thought's clarity is recorded and not judged, as the owner decided on 27
  November 2026. Each of the review's levels, 信, 达 and 雅, asks the first sentence of its item in
  the one definition of the shared rules, word for word; each other clause the levels asked before
  stands in a dimension of its level, and none asks plain spoken words. Language quality asks
  formal standard written language where it asked plain spoken language, and the deliverable's
  craft a runtime that follows the narration, in whole seconds.
- The film declares the npm packages that filmkit 0.46.0 runs, which draw its pictures on a native
  canvas: @napi-rs/canvas 1.2.1, puppeteer-core 26.0.0 and @puppeteer/browsers 3.3.1. The picture
  template loses the timeline library's script and timeline and the clip attributes, states the
  runtime once, on the film element, and names no language at its root, which staging gives each
  edition.
- The repository pins filmkit 0.46.0, the engine's latest release, instead of 0.22.3, and with it
  mlx-audio 0.6.8, MLX 0.32.5 and numpy 2.5.5; every package of the engine's Python runtime stands
  at the version of 0.46.0's record of what it was released on. Both narrations on 0.46.0 carry
  every take, none made anew. The checks' browser is Chrome
  Headless Shell 158.0.8127.88, which the engine's supply installs.
- The gates film-media and film-reproduction call filmkit verify --technical-only and filmkit
  verify --release, where they called the engine's module commands that filmkit 0.34.0 retired,
  and the gate film-sources asks every question of filmkit check --read-only; it joins the proof
  sets by task 4.3 of the edition's Change.
- The hosted jobs of both forges run filmkit supply source tokenizer after the bootstrap and before
  the proof: it places the source that the film's manifest pins and the voice's three tokenizer
  files, and no model, where filmkit check reads them. ETHOS compiles both CI files from
  .config/ci/ as before.
- The supply moves to the latest stable releases that are a day old, as the owner directed on 29
  November 2026 for every repository that ETHOS governs: uv 0.13.10 instead of 0.13.7, coverage
  7.17.5 instead of 7.17.0, fontTools 4.69.1 instead of 4.68.0, puppeteer-core 25.19.0 instead of
  25.17.0 and @puppeteer/browsers 3.3.0 instead of 3.2.7. The uv and npm locks take the newest
  releases their declarations admit, Transformers 5.24.1 and huggingface-hub 2.5.0 among them.
  The December edition builds its films on this supply.
- The repository runs ETHOS 0.2.0-beta.15 instead of 0.2.0-beta.14, pinned by the release's Linux
  and macOS rows. From this release on, `ethos land --release` takes no `--tag` and derives the tag
  name from `VERSION`; no step of this repository passed one. The `AGENTS.md` opening states the
  operating contract the paradigm now requires (OpenSpec Change `rebind-ethos-beta-15`).
- The supply moves to the newest stable releases that are a day old, as the owner directed on 8
  December 2026 for every repository that ETHOS governs: Node 26.14.0 instead of 26.13.1, uv
  0.13.13 instead of 0.13.10, Prettier 3.10.2 instead of 3.10.1, coverage 7.18.0 instead of 7.17.5
  and the hosted GitHub job's Mise 2026.12.4 instead of 2026.11.14; the uv lock takes
  `transformers` 5.26.0 and `huggingface-hub` 2.6.0, and `kernels` and `tomlkit` arrive with them.
- The films run on Python 3.14.10 instead of 3.12.16, the floor filmkit 0.45.0 requires:
  `requires-python` reads `>=3.14,<3.15`, and every task, gate and hosted job runs with
  `--python 3.14` (OpenSpec Change `python-314`).
- The repository runs ETHOS 0.2.0-beta.14 instead of 0.2.0-beta.10, the hosted GitHub job installs
  Mise 2026.11.14 instead of 2026.11.8, and the hosted jobs keep their CI artifacts for 14 days.
- Mise, npm and uv take a release only once it is a day old: Mise's `minimum_release_age` is 24
  hours, npm reads `min-release-age=1` from the repository's own `.config/npm/npmrc`, and uv's
  `exclude-newer` is 24 hours. No locked version changes. The films of 2.0.1 are unchanged.
- The GitLab jobs select their runners by `macos-latest` with `review` or `protected`, the one label
  the owner chose for both forges on 25 November 2026, where they selected `ci-macos-arm64-review`
  and `ci-macos-arm64-shell`. The CI files stay generated from `.config/ci/`, and GitHub's comes out
  unchanged.
- GitHub is the release's one publication peer and CI projection (the owner's decision of 16 December
  2026): the `gitlab` peer leaves `.ethos/release.toml`, the GitLab rows leave
  `.config/ci/runners.toml`, `.config/ci/verification.toml` and
  `.config/checks/ci-projection/policy.toml`, and `.gitlab-ci.yml` is gone.
- ETHOS is selected through its GitHub pin, `"github:HengYangDS/ethos" = "0.2.0-beta.15"`, with
  `locked_verify_provenance = true`: an install checks each archive against the release's GitHub
  artifact attestation as well as its digest. The version does not move.

### Removed

- The Mise tasks film:supply, film:narrate, film:sound, film:picture, film:package, film:verify,
  film:build, film:deliver and film:compare, which called the engine's module commands that
  filmkit 0.34.0 retired; filmkit's verbs take their place. The tasks bootstrap,
  check:dependencies, check and fix stay.
- HyperFrames, GSAP and the override of undici, which filmkit 0.24.0 retired: the npm lock holds 65
  packages where it held 128.
- Windows from the Mise supply: ETHOS's pin loses its `windows-arm64` and `windows-x64` archives,
  and the Mise lock loses the `windows-x64` table of each of its four tools (ETHOS, Node, Python and
  uv). Its Linux tables stay.
- Windows from uv's lock, through `environments = ["sys_platform != 'win32'"]` under
  `[tool.uv]`: its 174 Windows wheels, its three markers for Windows and colorama, which only
  Windows needs; and the commented example of the OpenSpec configuration that named Windows.
- The English readings' key for leads at 04:1941, which filmkit 0.40.0's check refuses: the lexical
  target leads reads that occurrence, so no heteronym reading reached it. The engine derives the
  English edition's readings the same without it.

### Fixed

- 02's index of the problem's three parts stands at full ink as a whole: on the first words of
  02.6, the usual answer, all three parts stand at full ink together while that answer is told, as
  they never did in 2.0.1 (review round 21's note EN-R21-04). The third name keeps its full ink as
  the index re-inks, where it faded out while the whole index faded in and dipped for a moment
  (review round 22's note EN-R22-03).
- In 05.1–05.2 the Chinese edition builds the opening sentence whole on its words: the claim
  panel's first part 「“做完了」 arrives on 那句, as the English one arrives on "that sentence",
  where it waited for 做完了, first said at 05.3.4, and showed only 「，测试全过”」 through the
  stage (review round 22's minor finding zh-R22-01).
- The Chinese pronunciation lists the source its two homophones cite, measured-misreading: the
  minimal-pair check of 3 November 2026 that adopted 去虫 for 去重 and 就荡 for 就当. No list held
  it, and the check of each normalization's source did not refuse it.

## [2.0.1] - 2026-11-16

### Added

- `film:sound` ends each edition with the engine's sound gate, which refuses a soundtrack with a part under its clarity floor or a thought or heard phrase that stops instead of dying away. `film:picture` refuses neighbouring names on one row that stand closer than one and a half times their size, and the film declares its own glide pace, 450 px/s, as a pace limit, so the picture gate refuses a mark that moves faster.

### Changed

- 03.6 says the two conditions of the contract that 2.0.0 left out, as the owner approved on 14 November 2026: the mature tools are kept where they are shown to reduce maintenance, risk and the burden on adopters "without losing required behavior" (「同时不丢该有的功能」), and ETHOS writes its own tools only to fill a demonstrated gap "within a bounded responsibility" (「职责有明确边界」). 03.6 is narrated again in both editions and its picture names both conditions on their words: the Chinese sets the three conditions of ETHOS's own tool as one list in one size and ink, and the English sets the words "shown to reduce" and the three reductions as one name on two lines, which stays with its tools until the stage leaves; nothing else in either narration changes. The Chinese narration has 3,939 Han characters and the English 2,716 words.
- The runtime is fitted from the thought pauses for the longer 03.6 and, in Chinese, for the longer pauses at sentence ends: the Chinese statement pause averages 1.22 s where it averaged 1.34 s, and the English one 1.61 s where it averaged 1.68 s. Questions and the coda keep their pauses, speech is not stretched, and each soundtrack still lasts exactly 900 seconds at −16.5 LUFS.
- Each thought stands within 0.35 dB of its part's level in Chinese and 0.4 dB in English, where the tolerances were 0.5 dB and 0.75 dB, so the largest step between adjacent thoughts is 0.75 LU in Chinese and, inside a part, 0.8 LU in English.
- In the Chinese edition a pause at a sentence end inside a thought lasts at least 0.45 s, where the floor was 0.28 s, as the owner decided on 16 November 2026, so that no sentence end inside a thought is heard shorter than the commas beside it. Review round 21 noted a side effect in four places: the caption of the next sentence, and once the label 观察到的, appears 0.42 to 0.45 s before it is spoken, because the lengthened quiet stands after the aligned start of the next word. It is left to the next edition.
- 05.2's claim rises over 1.55 s where it rose over 1.41 s, so that a point of the report's flow keeps the film's pace wherever the flow's clock puts it.
- A shown name travels less while the voice speaks: 01.3's panel is seated from the hand-off, 04.4's first two models stand from their words, 04.5.2's Chinese pair stands from the first card's words, 03.2's path rises half as far, and 06.5.4's names glide a third as far. 07.4.2's lower row and 06.3's mark keep more than 80 px above the caption.
- 01.4's link and its name 改代码 arrive on their own words, and the Agents' name builds in its place, its noun from the stage's cut and 可以互相替换的 on its own words.
- Neighbouring names on one row stand at least 1.7 times their size apart: 02's rail and 03.1's five initials take a wider pitch, and the records of 08.3, the gate of 03.3 and the checks of 08.9 stand further apart.
- No chapter title travels: the chapter card dissolves where it stands and the running head fades in at its own place, where the title flew to the head at about 1,200 to 1,300 px/s; a chapter's first scene begins as the card leaves.
- Every glide and flow of the scenes keeps the film's glide pace of 450 px/s. The motion audit had recorded 35 Chinese and 37 English stretches over it in 2.0.0, the fastest at 768 px/s, and each is recut at its cause: a glide peaks at 440 px/s on the canvas under the camera's push, 02's index moves as one glide over its names' whole way and the request on its rail rides through stops named sooner than a glide reaches them, the end points of 03's paths stand where the stroke will end, 04.3's card and request move one after the other, and the points that flow on a gliding stage in 04.4, 05.2, 06.1 and 08.9 give their pace up to the glide's.
- One English cue of 03 takes an authored break where its subject ends, so that it reads under 25 characters per second: "and connecting a system to it" and "does not make that system part of ETHOS's own record." Two cues stay at 25.8 and 25.5 characters per second: each opens its sentence, and no break of the sentence brings its fastest cue under 25.
- The films are built by `filmkit` 0.22.3 instead of 0.21.2 and rendered with HyperFrames 0.9.46 instead of 0.9.9; GSAP moves to 3.15.1, `puppeteer-core` to 25.17.0, `@puppeteer/browsers` to 3.2.7, `undici` to 7.30.2 and Prettier to 3.10.1. Node, Python, uv and Chrome Headless Shell keep their versions.
- The repository runs ETHOS 0.2.0-beta.10 instead of 0.2.0-alpha.29, its release declaration names the publication peers only by their Git remotes, and the hosted GitHub job installs Mise 2026.11.8 instead of 2026.10.25.
- Review round 21 scored the Chinese edition 99.5 and the English edition 99.3, with every one of the twelve dimensions at 96 or more, each of 信, 达 and 雅 passing and no material or minor finding. Its 3 Chinese notes and 6 English notes are listed in the published review records, `ethos-zh-production-review.md` and `ethos-en-production-review.md`. Round 20 had passed a first build with notes only; two of its notes touched patterns the owner had rejected, so that build was not released, and round 21 reviewed the build that repairs them. The review is a model's judgment of the media and their measurements; human listening is a separate acceptance.

### Removed

- The Prettier and Taplo configuration files under `.config/checks/`, which repeated the settings ETHOS ships.

### Fixed

- The English thought 08.1 reads under the clarity floor of 17 dB by the engine's sharper measure, 16.34 dB, as it did in 2.0.0, where the measure of that release did not show it. Thirty-two new recordings of its sentence read 15.0 to 16.4 dB, so the sentence's own sounds set the figure. The owner decided on 16 November 2026 that the floor holds for the soundtrack and for each part and that a single thought is judged against the floor less 1.0 dB; 08.1 stands between the two lines, and the review prompt states the line.
- In 03.2 the path's line no longer opens within one frame under a station, as it did once in 2.0.0: it gives way from the station's centre as the station's ring arrives, and the station's glyph follows.
- `NOTICE` names Prettier 3.10.1, the version the lock holds.

## [2.0.0] - 2026-11-14

### Added

- Each edition also comes without captions, as a UHD master and a 1080p film whose picture is staged from the same composition and timeline with no captions. The player's captions control switches between the films with and without captions and keeps the film on the screen at the time it had reached; the 1.0.x films drew their captions into both films, so a viewer could not turn them off. The release publishes all four films of each edition with its SRT and WebVTT captions, transcript, cover and review records, and `SHA256SUMS`: 21 assets, where 1.0.x published 17.
- `content/concepts.toml`, the concept contract. For each of the 23 ETHOS concepts the film names, it quotes the passage that defines the concept at the pinned commit, states its essence in one sentence and fixes one rendering in each edition, with the renderings the film must not use, such as 有权决定的人 for authority. Each part of both scripts declares the concepts it states; the concept check verifies every quotation against the pinned documents and all 92 declarations, and the review judges concept fidelity against the contract.
- Each film names its version in its QuickTime Information key, as 版本号 2.0.0 or Version 2.0.0, and so do the entry page and each player page; the verifier refuses a film or page made under another version.
- `CONTRIBUTING.md`: how to prepare the tools, change the films in an ETHOS Work Lane, verify a change, rebuild and compare the films, commit, and cut and publish a release.

### Changed

- Breaking: the 2.0.0 films are a new 15-minute film and replace the films of 1.0.0 and 1.0.1. They keep the titles ETHOS · 让信任建立在证据上 and ETHOS · Evidence-grounded Trust, and each asset that 1.0.x published keeps its name and now holds the new film. The 1.0.x films stay available as the assets of the `v1.0.0` and `v1.0.1` releases, and each of those tags rebuilds its films with filmkit 0.1.1.
- The new film puts what ETHOS is and why it is built as it is before how it works. An Agent's report, "Done. All tests pass.", opens the question of how much it establishes. The film then shows why relying on such a report is hard when people and interchangeable Agents change one repository, what ETHOS is, and why it is designed around four rules: preserve meaning with the smallest model, distinguish only what changes action, keep authority separate from views, and retire a mechanism when its obligation disappears. One market-data requirement, which the narration calls made up to show the idea and not a measured case, carries the rules from request to real use, and the film returns to the opening sentence and the ETHOS mark. It has five chapters in nine parts: The question, What ETHOS is, Why it is designed this way, One request's life and Back to the beginning. The 1.0.x films walked through ETHOS's mechanisms in ten chapters and eighteen parts and gave the reasons behind them only in the last part. Each edition still lasts exactly 900 seconds at 60 fps.
- The film explains ETHOS v0.2.0-beta.1, at commit `ea72a93`, from 17 of its documents, where 1.0.x explained v0.2.0-alpha.21, at commit `c063bfa`, from 7. It describes planned capabilities as design.
- Each edition is spoken at the narrator's native rate, with no speech time-stretched or pitch-shifted, and the designed pauses between thoughts, parts and chapters fit it to exactly 900 seconds. The Chinese edition speaks from a new reference recording, `assets/audio/narration-reference-natural.wav`, where 1.0.x spoke from `assets/audio/narration-reference-clear.wav`. `content/voice-reference.json` derives it from the narrator's identity recording in two recorded steps, trimming only its edges so that it keeps that recording's pauses; it measures clearer than that recording, and the owner accepted this voice on 2026-11-05. The English edition keeps its reference recording from 1.0.x.
- The pronunciation contract declares the reading in context of 155 Chinese words, where 1.0.x declared 31, such as 重新 (chóng xīn). filmkit's readings check, which refuses a character it watches that the narration says without a declared reading, passes the Chinese script, and the review's listening plan lists every occurrence. ETHOS is still declared as /ˈiːθɒs/ in both editions.
- The picture is composed anew on the ETHOS brand kit's palette, refined for the screen: paper-coloured marks and text on a dark ground, and one cinnabar accent, at 4.9:1 against the ground, for the point of the ETHOS mark, where a claim must be bound to its evidence. The mark is the picture's recurring figure, and each rule adds a part of it. Evidence, authority and the unknown, which the 1.0.x picture drew in colours of their own, are told apart by shape and place. The covers, the players and the entry page take the same palette.
- The picture's movements ease in and out: its clock eases to rest over 0.45 s as a thought ends and back as the next begins, a glide peaks at no more than 450 px/s, and a stroke's tip draws on at no more than 820 px/s.
- Each picture is drawn in Chrome's software rasterizer, as `capture = "software"` in `content/film.toml` declares, because the GPU rasterizer drew random one-frame faults into pictures of both editions, most visibly into Chinese glyphs; the 1.0.x pictures were captured on the GPU. Before packaging, the engine compares each edition's two pictures at every frame and refuses a frame that differs outside the captions or holds a one-frame fault; it found none in the 54,000 frames of either edition.
- The independent review judges each edition on twelve dimensions, where 1.0.x was judged on eight, and every dimension and the overall score must reach 95, where they had to reach 90. Concept fidelity and visual aesthetics and colour are new, and the voice, its performance, pronunciation and language are each scored on their own, voice quality against a clarity floor of 18 dB in Chinese and 17 dB in English. Each of the owner's three levels, 信, 达 and 雅 (faithful, conveyed and graceful), must pass, every sentence receives a verdict, and the review prompt lists fourteen patterns the owner rejected in earlier editions, such as a hoarse voice or a person standing in for authority; any one found is a material finding.
- Review round 19 scored the Chinese edition 99.4 and the English edition 99.2, with every one of the twelve dimensions at 96 or more, each of 信, 达 and 雅 passing and no material or minor finding. Its 6 Chinese and 5 English notes are listed in the published review records, `ethos-zh-production-review.md` and `ethos-en-production-review.md`. The review is a model's judgment of the media and their measurements, and human listening is a separate acceptance.
- The films are built by filmkit 0.21.2 instead of 0.1.1, which renders with HyperFrames 0.9.9 instead of 0.8.150 and narrates with mlx-audio 0.6.4 and MLX 0.32.4 instead of 0.5.8 and 0.32.3. Before each render it checks the picture with the film's own fonts: how its text lines up and stands on the centre as the reviewers measure balance, whether each mark is named as it is spoken, whether a label repeats a caption, and whether a mark halts, sets off, races, pops or jumps outside a stage cut.
- The supply moves to Node 26.13.1, uv 0.13.7, esbuild 0.28.2, puppeteer-core 25.16.0 and @puppeteer/browsers 3.2.6, with undici 7.30.1 selected for HyperFrames, and to hatchling 1.33.0, coverage 7.17.0 and pytest 9.2.0; Python stays at 3.12.16 and Chrome Headless Shell at 152.0.7977.30. The repository runs ETHOS 0.2.0-alpha.29, and its CI installs Mise 2026.10.25 through `jdx/mise-action` 5.2.6.

### Removed

- `assets/audio/narration-reference-clear.wav`, the reference recording the 1.0.x Chinese edition spoke from: no cast reads it, and the `v1.0.0` and `v1.0.1` tags keep it for their rebuilds.
- `content/player.html` and `content/en/player.html`: the engine renders each edition's player from the summary and colours `content/film.toml` declares, so the `film-checks` gate no longer checks player pages and the tests check the declaration instead.

### Fixed

- Each ETHOS concept the film names keeps the meaning its source gives it. The 1.0.x films made authority a person: the Chinese said 有权决定的人, a person with the power to decide, and the English "whoever has the authority to decide", where ETHOS defines authority as the inputs of product judgment. The 1.0.x Chinese also said 核验记录 for Attestation, 本地证明 for local proof and 模型提升 for Model Promotion, each of which narrows its concept. The 2.0.0 Chinese says 权威依据, 存证, 核验 and 修订模型, and the English authority, attestation, proof and revising the model, as the concept contract fixes them.
- Each film names its author once. The 1.0.x films also carried the author under the QuickTime Artist key, which Spotlight counts as a second author and Finder showed as "Yang HENG (2)". The films join their keywords by commas alone, so Spotlight imports each Chinese keyword whole and without the leading space that a comma and a space left, though it still splits each English keyword phrase into its words; the verifier reads the authors and keywords back where the host has `mdimport`. Each film's chapter track takes its edition's language, where the 1.0.x films' chapter tracks were tagged English.
- The 1080p films no longer ring. VideoToolbox's scaler, which made the 1.0.x 1080p films, laid a dark fringe along strokes and lifted the brightest ink to 255 where the master reaches 242, as measured on this edition's pictures before the change; each 1080p film now averages each 2×2 block of its UHD picture, and it holds a keyframe every 2 s.

## [1.0.1] - 2026-11-02

### Fixed

- Eighteen thoughts no longer end in a swallowed syllable, sixteen in the Chinese edition and two in the English edition. Each is narrated again as a run-on take that finishes its last syllable and ends in its own quiet. The user heard the borderline endings that were kept and left the adoption of the retakes to the maintainer, who adopted all eighteen. Both editions still last exactly 900 seconds, no thought is released while its voice is heard, and the picture follows the new timelines. The independent review scored the Chinese edition 95.1 and the English edition 95.4, with every dimension at 94 or above and no material finding.
- A clean clone of the release source rebuilt on an Apple M5 Max reproduces the published editions: every soundtrack, caption, transcript, cover and staged picture document is byte-identical, and each film has the published frame count, decoded audio, streams, chapters and tags, with every frame at or above the 45 dB PSNR floor; the lowest frame measured 62.0 dB.

## [1.0.0] - 2026-11-01

### Added

- The Chinese and English introduction films to ETHOS at commit `c063bfa`, each exactly 900 seconds at 60 fps, as accepted on 2026-11-01. The independent review scored the Chinese edition 94.5 and the English edition 95.1, with every dimension at 92 or above and no material finding. Each edition is published as a UHD master and a captioned 1080p film, with SRT and WebVTT captions, a transcript, a cover and its review record, and `SHA256SUMS` lists every asset.
- The Mise tasks that rebuild both editions from the tracked sources with the published filmkit 0.1.1 release: `film:supply` installs the pinned browser build and speech models, `film:build` narrates, assembles, renders, packages and verifies both editions offline, and `film:compare` compares a rebuild with the published release.
- A rebuild on an Apple M5 Max reproduces the published editions: every soundtrack, caption, transcript, cover and staged picture document is byte-identical, and each film has the published frame count, decoded audio, streams, chapters and tags, with every frame at or above the 45 dB PSNR floor; the lowest frame measured 67.7 dB.
- ETHOS governance, with its portable proof projected into GitHub Actions and GitLab CI.
- The MIT License for the code and CC BY 4.0 for the films' content, with the third-party notices and the narrator's provenance in `NOTICE`.

[2.1.1]: https://github.com/HengYangDS/ethos-film/compare/v2.1.0...v2.1.1
[2.1.0]: https://github.com/HengYangDS/ethos-film/compare/v2.0.1...v2.1.0
[Unreleased]: https://github.com/HengYangDS/ethos-film/compare/v2.2.0...HEAD
[2.2.0]: https://github.com/HengYangDS/ethos-film/compare/v2.1.9...v2.2.0
[2.1.9]: https://github.com/HengYangDS/ethos-film/compare/v2.1.8...v2.1.9
[2.1.8]: https://github.com/HengYangDS/ethos-film/compare/v2.1.7...v2.1.8
[2.1.7]: https://github.com/HengYangDS/ethos-film/compare/v2.1.6...v2.1.7
[2.1.6]: https://github.com/HengYangDS/ethos-film/compare/v2.1.5...v2.1.6
[2.1.5]: https://github.com/HengYangDS/ethos-film/compare/v2.1.4...v2.1.5
[2.1.4]: https://github.com/HengYangDS/ethos-film/compare/v2.1.3...v2.1.4
[2.1.3]: https://github.com/HengYangDS/ethos-film/compare/v2.1.2...v2.1.3
[2.1.2]: https://github.com/HengYangDS/ethos-film/compare/v2.1.1...v2.1.2
[2.0.1]: https://github.com/HengYangDS/ethos-film/releases/tag/v2.0.1
[2.0.0]: https://github.com/HengYangDS/ethos-film/compare/v1.0.1...v2.0.0
[1.0.1]: https://github.com/HengYangDS/ethos-film/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/HengYangDS/ethos-film/releases/tag/v1.0.0
