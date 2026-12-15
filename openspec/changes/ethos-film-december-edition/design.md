## Context

See [proposal.md](proposal.md). Edition 2.0.1 stays as released; its Changes' designs still describe
the film's argument, chapters, narrator identity and visual system, which this edition keeps. This
document records the decisions the December edition needs, each with what it rests on. The owner's
words are cited by their item in the maintainer's record of them, and the sheets by the files that
hold their bytes. The maintainer drafted these decisions on 29 November 2026, under the owner's
standing delegation (D-28) where no item of his decides them.

Read on 29 November 2026: the film at `65a7519` (dev = main), filmkit at `v0.37.0` (`c3209cc`) and
ETHOS's tag `v0.2.0-beta.12` (`cdb51d469930a57771d9729713b7ec979938ce50`); paths below are the
film's, except those under `src/`, `docs/` and `examples/`, which are filmkit's at `v0.37.0`.

## Goals / Non-Goals

**Goals:**

- An edition that explains ETHOS at its latest tag in the words the owner approved, spoken by the
  two shared voices, as long as its narration.
- An edition built by filmkit's verbs alone, as the program's goal asks (G-1), and passing every
  gate of the engine's latest release.
- The film's requirements, review declaration, guides and release pages stating the rules the owner
  has set since 2.0.1.

**Non-Goals:**

- Telling any of the nine capabilities of the scope sheet's table two (decision 1).
- Changing an approved word without the owner's word on the exact text (D-9).
- Changing the engine: a fault met here goes to filmkit's own Changes.
- Moving to Python 3.14: filmkit moves first, in a Change of its own after ETHOS 0.2.0-beta.13, and
  the films follow it.
- Taking filmkit 0.36.0's documentation form for a film: no item of the owner asks it of the films.

## Decisions

1. **The edition rests on ETHOS's latest tag, with the scope the owner approved.** Rests on: D-33;
   the scope sheet as put to the owner, recorded by task 1.2 (its draft's SHA-256 on 29 November
   2026, `4ca512e5…`); his answer, D-88: option 1, the sheet approved as put, which he confirmed on
   29 November 2026; the map of ETHOS between the two tags. Chosen: table one row 1, the `work-lane`
   quotation replaced by the first sentence of the glossary's new definition
   (`docs/reference/glossary.md:92-95` at `v0.2.0-beta.12`), its essence restated by that
   definition, both renderings and 08.2 unchanged; table two, none of its nine rows told; section 五,
   the manifest moved to `cdb51d469930a57771d9729713b7ec979938ce50`, its 17 members kept, 13 digests
   renewed (9 files changed in meaning, 4 in their front matter only), the 41 cited headings
   unchanged. A line of the sheet's section 九 binds the lane: if a tag later than `v0.2.0-beta.12`
   stands when the lane opens, its changes are read and any new row goes to the owner before the
   manifest moves. Applies to: tasks 1.1, 1.2, 3.5 and 3.6 alone.
2. **The film adopts filmkit's latest release when the lane opens, 0.37.1 or later, taking what each
   release since 0.23.0 asks, and later the releases that carry the commands of decision 3.** Rests
   on: each release's Changelog section, read whole from 0.23.0 to 0.43.0; 0.34.0 states the list
   for a film at 0.22.3 once. The lane pinned 0.38.0 (`813c056`), the latest release when it opened
   (task 2.1), and then 0.39.0 (`b0e9eb9`, released on 30 November 2026) in its place: since 0.34.0
   the engine had asked for the release record at the film's root, where ETHOS's repository paradigm
   admits only its catalogued entries and the lane's prewrite refuses the record
   (`repository_paradigm_root_catalog`), and 0.39.0 reads it at `content/release.json` again
   (`keep-the-release-record-in-content`). The maintainer chose 0.39.0 as the pin until task 2.6 on
   30 November 2026 (task 2.1.1). Task 2.6 adds the notes of each release up to the one it pins: it
   pins 0.40.0 (`fd7388b`, released on 30 November 2026), which carries the first seven rows of
   decision 3's table and whose record of what it was released on is 0.39.0's unchanged, so no other
   pin moves. Task 2.8 pins 0.41.0 (`792be19`, released on 1 December 2026), the one release since
   0.40.0, which carries the last row of decision 3's table and whose record of what it was released
   on is 0.40.0's unchanged, so no other pin moves; its row names what it asks. Task 2.9 pins
   0.42.0 (`c058633`, released on 3 December 2026), whose narration refuses a take that the voice
   runs on after its last word, where it makes a sound (the English 09.3 at its join with 09.4),
   and whose record of what it was released on is 0.41.0's unchanged, so no other pin moves; its
   row names what it asks. Task 2.10 pins 0.43.0 (`6f5b5fc`, released on 3 December 2026), whose
   readings check reads each watched Chinese occurrence by the voice's own token and whose
   narration carries each take that an edit of the pronunciation leaves; its record of what it was
   released on is 0.42.0's unchanged, so no other pin moves, and its row names what it asks. With
   the three words that the Chinese rules respell declared, its check refuses no occurrence, and
   the listening plan of the takes on disk lists none under `disputed` and 14 Chinese occurrences
   under `unread`, on which the engine holds no delivery. With the two whose voice token is a word
   that reads the character otherwise (07.2 说得清 and 09.2 找得到, whose tokens 说得 and 得到 read
   得 as dé) and the seven the plan lists nowhere whose declared reading differs from the
   dictionary's while the voice's token cannot be read (01.6, 02.1, 02.3, 02.4, 03.5, 03.8, 04.3),
   they are the 23 Chinese readings that task 7.4 puts to the owner's ear.

   | Release | What it asks of this film                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Here                                                                                        |
   | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
   | 0.23.0  | `documents_folder` renamed `delivery_folder`, the videos folder by default; the detail audit, whose far-run line lists three runs in this film's compositions; a caption cue above the reading rate kept only by its text; 1080p films encoded by x264, so new bytes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 3.2, 8.1, 7.3, 9.2                                                                          |
   | 0.23.1  | every take narrated anew with mlx-audio 0.6.6, no retake carried over                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | 7.1, 7.2                                                                                    |
   | 0.24.0  | the native canvas: HyperFrames, GSAP and the undici override out, `@napi-rs/canvas` in, the template without its timeline and clip attributes, `@font-face` rules in one form                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 2.2; the faces: 8.1                                                                         |
   | 0.24.1  | supply held 24 hours                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | none: the film holds it                                                                     |
   | 0.25.0  | the prompt names `player-check.json`; `accepted_severities` optional                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 5.2; none: not declared                                                                     |
   | 0.26.0  | each packaged 1080p captioned film scanned for still pictures; the Chinese edition's run at 842.7 to 847.4 s refuses                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 8.2, 9.2                                                                                    |
   | 0.26.1  | the engine's own ETHOS release                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | none                                                                                        |
   | 0.27.0  | the register check before narration, Vale pinned in the film's Mise configuration, `{register}` in the prompt, formal standard written language in `language_quality`; the English chapter metadata escaped                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 2.3, 5.1, 5.2, 9.2                                                                          |
   | 0.28.0  | a term for each Latin name respelled in other letters, ETHOS's 「Eethos」 among them                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 6.5                                                                                         |
   | 0.29.0  | the runtime follows the narration; `credits_duration` once in the declaration; no `duration` in a script; "This edition" in the prompt; each language link with its own runtime                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | 3.2, 3.4, 5.2                                                                               |
   | 0.30.0  | every anchor the picture reads marked in its script, and the npm packages installed before narration, which now draws both pictures first; a film that marks no anchor keeps its scripts', timelines' and pictures' bytes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | 2.2 before 7.2; 6.7 (decision 9)                                                            |
   | 0.31.0  | each edition's files at the places its code derives; the pronunciation split by edition; derived keys removed; no narration copy; `{editions}` and `{others}` in the prompt; the entry page in `lang="mul"` and the template's root in `lang="und"`; the narration-mirror test deleted                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 2.2, 3.1, 3.2, 3.4, 4.4, 5.2                                                                |
   | 0.32.0  | run records written beside the other records                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | none                                                                                        |
   | 0.33.0  | CMUdict placed by the supply; the owner's hearings recorded as `[[narration.heard]]`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | 2.5; a hearing only where he hears one                                                      |
   | 0.34.0  | the verbs; the build chain's tasks deleted; `content/release.json` moved to `release.json`; `gate_row_gaps` and `[release] sources` declared; `film-media` and `film-reproduction` through `filmkit verify`; `film-sources` added; tests on `filmkit.api` alone; the record's FFmpeg and drawn-frame digests, by which a rebuild under another FFmpeg is compared before encoding                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 3.1, 3.3, 4.1 to 4.4, 4.7                                                                   |
   | 0.34.1  | Windows out of the supply; one runner label                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 2.4 (decision 13); the label: none, done                                                    |
   | 0.34.2  | the hosted job on Mise 2026.11.14                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | none: done                                                                                  |
   | 0.35.0  | check-picture measures balance on content and refuses a stage it passed; a frame stroke may be declared                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | 8.1                                                                                         |
   | 0.36.0  | the engine's documentation in `docs/`; a film may take the same form                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | none (non-goal)                                                                             |
   | 0.37.0  | the film's levels and prompt cite the one definition, and the prompt judges each sentence by what each level asks and by the dimensions it holds; check-sound refuses a sentence whose voice starts late (4 Chinese sentences on 2.0.1's build); `lead_words` keyed by code, which this film does not declare                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | 5.1, 5.2, 7.3                                                                               |
   | 0.37.1  | `check-picture` lets a caption follow the speech: a label may repeat a caption's words, and a label or caption changed for the old refusal may return; nothing tracked changes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | 8.3 (decision 9)                                                                            |
   | 0.38.0  | the film's packages at its record (below); `gate_row_gaps` withdrawn for `row = 1.5` in `[picture.spacing]`; label spacing read at rest by declared floors, each pair under one answered by a paint group, a recomposition or an exception; one rule for a run's length, which may change picture verdicts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 2.1, 2.2; 3.3; 8.1, 9.2                                                                     |
   | 0.39.0  | `filmkit edit --successors` writing `embedded_names` for `embedded_english_targets`, the kind `name` for `english-name` and `delivery_folder` for `documents_folder`; `typeset(text, code)` given the edition's code in `tests/picture/test_fonts.py`; the release record kept at `content/release.json`, 0.34.0's move to the root skipped; `filmkit check` reading the source at the manifest's pin, fetched by `filmkit supply` or its `--source-only` step, which the hosted runs take before the proof once the proof sets hold `film-sources`; Vale 3.29.0, Chrome Headless Shell 158.0.8127.88 by `filmkit supply`, the npm packages at its record and no constraint at 0.38.0's record; `filmkit edit --sheets`, its kinds `text` and `captions`, and the caption lines and readings an edit carries; `filmkit subset` for the subsets declared in `[[picture.subsets]]`; no take carried across the renames, since every take is narrated anew | 3.2; 4.4; 3.1, 4.4, 4.5; 2.7, 3.5, 3.6, 4.3; 2.1, 2.3, 2.5; 6.1, 6.3 to 6.6; 6.8; none: 7.2 |
   | 0.40.0  | `filmkit check` asking `references`: each edition's reference recording held to its cast's `reference_sha256` and each cast's derivation to the chain from the identity recording, refused until each cast states it, which `filmkit edit`'s kind `reference` binds from a voice's record; each normalization's `source` found as a target's is, `measured-misreading` in the Chinese pronunciation; each heteronym occurrence held at check to the part of speech its edition's readings record, and a key at an occurrence that another target reads refused, the English `leads` at `04:1941`; a single thought judged for clarity only where the film declares a line, which this film does not; `filmkit verify --release DIR` with `--clean-clone` and `--report`, and the engine's rebuild guide; the engine's release proved once on its archived head                                                                                          | 7.1, 7.4; none: done (`8c033b5`); 6.5; 9.3; the workflow follow-up; none                    |
   | 0.41.0  | `filmkit supply source` for the withdrawn `--source-only` in the supply checks, both projected CI files, `system/gates.toml` and the guides; `filmkit check` asking `captions`, each English caption term said by the narration, and `written`, each source the engine writes in its form, the format policy's readings increment widened to the film layout's `engine-written-sources`, the release record added, validated by `film-sources`; `filmkit narrate` judging each English take by its cues' reading rate, `rate`, and captions taking their lines and times by the reading rate, the enumeration mark and the two-frame gap, authored lines kept; each term reference's take heard by a hearing that names `reference`, and held to its edition's other occurrences; `check-picture` judging each line and part of a name, `[picture.sync]` and `[picture.lit]` where a stage needs them; its fixes, which change no film file             | 2.8; 2.8; 7.3, 9.2; 7.4, 7.3; 8.1; none                                                     |
   | 0.42.0  | `filmkit edit --successors` removing each segment's `spoken_text`; the review prompt citing its records through `{outputs}`, for places below `build/artifacts` and `build/evidence`; `filmkit narrate` refusing a take with a sound after its last word and pinning the FFmpeg its takes are judged on; each output kept in a folder named by its run's inputs, and one browser build kept from build to release                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | 2.9; 2.9; 7.3.1; 9.2 to 9.5                                                                 |
   | 0.43.0  | `filmkit narrate` carrying each take whose request an edit of the pronunciation leaves but for its digest, its dry run naming each segment `carry` or `generate`; `filmkit supply tokenizer` after `dictionary` wherever the film supplies for its checks; `filmkit check` reading each watched Chinese occurrence by the voice's own token, a disagreement answered by a respelling, a `token_disagreement` or a hearing that names `readings`; each word that a `homophone` rule respells declared and the rule's `reading` removed, here 行情 háng qíng, 去重 qù chóng and 就当 jiù dàng, the last two with their `dictionary_disagreement`; the listening plan's `readings_to_hear`, and `filmkit deliver` waiting, on a host that supplies the tokenizer, for the hearing of each `disputed` one; a hearing that names `readings` stating its `readings_sha256`                                                                                    | 7.3.2; 2.10; 2.10; 2.10; 7.4, 9.4; 7.4                                                      |
   | 0.44.0  | nothing of the film's sources: `filmkit plan` states each refusal before a ticket, and `filmkit narrate` meets each before its first effect                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | none                                                                                        |
   | 0.44.1  | nothing of the film's sources: a keyed narration carries the take its edition's receipt names                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | none                                                                                        |
   | 0.44.2  | puppeteer-core 26.0.0, @puppeteer/browsers 3.3.1 and Vale 3.30.0 at its record (task 2.11)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | 2.11                                                                                        |
   | 0.45.0  | Python 3.14, which `dev`'s Change `python-314` brought and task 2.11 takes, with the lane's own commands on `--python 3.14`; the `length` line, which refuses none of the takes on disk; a speaking-rate line the film does not declare, so each take's rate is recorded and none judged                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | 2.11                                                                                        |
   | 0.46.0  | `release.date` in each edition's script before the films are packaged, from which the films' creation time is written (task 9.1)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | 9.1                                                                                         |
   | 0.47.0  | Vale 3.31.0 at its record (task 2.12), the newest stable release, which the host now carries, so the register check runs without a bypass; the assembly record names each recording by its segment and its audio alone, so a pronunciation edit that keeps every take keeps every picture; a film's assembly record loses `path` at its first assembly                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | 2.12                                                                                        |

   The film's packages follow the pinned release's record of what it was released on
   (`src/filmkit/released.json` at the pinned tag), to which `filmkit check` holds the film's npm
   manifest and lock and its Python lock (its questions `npm_packages` and `python_lock`). The
   three npm packages the engine runs stand at its versions (task 2.2). On 0.38.0 ten packages of
   its Python runtime stood at that record's versions as `constraint-dependencies` of `[tool.uv]`,
   below the supply move's (C-17); decided by the maintainer under C-17 on 29 November 2026.
   0.39.0's record carries the engine's own move to the latest releases (C-17), so the pin to
   0.39.0 removes the constraints, and every package of the engine's runtime and the three npm
   packages, puppeteer-core 25.19.0 and @puppeteer/browsers 3.3.0 among them, stand at the
   versions of that record and of the supply move alike. On 0.46.0 (task 2.11) the record moves
   puppeteer-core to 26.0.0, @puppeteer/browsers to 3.3.1 and Vale to 3.30.0.

   No question of `filmkit check` reads `picture/film.css` (`src/filmkit/check.py:54-65`). The
   engine's face reader refuses an `@font-face` rule it cannot hold a canvas to
   (`src/filmkit/picture/faces.py:1-14`) when the picture's audits and renderer read the faces
   (`src/filmkit/picture/rendering.py:176-180`), first in task 8.1's audit.

3. **The edition is built by filmkit's verbs alone.** Rests on: G-1, whose end is an edition
   produced by engine commands alone; 0.34.0's verbs (`docs/verbs.md:15-24`); D-8, which gives the
   forges' release pages to ETHOS. Chosen: every build step is `filmkit supply`, `check`, `edit`,
   `narrate`, `build`, `verify`, `review`, `deliver` or `release`, and a release's rebuild adds only
   Git (the clone of its tag and a check of its tree) and the film's bootstrap, as the engine's
   rebuild guide sets out; each heavy
   step runs as the child of a host ticket (`ethos host run`), and no script of the maintainer's kit runs but its release-asset
   upload, the one exception declared below. A step that no command carries at 0.37.0 waits on the
   release that carries it; filmkit's maintainer places each engine command in the engine's queue,
   and no step is done by hand in its place.

   What the engine checks of a film's source at 0.37.0: `filmkit check` asks ten questions
   (`src/filmkit/check.py:54-65`); its concept question finds each quotation in its document at the
   pinned commit only where `FILM_SOURCE_CHECKOUT` names a clone, and otherwise leaves them
   `not_checked`, and the check passes without naming them (`src/filmkit/concepts.py:286-289`;
   `src/filmkit/check.py:280-286`, `:301`). The manifest's digests are verified only by
   `filmkit verify`, after a build, and then only with a clone named
   (`src/filmkit/sources.py:44-64`, called at `src/filmkit/delivery/verification.py:61-63`). No
   engine code checks that a `source_sections` heading stands in its document; the field is read
   only to bind the shot plan to the script (`src/filmkit/delivery/packaging.py:181`). What it
   carries of a release: `filmkit release` writes `release.json` and stages its assets in
   `build/artifacts/release` (`src/filmkit/delivery/release.py:1-7`), and `filmkit verify --release`
   compares a rebuild with them (`src/filmkit/delivery/reproduction.py:1-3`); no verb makes a clean
   clone, places a release's assets in it or publishes a release page. `filmkit edit` edits a
   script's thoughts and anchors alone (`src/filmkit/narration/script_edits.py:55`, `:378-399`).

   | Command                                                                                                                                                                                                                                                                                                                                                                               | What the film needs it for                                                                                                                               | Waits on it             |
   | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
   | cutting a film's font subsets (the engine's draft Change `cut-a-films-font-subsets`)                                                                                                                                                                                                                                                                                                  | the 13 characters of the approved texts that the Chinese subsets lack (counted on 21 November 2026, `for-the-december-lane.md` item 3)                   | 6.8, then 8.1 and 9.2   |
   | `filmkit edit --sheets`, whose report states the edits it derives from approved sheets, with `filmkit edit` carrying a segment's title, an edition's synopsis and its player summary                                                                                                                                                                                                  | the approved words entering as the sheets' bytes, this film's rows of D-11 in the scripts and the declaration and the owner's runtime wording among them | 6.1, then 6.3 and 6.6   |
   | authored caption lines in `filmkit edit`                                                                                                                                                                                                                                                                                                                                              | the English segment 03's lines over the changed 03.4 and 03.7, and each caption cue the sound check refuses as fast, re-split at a phrase boundary       | 6.4, 7.3                |
   | readings keyed by offset in `filmkit edit`                                                                                                                                                                                                                                                                                                                                            | the analyst readings whose offsets the edits move                                                                                                        | 6.5                     |
   | `filmkit check` verifying the manifest's digests and each `source_sections` heading at the pinned commit, reading the source that `filmkit supply`, the one step that reaches the network, fetched at the manifest's commit, and refusing when it is absent; a source-only supply, without the speech models, runs on hosted CI before the proof; `FILM_SOURCE_CHECKOUT` is withdrawn | the source move and the concept quotation, checked before narration, locally and on hosted runs                                                          | 2.7, 3.5, 3.6, then 4.3 |
   | binding an edition's reference recording, with its SHA-256 and its derivation                                                                                                                                                                                                                                                                                                         | the two shared voices in the casts                                                                                                                       | 7.1, then 7.2           |
   | the engine's rebuild guide (Git clones the tag; the film's bootstrap and the verbs supply and rebuild it) with `filmkit verify --release <staged folder> --clean-clone --report <file>`, which refuses a rebuild whose clone was not clean or held output from before its first run, and writes the report the film keeps                                                             | the rebuild that keeps 2.1.0's films while its page carries only the 1080p captioned ones (decision 11)                                                  | the workflow follow-up  |
   | `filmkit narrate` judging a take's caption cues against the language's rate, refusing a take whose cues read above it and taking its thought again (the engine's draft Change `refuse-a-take-whose-captions-read-too-fast`)                                                                                                                                                           | the English cues that no split at a phrase boundary brings inside the rate: 03.7, 04.2, 04.3 and 09.3 (decision 10)                                      | 2.8, then 7.3           |

   filmkit 0.39.0, released on 30 November 2026, carries the first five rows, by the Changes
   `cut-a-films-font-subsets`, `edit-from-an-approved-sheet` and `check-the-source-at-its-pin` (its
   Changelog), and 0.40.0, released the same day, carries the sixth and seventh, by the Changes
   `bind-a-reference-recording` and `rebuild-a-release-from-a-clean-clone`, a minor release because
   binding a reference recording changes the cast's form. Task 2.6 pins 0.40.0, and every task that
   waits on one of those seven rows waits on task 2.6 but tasks 6.1, 6.3, 6.5, 6.6, 6.7 and 6.8,
   which wait on task 2.1.1: 0.39.0 carries `filmkit edit --sheets` with the caption lines and
   readings it moves and `filmkit subset`, and the sixth and seventh rows touch nothing those tasks
   read, so the engine's maintainer decided on 30 November 2026 that the approved texts enter before
   0.40.0's release, and task 2.6 then re-pins to 0.40.0 and runs `filmkit check --read-only` again.
   0.41.0, released on 1 December 2026, carries the last row by the Change
   `refuse-a-take-whose-captions-read-too-fast` (its Changelog); task 2.8 pins it, and task 7.3
   waits on task 2.8.

   The one declared exception is the release-asset upload. D-8 gives the forges' release pages to
   ETHOS, whose page publishing, its R-12, has no version or date: G-1's record places it after
   ETHOS 0.2.0, not before 2 January 2027, and D-8's re-read of 28 November 2026 found that the
   kit's release-asset scripts therefore have no retirement date. Until R-12 is released, the kit
   (filmkit's ignored `build/runtime/work/kit/`) uploads a release's assets, as it did for 2.0.1, by
   the step `publish-assets` of its `tools/edition/edition.sh`, which runs `tools/ghrelease.sh` and
   `tools/ghparallel.sh` for GitHub, `tools/glpage.sh` and `tools/glassets.sh` for GitLab, and then
   `chain/carrier/supersede.py`, which takes a superseded page's films down. Owner: filmkit's
   maintainer. Removal: ETHOS's R-12 released, whose command then publishes the pages. The
   edition's building stays engine commands alone, and the pages of decision 11 stand from 2.1.0's
   publication.

4. **The approved texts enter by `filmkit edit`, from the bytes put to the owner.** Rests on: D-9,
   D-17 and D-11, and the films' rule that a change to an approved word goes back to the owner. The
   bytes, in this film's `build/evidence/next-edition/`:

   | Sheet                       | Owner's answer | File as put                                                           | SHA-256     |
   | --------------------------- | -------------- | --------------------------------------------------------------------- | ----------- |
   | Formal register, narration  | D-9            | `2026-11-21-formal-register/sheet-as-put-to-the-owner.md`             | `151dc48c…` |
   | Its whole thoughts and cues | D-9            | `2026-11-21-formal-register/proposal-2.md`                            | `37bbf1de…` |
   | Elegance, narration         | D-17           | `2026-11-21-elegance/elegance-sheet-as-put-to-the-owner.md`           | `8025cc08…` |
   | Texts outside the narration | D-11           | `2026-11-21-formal-register/other-texts-sheet-as-put-to-the-owner.md` | `fdbfae1c…` |

   The bytes `fdbfae1c…` include D-12's change to three rows of the essentials film and to the
   sheet's section 九; this film's rows are as D-11 approved them, since D-12 left the other rows
   unchanged. The three narration sheets together change 43 Chinese and 23 English thoughts: D-9 41
   and 16, D-17 10 and 12, of which 8 Chinese and 5 English are D-9's too.

   Chosen: `filmkit edit --sheets <table>` with the three sheets as put to the owner (decision 3),
   first with `--dry-run`, whose report's `derived` states the edits in the edits file's form; the
   derivation reads the sheets' rows alone and refuses an entry whose current text is not the
   script's or whose proposed text is not the sheet's bytes. `proposal-2.md` stays the list of cues
   and labels of task 6.7. The table is `build/evidence/next-edition/sheets.toml`, written in task
   6.1 in the form `filmkit edit --sheets` reads and kept with its report. The lane's note of 21
   November (`2026-11-21-formal-register/for-the-december-lane.md`, item 1) names
   `python -m filmkit.narration.script_edits`; 0.34.0 retired that module command, and
   `filmkit edit` is its verb; task 6.2 marks the note so. Not by hand: a hand edit cannot show that
   every word is the owner's. So the approved thoughts and this film's rows of D-11 in the scripts
   and the declaration enter by that run (task 6.3), and the same run carries the English caption
   lines over 03.4 and 03.7, those of 03.7 held to D-11's row, and the readings the edits move
   (tasks 6.4 and 6.5); the runtime wording enters by a second table (task 6.6). The picture's
   cues and labels are its code and follow the approved words in task 6.7, D-11's label rows among
   them, the label `还没推` → `还没推送` in `picture/film/scenes/p06/example.js` that the note also
   names. Applies to: tasks 6.1 to 6.7.

5. **The runtime follows the narration, and the synopses and player summaries name no runtime.**
   Rests on: D-34 as the owner replaced it on 23 November 2026: the runtime follows the settled
   narration, rounded up to a whole second, as filmkit 0.29.0 does, with no whole-minute rule; the
   scope sheet's section 六 (about 864 s in Chinese and 883 s in English, from first trial takes in
   which 23 and 24 thoughts were not yet final). Chosen: the requirement "Each edition meets the
   media contract", the review dimension `credits_and_deliverable_craft` ("a runtime that is a whole
   multiple of five minutes"), the prompt's "Each edition: exactly {duration} s" and its rejected
   pattern 9, and `CONTRIBUTING.md:18` state the derived runtime; the dimension asks "a runtime that
   follows the narration, in whole seconds". The first sentence of both synopses and both player
   summaries names no runtime, as the owner chose from the runtime wording sheet (D-89, 29 November
   2026): 「这部影片介绍 ETHOS。」 and "This film introduces ETHOS.", the rest of D-11's approved
   text unchanged; the length is stated only where the engine writes it from the built film (the
   player's byline, the language page and the transcript). It enters by decision 4's method. The
   declaration holds the player summaries, and until a later engine keys outputs by their inputs any
   edit of the declaration renders both pictures of each edition again (0.34.0), so the sentence is
   entered before the first render. The requirement "The
   runtime is fitted with designed pauses" is removed and "The runtime follows the narration" added
   in its place: the old requirement's one scenario, speech that cannot fill 900 seconds, has no
   case once the runtime follows the speech. Applies to: tasks 4.5, 5.1, 5.2, 6.6.
6. **The clarity floor holds for each soundtrack and each segment at 18.0 dB in both languages, and
   a single thought is recorded, not judged.** Rests on: the owner's standard of 17 November 2026
   (`2026-11-17-owner-clarity/standard.md`: 18.0 dB in both languages); D-79, which removed the line
   for a single thought and kept the soundtrack's and the segments'; filmkit, whose narration and
   sound gate judge no single thought where the film declares no `clarity_thought_margin_db`
   (`src/filmkit/narration/judgment.py:481`, `src/filmkit/soundtrack/gates.py:90-92` at `v0.37.1`),
   and whose review measurement judges a thought only by a declared line since
   `judge-a-thought-only-by-a-declared-line`, which 0.40.0 carries and task 2.6 pins (before it,
   `review/clarity.py:162-166` and `:200-217` mark each thought against the floor and list those
   below, as round 21's measurements do, and at `v0.39.0` `review/clarity.py:215` still lists them
   as `thoughts_below_floor`). Chosen:
   `clarity_minimum_db` en 18.0 beside zh 18.0, no margin and no exceptions. Rejected pattern 4 of
   the prompt ends in the one sentence the owner chose on its own sheet, item D-91: "The floor
   holds for the whole soundtrack and for each segment." The sentence
   that judges a short thought and the sentence that judges a thought against the floor less 1.0 dB
   go with the one between them. The choice amends the sentence of the standard of 17 November,
   which returned a change of it to the owner. Task 5.2 writes the sentence, and the first review
   round (task 9.3) waits on it and on `judge-a-thought-only-by-a-declared-line`, so that the
   measurements the reviewers read mark no single thought against the floor.
   D-22, D-30 and D-79 replaced the three items that the note of 17 November lists as owed (voice C,
   `clarity_thought_margin_db = 0` and its sentence for each single thought); the note is history.
   Applies to: tasks 2.6, 5.1, 5.2, 7.3, 9.3.
7. **Both editions speak from the two shared voices, narrated anew, and each cast records its
   derivation in the fused DDWG film's form.** Rests on: C-7 (one Chinese and one English voice for
   every film), D-21 and D-24 (`zh-direct-55849`, the search for a lower voice stopped), D-30 and
   D-31 (the English reference made of the released voice's take 03.1, its timbre accepted by ear),
   filmkit 0.23.1 (every take narrated anew). The recordings: `zh-direct-55849`, SHA-256
   `289d4486…`, an in-context rendition from the Chinese reference it replaces, `8b50cf9a…`, and
   the English take 03.1, SHA-256 `d0dc2a65…`, kept in filmkit's
   `build/evidence/faster-films-less-by-hand/edition-trial-0-26-0/`. Chosen: each cast cites
   `assets/audio/narrator-identity.wav` as its identity recording and records each step; the English
   reference's first step, the released English reference spoken in the identity's voice, has no
   recorded request in this film or its sister films, so that step is recorded by the recording it
   made (`a763e48e…`) and where it was approved. Each cast binds its voice with the engine's
   binding (`bind-a-reference-recording`, its decision 4), which reads a chain from its keys alone,
   from the record of it that the films' maintainer wrote for both films: one JSON record an
   edition, read by a reader who did not write it. The Chinese record's last step states
   `zh-direct-55849`'s request and where it was approved, with `made_sha256` `289d4486…`, and the
   English steps state `made_sha256` `a763e48e…` and then `d0dc2a65…`. The film keeps the records'
   bytes in its evidence folder `build/evidence/next-edition/<date>-voice-records/`, `<date>` the
   day of the binding, with a `SHA256SUMS`, and the binding's report names each record's path and
   SHA-256, which equal those sums; the fused film binds the same record bytes in its own December
   lane, so both films carry the same bytes. Decided by the films' maintainer on 30 November 2026:
   the fused film has no lane open before task 7.1, its December edition standing in preview copies.
   Until that binding, the English cast's derivation holds that first step alone, as the
   maintainer's interim step of 29 November 2026: the recording it made, `made_sha256`
   `a763e48e…`, and where it was approved, as the reference of every English edition the film
   released, 1.0.0 to 2.0.1, which the release record `content/release.json` binds by that
   SHA-256. Its exit is task 7.1, whose binding replaces it. The narrator requirement asks every
   step's mode, text, seed and settings, which that step cannot give; the requirement is amended
   to that form. No retake is carried over. Applies to: tasks 3.2, 7.1, 7.2; the requirement "Both
   editions speak with one narrator".
8. **The review declaration asks the formal register and cites the one definition.** Rests on: C-4
   (the formal register, its standard R1 to R6 in the engine); C-6 (one definition of 信、达、雅 in
   the shared rules, cited and never reworded); filmkit 0.27.0 and 0.37.0, whose sample film shows
   the form: each level asks the first sentence of its item, what the levels asked stands in their
   dimensions, and the prompt judges each sentence at each level "by what the level asks and by the
   dimensions it holds, as the levels above state them"
   (`examples/sample-film/content/review/prompt.md:33`); D-13's scope, under which the declared
   review texts are not viewer text. Chosen: each level's `asks` is the first sentence of its item
   of the definition's English text, word for word; `language_quality` asks formal standard written
   language where it asked "plain spoken language a person would say", and the 雅 level no longer
   asks "plain spoken words". Each other clause of the levels' present `asks` moves to a dimension
   of its level. Under 信: the statements' conditions, modality and scope, and both editions saying
   the same things in the same order with the picture naming what the voice says, to
   `subject_and_faithfulness`; each concept's rendering and one name and the Chinese number of a
   Latin term to `concept_fidelity`; names and readings to `pronunciation`. Under 达: first hearing,
   a clear subject, familiar collocations, terms explained at first use and an argument that moves
   step by step and returns to its opening to `narrative_and_clarity`; thought groups with no pause
   inside a phrase and no swallowed ending to `narration_performance`; the picture showing what is
   said as it is said to `sound_picture_continuity`; the player, transcript and files to
   `credits_and_deliverable_craft`. Under 雅: Chinese that is not a translation of the English and
   no machine tells to `language_quality`; a clear, warm voice to `voice_quality`; movement that
   eases in and out and never halts, sets off, pops, jumps or races outside a stage cut to
   `visual_explanation_and_motion`; aligned, even and tidy text and balanced frames to
   `composition_and_typography`; one palette to `visual_aesthetics_and_color`. The prompt's "Every
   sentence" line takes the sample's words in place of "is it true to the source, understood the
   first time it is heard, and what a fluent speaker would say?" (`content/review/prompt.md:69`). No
   viewer's word changes, so these go to no sheet. Applies to: tasks 5.1, 5.2.
9. **The picture is drawn on the native canvas; its cues follow the words before narration and its
   stages are recomposed after the owner has heard the narration.** Rests on: D-1 (the December
   editions use the engine's native picture); filmkit 0.30.0, under which narration refuses a script
   that does not mark an anchor its picture reads, and a film that marks no anchor keeps its
   scripts', timelines' and pictures' bytes; the requirement "The user's listening precedes the
   picture". Chosen: the cues and labels that quote approved words are text work and come before
   narration (task 6.7). At `65a7519` no file under `picture/` reads a script's anchor, so no anchor
   is marked; `filmkit check` asks whether the picture reads one its script does not mark
   (`picture_reads`, `src/filmkit/check.py:14-17`). Recomposition for the picture gate (balance on
   content, the detail audit, the pace limit of 450 px/s, row gaps) comes after the owner's
   acceptance of both narrations (tasks 7.4, 8.1). The Chinese still run of 2.0.1 over
   「目标和标准要改……不能为了让结果通过，就悄悄放宽。」 gets a change of picture on a word inside it (the finding of 18
   November, `2026-11-18-still-run/`). Picture names were cut or shaped to keep clear of the
   caption, under review round 4's rule that a label restates no clause the caption shows and under
   the engine's refusal of a caption cue echoed by a label; D-87 removes the premise, and filmkit's
   Change `let-a-caption-follow-the-speech` removes the refusal in 0.37.1, the least release the
   lane pins. A sweep of the commits that made those cuts finds 30 places whose names lost the
   narration's words, or took others, where the drawing does not carry them; one sheet put them to
   the owner with a recommendation
   (`build/evidence/next-edition/2026-12-01-names-cut-for-captions/`), and he chose, on 1 December
   2026, to write all 30 in full as its rows give them. By thought and edition: cut
   to pass the refusal, 03.6's conditions (both, the Chinese gaining a name for the sentence's end),
   06.2's qualifier (both) and 06.5's view (both); cut short of the narration's sense, 02.5 (both),
   04.2's request (Chinese), 06.5's change (both), 07.3's key (both), 08.3's three notes (both),
   08.5's first push (both), 08.8's inference (Chinese) and remedy (both), 08.9's boundary (both)
   and 09.4's origin and point (both); words one edition lost while the other says them, 03.6's code
   (Chinese), 04.3's summary (Chinese), 07.1's check (English), 07.2's finder (both), 07.4's
   qualifier and delivered rows (English), 08.4's work, 08.6's version and 08.7's clock (English),
   09.2's first row (English) and predicate (Chinese), and 09.4's passages and boundary (Chinese);
   no longer the narration's words, 04.3's line (English), 04.4's fields (both) and 08.9's waiting
   lane (both). The moment of 04.5's summary (`p04/accounting.js`) keeps its words and its time.
   Each place draws the narration's words as the sheet's row gives them, with the stages'
   recomposition after the owner's acceptance of both narrations (task 8.1); a place whose words do
   not fit, or that the picture gate would refuse, keeps its current words and goes back to him as
   its own row. Four of the fuller English names take a wrapping exception, each with the lines the
   sheet gives it: 02.5's name, 08.3's Change note and 09.4's origin where they do not fit one line,
   and 07.2's two parts. The owner granted these four with his answer; the lane declares them under
   `[picture.wrapping]` only where a frame paints them, and a further place the picture gate would
   refuse goes to him before any exception is declared. Applies to: tasks 6.7, 8.1 to 8.3.
10. **Every review note is repaired.** Rests on: C-14 (the owner wants no blemish, every fault
    repaired in full); C-5 (a fault of the source is repaired at the source first, and the film
    follows); the review records of release 2.0.1, which hold zh-R21-01 to zh-R21-03 and EN-R21-01
    to EN-R21-06, the first of each carrying round 20's zh-R20-01 and EN-R20-03 (names that travel
    under speech); D-2, under which the reviewers' listening lists of round 21 bring no change.
    Chosen: a note is fixed in the edition, at its cause; a note whose cause is the source's goes to
    the source's owner first, and the edition follows the fixed source. The rule holds for round
    21's notes, through task 8.4, and for each later round's, through task 9.3. The repairs:
    zh-R21-01 and EN-R21-03, each stage seated once from its cut by `picture/film/framing/standing.js`,
    a move made only in a thought pause and under 96 px, so no shown name travels 100 px or more under
    speech outside the places this decision names: 57 Chinese and 62 English glides of 100 px or
    more under speech in round 2's bundle, the base's counts, none added, none longer, four back to
    their base length and six shorter; the largest are the places this decision names (02.2's person
    805 px, 02's index about 424 px each way, 06.1's pipeline name 456 Chinese and 524 English,
    English 04.3's names 433), the rest the stages' own glides between centred states; zh-R21-02, filmkit 0.37.0 (words after an
    inserted pause move with their voice); zh-R21-03 and EN-R21-05 ask for none, and the flows keep
    their eased rest at each thought's end, their clocks yielding to the glide that carries them;
    EN-R21-01, decision 6, which judges no single thought; EN-R21-02, task 7.3; EN-R21-04, 02's index
    of the problem's three parts returning to full ink on 02.6's first words; EN-R21-06, 02.3's chain
    keeping its names until "summary". EN-R21-02's fast caption cues are re-split at a phrase boundary
    or, where no such split brings a cue inside the rate, taken again more calmly, with no rate
    exception; the English narration on 0.40.0 had five fast cues of its own under the same rule: the
    cue in 08.8 splits into two cues inside the rate, and 03.7, 04.2, 04.3 and 09.3 wait on calmer
    takes from the release task 2.8 pins. A phrase boundary is a break between two clauses or between
    a clause's parts (its subject, its verb with the words the verb requires, an adjunct), never
    between a word and a phrase it requires: "correct a value | more than once" breaks before an
    adjunct; "connecting a system | to it" parts a verb from its complement. The engine's English
    grammar reads a break before an adjunct as inside a phrase; authored lines are held to the caption
    rules alone, which accept it. The seven notes the 2.0.1 Change declared (its decision 13) are its
    history. Applies to: tasks 2.8, 7.3, 8.4, 9.3.
11. **The release record names every film, and a release page carries the record and the current
    edition's two 1080p captioned films.** Rests on: the owner's rule of 16 November 2026 for both
    forges (each page carries the release's record; the current edition's page also each edition's
    1080p captioned film; a superseded page loses its films; what keeps a release's films is a
    clean-clone rebuild of it), applied to the pages of 2.0.1 on 16 and 17 November. The README, the
    contributing guide and the publication requirement still say that all four films of each edition
    are published. Chosen: the requirement is amended; the guides follow; 2.0.1's page loses its two
    films when this edition is published, since its clean-clone rebuild passed on 17 November 2026
    (`build/evidence/reproduction/v2.0.1-clean-clone/`). The pages are published by decision 3's
    one declared exception until ETHOS's R-12 is released, and the rebuild follows the engine's
    rebuild guide, which 0.40.0 carries (decision 3). Each rebuild's report is kept on the rebuilt
    release's page beside its record, on both forges, 2.0.1's `report.json` among them, since a
    local `build/` tree is no permanent archive. Applies to: task 4.5; the requirements of
    `film-publication`; the workflow follow-up.
12. **The delivery goes to the film's delivery folder.** Rests on: the owner's words of 17 November
    2026, relayed, that the films' folders leave iCloud, and his own of the same day, that a host's
    path is not hard-coded and this host's films belong below `~/Movies`; filmkit 0.23.0, whose
    delivery fills `delivery_folder` below the host's videos folder, `~/Movies` on macOS. Chosen:
    `delivery_folder = "ethos-introduction-film"`; the requirement "The delivery reads back from
    Documents" is renamed and restated. Applies to: tasks 3.2, 9.4.
13. **Windows leaves the uv lock and the OpenSpec template comment.** Rests on: the owner's ruling
    of 25 November 2026 that removes Windows from every governed repository in every respect,
    relayed by ETHOS's governance (C-11); filmkit 0.34.1, which removed both from the engine. D-85
    took the ETHOS pin's Windows rows and the old runner labels out of the films in the beta.12
    rebind; its recorded scope of 28 November 2026 left these two places out, for each film's
    edition. At `65a7519` the lock holds 155 Windows wheels and three `sys_platform == 'win32'`
    markers, and the template's commented example names Windows. Chosen:
    `environments = ["sys_platform != 'win32'"]` under `[tool.uv]`, as filmkit declares it, and the
    template's commented example removed, since this lane relocks uv anyway. Applies to: task 2.4.
14. **The gate providers are named by catalog ID.** Rests on: the beta.12 rebind's decision 4, which
    left the rename to a later Change and has each proof note `gate_provider_legacy_name`; filmkit
    0.36.0's names (`provider.code-static`, `provider.code-behavior`, `provider.source-integrity`).
    Chosen: renamed in task 4.6, after task 4.2 has rewritten `system/gates.toml` for the verbs,
    provided the rename changes no gate's verdict; filmkit 0.36.0 made the same rename on
    0.2.0-beta.12, which resolves both names. If a verdict differs, the legacy names stay and this
    decision records why.
15. **The edition is 2.1.0.** Rests on: the film's releases, where 2.0.0 made a new film and 2.0.1
    repaired its notes. This edition keeps the argument, chapters, narrator identity and visual
    system and changes the words, the voices, the sources and the runtime. Applies to: task 9.1.
16. **The pace requirement holds each pause to the script's declared pause policy, as the engine
    designs it.** Rests on: each script's declared policy (Chinese thought pause 1.22 s in 1.13 to
    1.55 s, paragraph 2.1 s, chapter 2.15 s; English thought 1.61 s in 1.25 to 2.2 s); the engine's
    assembly, which designs each statement pause within the declared thought range, keeping their
    mean at the declared one, longer only where the boundary ratio or the coda pause asks it
    (`src/filmkit/soundtrack/pauses.py:60-161`), each paragraph gap within the declared paragraph
    range and each opening and chapter gap at its declared pause (`:172-191`), shares the runtime's
    rounding among the gaps up to the top of each range (`:437-446`), refuses a design that cannot
    keep the declared mean, and records each designed pause and gap in its receipt
    (`src/filmkit/soundtrack/assembly.py:449`, `:552`); its sound gate judges no pause
    (`src/filmkit/soundtrack/gates.py:18-20`). The requirement's figures of 0.8, 1.6 and 2.6 s, and
    its fit of the total to a runtime by no more than a fifth either way, are the maintainer's
    earlier design under the owner's delegation of 2 November 2026
    (`openspec/changes/archive/2026-11-13-tell-ethos-from-its-essence/design.md:78`), not the
    owner's words; the fit has no case once the runtime follows the narration (decision 5). Chosen
    by the maintainer under D-28: the requirement and task 7.3 judge each pause as the assembly
    designs it from the declared policy, and keep native articulation and no time-stretching.
    Applies to: task 7.3; the requirement "The narration keeps an unhurried pace".
17. **The film's tests leave the release comparison to `filmkit verify --release` and hold the
    format policy to the declaration's film-bound sources; `film-reproduction` states the
    comparison as the pinned engine makes it.** Rests on: the film's test that its film-bound
    sources hold the bytes the release record states, which holds only from a release
    to the next edition's first change of a source: it failed through the 2.0.0 lane, and in this
    one from task 2.2 on, since `content/release.json` stays 2.0.1's record until
    `filmkit release` writes 2.1.0's; `filmkit verify --release`, which refuses a comparison when
    a film-bound source differs from the record (`src/filmkit/delivery/reproduction.py:1-8` at
    `v0.39.0`), run by the gate `film-reproduction` (task 4.2); and the declaration's
    `[release] sources`, the film-bound sources `filmkit release` records
    (`src/filmkit/film.py:555-559` at `v0.39.0`), which task 3.3 declares. Chosen by the
    maintainer on 29 November 2026: one owner for the release comparison,
    `filmkit verify --release`, so the film's own test of it is deleted; the declaration as the
    one source of the film-bound sources, to which a test holds the format policy's increment
    `film-media-bound-sources`, selected by its `id`, since the policy's increment
    `engine-written-sources` leaves each edition's readings and the release record, which are no
    film-bound sources, to the engine, as filmkit 0.41.0's film layout declares them (task 2.8);
    and a test that `filmkit.api.release()` reads the record at `content/release.json`,
    where filmkit 0.39.0 keeps it (decision 2). Chosen by the maintainer on 30 November 2026:
    `film-reproduction` states the comparison as filmkit 0.40.0 makes it, since the engine's
    changes are filmkit's, a non-goal of this Change, and no command holds the film's earlier
    standard: the release record states each film's FFmpeg and each drawn UHD picture's
    drawn-frame digest; a film rebuilt by another FFmpeg is compared before encoding, its audio
    through the soundtrack's recorded bytes and a drawn picture through its digest; a rebuilt
    film that holds its released bytes is not decoded; and the comparison reads from the folder
    it is given the release's whole set, of which decision 11's release page carries only part
    (`src/filmkit/delivery/reproduction.py:18-24`, `:263-280`, `:456-515` and `:668-675` at
    `v0.40.0`). Applies to: tasks 3.3, 4.4, 4.7.

## Risks / Trade-offs

- [An approved thought does not narrate cleanly: a late onset, a unit that differs by reading] → a
  retake by the engine's convergence or audition first; where the recognizer alone hears other
  words in every candidate, the owner's hearing of one take (`[[narration.heard]]`, line `units`);
  a wording only on the owner's word for the exact text.
- [The runtime estimates rest on first trial takes] → the assembly derives the runtime, and only the
  engine writes it, from the built film; the synopses and player summaries name no figure (D-89).
- [The owner's answers (rejected pattern 4, both narrations) arrive late] → each is asked as soon
  as its input stands; the first render waits only on the narrations and on task 6.6, which enters
  the answered runtime; a later edit of the declaration renders both pictures of each edition again.
- [About 150 cue or label changes of D-9's sheet, and those of D-17's, follow the new words, and the
  balance and detail audits may refuse stages that 2.0.1 passed] → the cues are checked on
  timelines derived from the scripts before narration; the audits run before any render.
- [A later release asks more] → tasks 2.1 and 2.6 read its notes into decision 2 before any edit.
- [A release that a task waits on (decision 3) comes late] → the tasks that do not wait on it go on,
  and the edition's render waits for it.
- [A thought that task 7.3 takes again more calmly has no take whose caption cues read inside the
  rate, which the engine's draft names not narratable as written] → the film admits no rate
  exception, so that thought's wording goes to the owner as one sheet with a recommendation; the
  English sound gate waits on that one answer, and every task that does not wait on the English
  sound gate goes on.
- [filmkit moves to Python 3.14 while this lane is open (C-13)] → the film's supply moves in a
  Change of its own, not in this lane; so it came: `dev`'s `python-314` on 9 December 2026 (task 2.11).
- [ETHOS's page publishing, its R-12, comes after ETHOS 0.2.0 and not before 2 January 2027 (G-1's
  record)] → the kit's release-asset upload publishes 2.1.0's pages, decision 3's one declared
  exception, owned by filmkit's maintainer and removed when R-12 is released.
- [A review round brings new notes, as each round of 2.0.1 did] → each is repaired before release
  by decision 10's rule, at the cost of a further build and review round.

## Migration Plan

Read the latest tag and record the scope; pin the engine and its supply; move the files, then
rewrite the declaration, tasks, gates, tests and guides; re-pin the engine as the commands of
decision 3 are released, supply the source on hosted CI and move the sources; apply the approved
texts, the cues and the readings; bind the voices and narrate; assemble and pass the sound gate;
hear the narrations; recompose and audit the picture; build, review, deliver and record the
release; publish its pages with the kit's upload until ETHOS's R-12. To roll back before the tag,
the lane is abandoned and 2.0.1 stays current. After the tag, 2.0.1's films are rebuilt from its
tag, which its clean-clone rebuild has proven.

## Open Questions

- Both narrations settled on 0.40.0 and count 866 s in Chinese and 883 s in English (task 7.2); the
  English calmer takes of task 7.3 can still change the English count.
- On 0.40.0 the English sound gate measured the soundtrack at 20.0 dB and its nine segments at 19.28
  to 20.21 dB; whether the calmer takes of task 7.3 keep each at 18.0 dB or more is measured when
  they are taken.
- Whether ETHOS's S14 and S22 change the contract before the edition is released.
