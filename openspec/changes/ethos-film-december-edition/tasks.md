Every command named here is light, except those the engine's plan classes heavy, the narration, the
renders and packaging among them, and the full proof at the archived head: each of those runs as the
child of a host ticket, `ethos host run --wait <seconds> --root <lane> -- <command>`, queued under
the host rules; a GitLab pipeline on the macOS guest's runners holds one such ticket until its
last job ends. Every build step is one of filmkit's verbs (a release's rebuild adds Git and the film's bootstrap, design decision 3), and no script of the maintainer's kit runs but its
release-asset upload, the one exception design decision 3 declares; a step that no command carries
yet waits on the release that carries it. Tasks 1.1, 1.2, 3.5 and 3.6 carry the scope sheet as the
owner approved it, item D-88 of the maintainer's record of the owner's words (design decision 1),
and task 6.6 the runtime wording as he chose it, item D-89 (design decision 5). Each task states
what it waits on. No approved word changes without the owner's word on the exact text.

## 1. Scope

- [x] 1.1 Read ETHOS's release tags when the lane opens. Done when design decision 1 names the
      latest tag and its commit, and, where that tag is later than `v0.2.0-beta.12`, its changes to
      the 17 cited documents and to every quotation of `content/concepts.toml` are read and any new
      row has gone to the owner as one scope sheet, tasks 3.5 and 3.6 waiting for his answer. Read
      on 30 November 2026, a day after the lane opened, ETHOS's latest tag is `v0.2.0-beta.12` at
      `cdb51d4`, the tag and commit design decision 1 names; no later tag stands, so no new row went
      to the owner.
- [x] 1.2 Record the scope sheet as put and the owner's answer in
      `build/evidence/next-edition/2026-11-29-scope/`: the sheet and `owner-approval.md`, which
      states D-88's words and the owner's confirmation that they approve the sheet as put. Done when
      the recorded sheet's SHA-256 equals the bytes sent to the owner. The sheet and
      `owner-approval.md` stand in that folder with a `SHA256SUMS`; the sheet's SHA-256 is
      `4ca512e5…`, the digest design decision 1 recorded on 29 November 2026 for the sheet as sent.

## 2. Engine and supply

- [x] 2.1 Pin filmkit's latest release, 0.37.1 or later, in `pyproject.toml` and lock it under the
      repository's release age, and add the adoption notes of 0.37.1 and each later release to
      design decision 2's table. Done when `uv.lock` pins the tag's commit,
      `mise run check:dependencies` passes and the table names every release from 0.23.0 to the
      pinned one. `uv.lock` pins `v0.38.0` at `813c056`, with ten packages held at its record
      (design decision 2); the dependency check passes, and the table names 0.23.0 to 0.38.0.
  - [x] 2.1.1 Pin filmkit 0.39.0 in place of 0.38.0, whose release record at the film's root
        ETHOS's lane prewrite refuses (`repository_paradigm_root_catalog`), as the pin until
        task 2.6 (design decision 2); drop the constraints held at 0.38.0's record; move Vale,
        `@napi-rs/canvas`, `puppeteer-core` and `@puppeteer/browsers` to 0.39.0's record; and
        lock again. Done when `uv.lock` pins `v0.39.0` at `b0e9eb9` with every package of the
        engine's runtime at its record, `mise run check:dependencies` passes and the table
        names 0.39.0. `uv.lock` pins `b0e9eb9` and holds all 51 packages of the record at its
        versions; Vale 3.29.0, @napi-rs/canvas 1.2.1, puppeteer-core 25.19.0 and
        @puppeteer/browsers 3.3.0 are pinned and locked; the dependency check passes.
- [x] 2.2 Bring `package.json` and `picture/index.html` to the native canvas: `hyperframes`, `gsap`
      and the `undici` override out; `@napi-rs/canvas`, `puppeteer-core` and `@puppeteer/browsers`
      at the versions the engine's `package.json` names; the timeline library's script, timeline
      block and clip attributes out of the template; `data-duration` once, on the film element; the
      template's root `<html lang="und">` (0.31.0); each `@font-face` rule of `picture/film.css` in
      the one form the engine's face reader takes. Done when `npm ls --all --include=dev` passes on
      the new lock and `filmkit check --read-only` names no package or template text; the faces are
      first read by task 8.1's audit (design decision 2). `npm ls` passes; the lock holds the three
      packages at 0.38.0's versions and integrity, and the check names no npm package, Python lock
      or template text. The engine's face reader reads the four rules of `picture/film.css` as they
      stand and binds each to a declared font.
- [x] 2.3 Pin Vale at the version of the engine's record (3.27.0 at 0.37.0) under `[tools]` of
      `.config/mise/config.toml` as `"github:vale-cli/vale"`, and lock it with native `mise lock`.
      Done when `mise run check:dependencies` passes and the register check reports that version.
      The pin and lock hold 3.29.0, 0.39.0's record (task 2.1.1), and the dependency check passes.
      The Vale on the Mise path answers 3.29.0, and the register check, which refuses any other,
      ran on it once the declaration loaded (task 3.2): its 23 findings are the film's forms.
- [x] 2.4 Declare `environments = ["sys_platform != 'win32'"]` under `[tool.uv]` of
      `pyproject.toml` and relock, and remove the commented example from `openspec/config.yaml`
      (design decision 13). Done when
      `git grep -n -E "win32\.whl|win_amd64\.whl|win_arm64\.whl|sys_platform == 'win32'" -- uv.lock`
      and `git grep -n Windows -- openspec/config.yaml` print nothing, and
      `mise run check:dependencies` passes. Both print nothing: the lock lost 174 Windows wheels,
      three markers and colorama; the dependency check passes.
- [x] 2.5 Run `filmkit supply`. Done when it reports the browser build, the CMUdict and the speech
      models at their pinned digests below `build/runtime/tool-cache/`. On 0.38.0 it reported
      Chrome Headless Shell 152.0.7977.30, CMUdict at `74790861` and the three speech models at
      their pinned revisions; the pin of task 2.1.1 asks Chrome Headless Shell 158.0.8127.88 and
      the source at the manifest's commit, so the supply runs again. On 0.39.0 at `52a50a0` it
      reported the source at `ea72a93` (17 documents), Chrome Headless Shell 158.0.8127.88,
      CMUdict at `74790861` (kept), the three speech models at their pinned revisions and no font,
      the head declaring none; its report is
      `build/evidence/next-edition/supply-task-2.5-52a50a0.log` (SHA-256 `120896bb…`).
- [x] 2.6 Pin, as task 2.1 does, the filmkit release that carries the first seven rows of design
      decision 3's table (0.40.0), add its notes and those of each release since task 2.1's pin to
      design decision 2's table, and carry each ask in the task its row names, then run
      `filmkit check --read-only` again on the texts that tasks 6.1 to 6.8 entered on 0.39.0
      (design decision 3). Done when `uv.lock` pins that tag's commit,
      `mise run check:dependencies` passes, that check passes each question it passed on 0.39.0,
      and the table names every release to it, each ask with its task. `uv.lock` pins `v0.40.0` at
      `fd7388b`, whose record of what it was released on is 0.39.0's, so no other pin moved; the
      dependency check passes, and the table names 0.40.0, each ask with its task. The check passed
      all twelve questions on 0.39.0 at `674a96c` and passes the same twelve on 0.40.0, once task
      6.5 removed the key `leads`; its new question `references` refuses both casts until task 7.1.
      Both verdicts are in `build/evidence/next-edition/2026-11-30-filmkit-0.40.0/`.
- [x] 2.7 Run the source-only `filmkit supply` of the release task 2.6 pins on hosted CI before the
      proof (design decision 3): add it after `mise run bootstrap` to `supply.checks.github` and
      `supply.checks.gitlab` of `.config/ci/verification.toml`, from which ETHOS compiles
      `.github/workflows/ci.yml` and `.gitlab-ci.yml`; preview both with `ethos lane project --json`
      and apply that patch with `--patch <file> --apply --authorize --expect-head <head>`; and
      restate the comment of `.config/ci/pipeline.cue` for the source the hosted run supplies. Done
      when `ethos lane project --check` reports no drift, both CI files run the supply before
      `ethos prove --host --execute --full`, and a hosted run of each forge on the lane's head,
      published as its proposal ref, shows the supply step passing before the proof; waits on task
      2.6 and on task 4.2 (`4eda884` states why). At `0448cd4` both CI files, as ETHOS projects
      them, run the supply after the bootstrap, and `ethos lane project --check` reports no drift.
      Published as `proposal/20261129-ethos-film-december-edition`, that head passed on both forges:
      in GitHub's run 46389638403 and GitLab's pipeline 19627 the supply passed after
      `mise run bootstrap` and before the full proof, reporting ETHOS's source at `ea72a93` with 17
      documents (`build/evidence/next-edition/2026-11-30-hosted-supply-runs/`).
- [x] 2.8 Pin, as task 2.6 does, the filmkit release that carries the Change
      `refuse-a-take-whose-captions-read-too-fast` (planned as 0.41.0), the last row of design
      decision 3's table, add its notes and those of each release since 0.40.0 to design decision
      2's table with each ask's task, and run `filmkit check --read-only` again (design decision
      10). Done when `uv.lock` pins that tag's commit, the release's Changelog names the caption
      rate among the lines by which `filmkit narrate` judges a take, `mise run check:dependencies`
      passes, the check passes each question it passed on 0.40.0, and the table names every release
      to it, each ask with its task; waits on that release. `uv.lock` pins `v0.41.0` at `792be19`,
      whose record of what it was released on is 0.40.0's, so no other pin moved; its Changelog
      names `rate`, after `clarity`, the ninth line by which `filmkit narrate` judges a take; the
      dependency check passes, and the table names 0.41.0, the one release since 0.40.0, each ask
      with its task. The supply checks, both CI files as ETHOS projects them, the comments and the
      guides name `filmkit supply source`, which places the pinned source, and
      `ethos lane project --check` reports no drift; the format policy's increment
      `engine-written-sources` holds each edition's readings and the release record, validated by
      `film-sources` (design decision 17). On 0.41.0 the check passes the thirteen questions it
      passed on 0.40.0 at `413959f`, the twelve of task 2.6's record among them, and its two new
      ones: `captions` names none of the 45 English caption terms, the Chinese edition declaring
      none, and `written` none of the seven sources the engine writes
      (`build/evidence/next-edition/2026-12-01-filmkit-0.41.0/`).
- [x] 2.9 Pin, as task 2.8 does, filmkit 0.42.0, whose narration refuses a take that the voice model
      runs on after its last word, where it makes a sound (the English 09.3 on disk, read with that
      segment's alignment); add its row to design decision 2's table with each ask's task; and adopt
      what its Changelog asks of a film: `filmkit edit --successors` removes each segment's declared
      `spoken_text`, which the engine derives from the text and the edition's pronunciation, and
      each line of the review prompt that names a place below `build/evidence` names its file, the
      places listed through `{outputs}`. Done when `uv.lock` pins that tag's commit,
      `mise run check:dependencies` passes, `filmkit check --read-only` passes each question it
      passed on 0.41.0 and names no declaration, and the table names 0.42.0 with each ask's task;
      waits on that release.
- [x] 2.10 Pin filmkit 0.43.0, add its row to design decision 2's table, and adopt what its Changelog
      asks: declare each word a `homophone` rule respells, remove the rule's `reading`, and supply
      `tokenizer` in both CI files. Done when `uv.lock` pins the tag's commit, the dependency check and
      `filmkit check --read-only` pass, and neither narration's dry run names a segment `generate`. Held: `uv.lock` pins `6f5b5fcd`, the tag's commit; `mise run check:dependencies` and `filmkit check --read-only` pass on 0.43.0; the three rules that respelled 行情, 去重 and 就当 declare their words, the last two with `dictionary_disagreement`; the dry runs carry the nine Chinese segments and reuse the nine English, none `generate`.
- [x] 2.11 Pin filmkit 0.46.0, take its record's packages, merge `dev`'s rebind to ETHOS
      0.2.0-beta.15 and its Python 3.14 floor, run the lane's own commands with `--python 3.14`,
      and add the releases 0.44.0 to 0.46.0 to design decision 2's table. Done when `uv.lock` pins
      the tag's commit, `mise run check:dependencies` and `filmkit check --read-only` pass, and
      neither narration on 0.46.0 makes a take anew. Held: `uv.lock` pins `6588f11d`, the tag's
      commit, with MLX 0.32.5 at the record; Vale 3.30.0, puppeteer-core 26.0.0 and
      @puppeteer/browsers 3.3.1 stand at the record; `mise run check:dependencies` and
      `filmkit check --read-only` pass; on 13 December 2026, `filmkit narrate --edition all` on
      0.46.0 carried every take of both editions, refused none and made none anew.

## 3. Layout, declaration and sources

- [x] 3.1 Move each edition's files to the places the engine derives, in one commit of `git mv`
      alone: the Chinese script and cast into `content/zh/`; the identity recording to
      `assets/audio/narrator-identity.wav`; each reference recording to
      `assets/audio/<code>/narration-reference.wav`; each cover to
      `assets/cover/ethos-cover-<code>.png`; the release record stays at `content/release.json`
      (design decision 2). Done when the commit's diff lists renames alone, each at 100 %
      similarity. Its diff lists five renames, each at 100 % similarity, and nothing else; the
      English reference and cover stood at their places.
- [x] 3.2 Split `content/voice-performance.json` into each edition's
      `content/<code>/pronunciation.json` and the declaration's `[pronunciation]`; move
      `content/review/readings.json` into each edition's `content/<code>/readings.json`; delete both
      `narration.md`; remove each key the engine withdrew or derives, `documents_folder` renamed
      `delivery_folder` among them; state `author` and `credits_duration = 3` once in the
      declaration. Done when `filmkit check --read-only` names no withdrawn key, no file at a former
      place and no missing file. `filmkit edit --successors` wrote the three keys 0.39.0 renames
      at their eight places, `delivery_folder`, `embedded_names` and the kind `name`. The check
      names none of the three, and the declaration loads: of its 27 findings, one is task 3.4's
      entry page, one asks for the source at the manifest's commit (task 2.5), 23 are the
      register's, which task 6.3's texts answer, and two ask for ETHOS's respelling as a term
      (task 6.5). The English cast's derivation holds the interim step of design decision 7, and
      the format policy's immutable carriers name each source at its new place, the two
      pronunciation parts among them.
- [x] 3.3 Declare `row = 1.5` in `[picture.spacing]`, the floor that 0.38.0 takes in place of
      `[picture] gate_row_gaps = true`, and `[release] sources` with the film-bound sources the
      release record lists, and restate the comment over `[picture] capture` for the native
      canvas. Done when `filmkit check --read-only` passes the declaration. The check names no
      fault of the declaration. `[release] sources` lists the record's 20 sources at their current
      places, less the two narration copies, which are gone, and with each edition's pronunciation
      in place of `content/voice-performance.json`: 19 sources, the format policy's immutable
      carriers.
- [x] 3.4 Give `content/index.html` the root `<html lang="mul">` and each edition's link in its own
      `lang`, in the declared order, each with its own edition's runtime. Done when
      `filmkit check --read-only` passes the entry page. The root alone changed: the links already
      stood in their own `lang`, Chinese then English, each with its own runtime's placeholder;
      the check names no fault of the page, and its declaration question none at all.
- [x] 3.5 Move `content/source-manifest.json` to the commit of the tag task 1.1 names
      (`cdb51d469930a57771d9729713b7ec979938ce50` for `v0.2.0-beta.12`), keeping its 17 members and
      renewing each member's SHA-256 at that commit. Done when `filmkit check --read-only`, after
      `filmkit supply` has fetched ETHOS at that commit, passes its source question and its verdict
      states that commit, 17 documents and the number of `source_sections` headings both scripts
      name, refusing none; waits on task 2.6, whose release carries that fetch and that check
      (design decision 3). The manifest names that commit, its 17 members kept and 13 of their
      digests renewed; after `filmkit supply --source-only` fetched ETHOS at that commit,
      `filmkit check --read-only` passes and states that commit, 17 documents and 41 section names,
      refusing none (`build/evidence/next-edition/2026-11-30-source-beta-12/`).
- [x] 3.6 Replace the `work-lane` concept's quotation by the first sentence of the glossary's Work
      Lane entry at the pinned commit and restate its essence by that definition, keeping both
      renderings. Done when the same check, on the same fetched source, passes its concept question
      and its verdict counts as many quotations as `content/concepts.toml` holds, refusing none, and
      no word of either edition's narration, captions or picture changes; waits on task 2.6. The
      quotation is the entry's first sentence and the essence restates that definition
      (`content/concepts.toml`); on the same fetched source the check passes its concept question
      with 23 quotations, as many as that file holds, refusing none, and the commit changes no file
      but the manifest, the concept contract and this list.

## 4. Build, gates, tests and guides

- [x] 4.1 Delete the tasks `film:supply`, `film:narrate`, `film:sound`, `film:picture`,
      `film:package`, `film:verify`, `film:build`, `film:deliver` and `film:compare`, keeping
      `bootstrap`, `check:dependencies`, `check` and `fix`. Done when `.config/mise/config.toml`
      names no `python -m filmkit` module and `mise tasks ls --no-global --hidden` lists those four
      tasks alone. The configuration names none, and the command lists those four alone;
      `README.md` and `CONTRIBUTING.md` name the deleted tasks until task 4.5.
- [x] 4.2 Change the gate `film-media` to `filmkit verify --technical-only` and `film-reproduction`
      to `filmkit verify --release`, and declare the gate `film-sources` as
      `filmkit check --read-only` outside the proof sets. Done when
      `ethos prove --readiness --execute --json` on the lane's head reports every declared gate
      resolved. The three gates are in. On the lane's head `d1d055a` the readiness run reports
      verdict `pass` with no required gap and no diagnostic: 10 gates run and passing, and
      `film-checks` and `native-behavior` left to the proof. It names none of the three gates the
      task changed, `film-media`, `film-reproduction` and `film-sources`, which stand outside the
      proof sets; its pass with no required gap is read as the registry, those three among it,
      resolving.
- [x] 4.3 Add `film-sources` to the proof sets `default` and `full`, and restate the comment over
      `[proof_sets]` in `system/gates.toml` for the source a hosted run supplies. Done when both
      sets list it and `ethos prove --execute --gate film-sources --expect-head <head> --json`
      passes on the lane's head, its check reading the fetched source with every digest, heading and
      quotation of tasks 3.5 and 3.6 checked; waits on tasks 2.7, 3.5, 3.6 and 7.1. The hosted runs
      are read with the proposal, after the archive (workflow follow-up). Both sets list it from
      `bb8ea8a`. At that head, after `filmkit supply --source-only` placed the source at `cdb51d4`,
      `film-sources` passed in one focused proof with the three provider gates
      (`ethos prove --execute --gate film-sources --gate native-static --gate native-behavior --gate source-integrity --expect-head <head> --json`),
      and at `338bd47` `filmkit check --read-only` reads that source's 17 documents, 41 section
      names and 23 quotations (`build/evidence/next-edition/2026-11-30-gates-4-3-4-6/`).
- [x] 4.4 Rewrite the film's tests on the engine's test surface: delete the narration-mirror test
      and the dimension `narration-mirrors` of the gate `film-checks`, import only `filmkit.api` and
      its test entry, delete the test of the removed timeline library, and read the release record
      at `content/release.json`, holding the format policy's carriers to `[release] sources` and
      leaving the comparison with the record to `filmkit verify --release` (design decision 17);
      pass each edition's code to `typeset(text, code)`. Done when `mise run check` passes and
      `system/gates.toml` names no `narration-mirrors`. `mise run check` passes at `52a50a0`: 26 of
      26 Node tests, 11 Python tests, Prettier and the dependency check; `system/gates.toml` names
      no `narration-mirrors`.
- [x] 4.5 Bring `README.md`, `CONTRIBUTING.md` and `NOTICE` to the edition: the runtime that follows
      the narration, FFmpeg with libx264, the verbs, the delivery folder, the native canvas, the
      release pages of design decision 11 in place of the sentence that all four films of each
      edition are published, and the paths task 3.1 moved. Done when `npm run format:markdown:check`
      passes and
      `git grep -n -E "900 seconds|VideoToolbox|Documents folder|film:[a-z]|software rasterizer|All four films" -- README.md CONTRIBUTING.md NOTICE`
      prints nothing. With the three files brought to the edition, Prettier reports every matched
      file in its style and the `git grep` prints no line.
- [x] 4.6 Name the three provider gates by their catalog IDs where that changes no gate's verdict
      (design decision 14). Done when each of the three gives the same verdict on the lane's head
      under its catalog ID as under its legacy name, each run by
      `ethos prove --execute --gate <id> --expect-head <head> --json`, with no
      `gate_provider_legacy_name` note, or, where one differs, the legacy names stay and design
      decision 14 says why. Each of the three passed under its legacy module path at `bb8ea8a` and
      under its catalog ID at `338bd47`, each head's three in one focused proof by that command with
      their `--gate` options together; under its legacy path each carried one
      `gate_provider_legacy_name` note naming that catalog ID, and under its catalog ID none carries
      a note or any other diagnostic (`build/evidence/next-edition/2026-11-30-gates-4-3-4-6/`).
- [x] 4.7 State `film-reproduction` as the pinned engine records a release and compares a rebuild,
      and as design decision 17 holds the film-bound sources, in the Change's delta
      `specs/film-reproduction/spec.md`, and list the capability among those the proposal
      modifies. Done when each requirement and scenario of the delta agrees with
      `src/filmkit/delivery/reproduction.py` and `release.py` at `v0.40.0`, those of the
      film-bound sources also with `tests/delivery/test_release.py` and the proof sets of
      `system/gates.toml`, and `openspec validate ethos-film-december-edition --strict` and
      `npm run format:markdown:check` pass; waits on tasks 2.6 and 4.4. Each requirement and
      scenario of the delta agreed with `reproduction.py` and `release.py` at `v0.40.0`, and those
      of the film-bound sources also with `tests/delivery/test_release.py`, which the gate
      `film-checks` of both proof sets runs. The delta's "rebuilt by" an FFmpeg agreed with the
      comparison, which takes the running FFmpeg for the rebuild's: `filmkit verify --release`
      compares only once `filmkit verify` has found every node fresh, and each encoding node's
      record pins its FFmpeg. The proposal lists `film-reproduction` among the capabilities it
      modifies. `openspec validate --strict` reported the Change valid, and Prettier reported every
      matched file in its style.

## 5. Review declaration and prompt

- [x] 5.1 In `content/film.toml`: the English clarity floor 18.0 beside the Chinese 18.0, with no
      `clarity_thought_margin_db` and a comment that cites D-79; `voice_quality` at 18 dB in both
      languages; `credits_and_deliverable_craft` asking a runtime that follows the narration, in
      whole seconds; `language_quality` asking formal standard written language; each level's `asks`
      the first sentence of its item of the one definition's English text, word for word, and each
      other clause of its present `asks` in the dimension design decision 8 names for it (design
      decisions 5, 6 and 8). Done when `filmkit check --read-only` finds nothing under any question
      but `references`, which task 7.1 answers,
      `git grep -n -E "17 dB|multiple of five minutes|plain spoken" -- content/film.toml` prints
      nothing, and each of those clauses stands in its dimension. Each level asks its item's first
      sentence, the same as the shared rules' English text, and each other clause of the levels
      stands in the dimension that decision 8 names; the grep prints nothing. The check finds
      nothing under its twelve other questions, and under `references` it refuses both casts.
- [x] 5.2 Reword `content/review/prompt.md`: cite `{register}`; `{editions}` and `{others}` in place
      of `{other}` and `{other_language}`; no edition's file named by path and no codes grouped in
      braces; "This edition" before `{duration}`; `player-check.json` as the players' readback; each
      edition's pronunciation in place of `content/voice-performance.json`; the "Every sentence"
      line judging each sentence "at each level by what the level asks and by the dimensions it
      holds, as the levels above state them" (design decision 8); rejected pattern 4 ending with the
      one sentence the owner chose, item D-91, "The floor holds for the whole soundtrack and for
      each segment." (design decision 6); rejected pattern 9 removed and the list renumbered. Done
      when `filmkit check --read-only` loads the prompt without a refusal and the prompt holds those
      sentences word for word. The check names no line of the prompt and no runtime line, and
      the prompt holds those sentences word for word; each field it cites is one that 0.38.0's
      round preparation fills.

## 6. Texts and cues

- [x] 6.1 Write the sheets table `build/evidence/next-edition/sheets.toml` in the form
      `filmkit edit --sheets` reads: the three sheets of design decision 4 with their SHA-256; D-9's
      tables 四 and 五 by edition; D-17's three tables, section 六's first cells under `places`, and
      its three quoted entries (Chinese 07.3, English 05.1 and 09.1); D-11's tables 六 and 七 with
      `places`, the English segment 03's caption row under `lines` and the label rows under `left`.
      Derive the edits from it by `filmkit edit --sheets <table> --dry-run`, which refuses an entry whose current text is not the
      script's or whose proposed text is not the sheet's bytes, and keep its report, whose `derived`
      states the edits in the edits file's form, in `build/evidence/next-edition/` as the record.
      Done when the dry run ends without a refusal and counts 43 Chinese and 23 English thoughts and
      this film's rows of D-11 in the scripts and the declaration, or design decision 4 states why a
      count differs; waits on task 2.1.1. The dry run ends without a refusal on the 91 rows of the
      three sheets: 43 Chinese thoughts in 9 segments and 23 English in 8; of D-11's 12 rows, 8
      enter the titles of segments 07 and 08, both synopses and both player summaries, the English
      segment 03's lines are held to their row and 3 labels are left to task 6.7. Its report is
      `build/evidence/next-edition/sheets-dry-run.json`.
- [x] 6.2 Add to item 1 of `2026-11-21-formal-register/for-the-december-lane.md` a dated line that
      its module command is retired and `filmkit edit` is its verb. Done when the note carries that
      line. Item 1 carries it, dated 30 November 2026: 0.34.0 retired the module command, and
      `filmkit edit` is its verb.
- [x] 6.3 Enter the approved texts by `filmkit edit --sheets <table>` with task 6.1's table,
      without `--dry-run`: the approved thoughts of both narrations, and this film's rows of D-11 in
      the scripts and the declaration: the titles of segments 07 and 08, and the synopses and player
      summaries as D-11's rows give them, the English row 播放页摘要第一句和第二句 entered whole.
      The same run carries the caption lines of task 6.4 and the moved readings of task 6.5. Done
      when the run reports the segments and fields task 6.1's dry run reported, each script holds
      every approved thought, each of those rows reads as the sheet's bytes, and
      `filmkit check --read-only` passes the concept and register questions; waits on task
      2.1.1, whose `filmkit edit` carries those fields (design decision 3). The run's report equals
      the dry run's but for `dry_run`; the scripts and the declaration hold the derived texts; the
      check names no concept or register finding, its 17 findings being task 6.5's readings. The
      run carried the English segment 03's six lines over 03.4 and 03.7, moved 18 English readings
      and released the retakes of the changed thoughts.
- [x] 6.4 Read the English segment 03's caption lines that task 6.3's run carried over the changed
      03.4 and 03.7, the five lines of 03.7 held to D-11's row under `lines`. Done when the
      assembly's check of authored lines accepts them and the lines of 03.7 equal D-11's row; waits
      on task 6.3, its done condition on task 7.3's assembly.
- [x] 6.5 Declare the readings the readings check proposes and remove those it names as never said;
      declare a term for each Latin name respelled in other letters, ETHOS's 「Eethos」 among them,
      with its spoken form, IPA and a reference occurrence in each edition; the analyst readings
      keyed by an offset that the edits move come with task 6.3's run. Done when
      `filmkit check --read-only` passes the readings, terms and listening plan; waits on task
      2.1.1, the moved readings on task 6.3. The Chinese part declares 分析 and 应当, which the check
      proposed, and drops the eight it named as never said; `[[narration.terms]]` declares ETHOS,
      spoken Eethos, IPA /ˈiːθɒs/, its reference the second occurrence of 03.7 in each edition; task
      6.3's run moved 18 English readings. On 0.39.0 the check passed every question it judges, the
      readings among them. On 0.40.0 it refused the English key `leads` at `04:1941`, an occurrence
      that the lexical target `leads` reads; the key is removed, and the engine derives that
      edition's readings the same, byte for byte, with it and without it (117 entries, SHA-256
      `5568b38f…`, both derivations in `build/evidence/next-edition/2026-11-30-filmkit-0.40.0/`).
- [x] 6.6 Record the runtime wording sheet with the owner's answer (D-89: the first sentence names
      no runtime) in `build/evidence/next-edition/2026-11-29-runtime-wording/`, and enter it into the
      first sentence of both synopses and both player summaries by `filmkit edit --sheets` with a
      second table: 「这部影片介绍 ETHOS。」 and "This film introduces ETHOS.". Done when the four
      sentences hold those words and the rest of each is D-11's approved text; waits on tasks 2.1.1
      and 6.3, and is ordered before the first render, task 9.2 (design decision 5). The sheet
      (`0ee6fc43…`) and `owner-approval.md` stand in that folder; the second table,
      `build/evidence/next-edition/sheets-runtime-wording.toml`, enters its two quoted entries, and
      each of the four texts differs from task 6.3's only in its first sentence, now those words.
- [x] 6.7 Bring the picture's cues, and its labels that quote changed words, to the approved words,
      as `proposal-2.md` lists them for D-9's sheet (about 150 cue or label changes) and the
      elegance proposals `2026-11-21-elegance/proposal.md` and `proposal-en.md` list them for
      D-17's, the fourth platform state that the approved 06.2 adds in both editions among them (a
      cue after "failed" and a place in `p06/example.js`); and set this film's four label rows of
      D-11 (`还没推送` in `picture/film/scenes/p06/example.js`; the English "Which to trust" in
      segment 07 and "Whether it can be trusted" twice in segment 09). Done when each label row
      reads as its sheet's bytes, the picture tests pass on the timelines the engine derives from
      the edited scripts, and `filmkit check --read-only` finds no anchor the picture reads unmarked
      (0.30.0); waits on task 2.1.1. 169 cues and labels in 28 modules follow the approved words,
      the four label rows among them, and 06.2's fourth platform takes its cue and its place in both
      editions. Each label changed takes its new words from the approved narration at its thought or
      from its D-11 row; the English "A way back after a mistake" (09) stays as released, since the
      approved 09.3 gives this condition as a clause, "the result can be recovered after a mistake",
      not as a short name like its two siblings ("Meaning found in one place", "Claim within its
      evidence"). Each changed label stands inside the frame, clear of every other text, on the
      timelines the engine derives from the edited scripts; the 26 picture tests pass, and on 0.39.0
      the check found nothing in any question.
- [x] 6.8 Declare both Chinese font subsets in `[[picture.subsets]]` with the whole font pinned as
      the Change `cut-a-films-font-subsets` gives it, run `filmkit supply`, then `filmkit subset`,
      once tasks 6.3 and 6.7 have set the characters the film draws (task 6.4 reads English
      caption lines, which divide their thoughts and add no character). Done when
      `filmkit check --read-only` finds nothing under `subsets`; waits on task 2.1.1, and tasks 8.1
      and 9.2 are done only after it (design decision 3). Each subset names its weight of Noto
      Sans CJK SC 2.004 at the release tag. The supply is task 2.5's, which ran before the subsets
      were declared and so fetched no font; the lane fetches both whole fonts with its next
      `filmkit supply`. The cut ran in the builder's clone, whose supply holds both whole fonts at
      their pinned SHA-256, and reproduces from them. It added the 13 characters
      举仅但向尚析添竟继足较送馈 and dropped 14 the film no longer draws, 643 mapped in each weight.
      On 0.39.0 the check found nothing.

## 7. Voices and narration

- [x] 7.1 With `filmkit edit`'s kind `reference`, bind each edition's reference from the record of
      its voice that the films' maintainer wrote for both films (design decision 7),
      `zh-direct-55849` (SHA-256 `289d4486…`) and the English take 03.1 (`d0dc2a65…`), each cast
      holding its derivation from the identity recording and no retake, the English binding
      replacing the interim derivation of task 3.2; `NOTICE` names both. The records' bytes stand in
      `build/evidence/next-edition/<date>-voice-records/` with a `SHA256SUMS`. Done when
      `filmkit check --read-only` verifies each reference's SHA-256 and derivation, and the
      binding's report names each record's path and SHA-256, equal to that folder's `SHA256SUMS`;
      the report also names ETHOS's term reference at 03.7 in each edition under
      `term_references`, heard again in task 7.4. Waits on task 2.6 and on the records'
      independent reading. Until the binding, 0.40.0's check refuses at `references` for both casts:
      the Chinese derivation's last step states no `made_sha256` for the reference that stands
      (`8b50cf9a…`), and the English interim step states neither its request nor `recorded`.
      `filmkit edit` bound both from the records in
      `build/evidence/next-edition/2026-11-30-voice-records/`: its report names `zh.json`
      (`a7ac9a93…`) and `en.json` (`d34db184…`), equal to the folder's `SHA256SUMS`, writes the
      references `289d4486…` and `d0dc2a65…`, releases 13 Chinese and 26 English retakes, leaving
      each cast none, and names ETHOS's term reference at 03.7 in each edition under
      `term_references`. `NOTICE` names both voices, and `filmkit check --read-only` finds nothing
      under any question, `references` among them.
- [x] 7.2 Narrate both editions with `filmkit narrate --edition all`. Done when each edition's
      `convergence.json` records the edition settled, every thought holding an accepted take. On
      0.40.0 each edition's record (`build/evidence/editions/<edition>/ear-first/convergence.json`)
      ends with no thought unsettled and none left for the ear, bound to the script and the cast
      that the lane holds at `526fb4d`, at a fitting runtime of 866 s in Chinese and 883 s in
      English; task 7.3 narrates the English edition again on the release task 2.8 pins.
- [x] 7.3 Assemble both soundtracks and pass the sound gate with `filmkit build sound`, answering
      each sentence that `check-sound` refuses for its onset by a retake, and each caption cue it
      refuses as fast by re-splitting the cue at a phrase boundary inside the rate, with the
      authored caption lines of `filmkit edit` or the engine's caption-breaking command where the
      release the lane pins carries it, or, where no split at a phrase boundary brings the cue
      inside the rate, by a calmer take of its thought, which `filmkit narrate --edition en` takes
      on the release task 2.8 pins (EN-R21-02, design decision 10). 08.8's split entered at
      `f9af606` with the `captions` kind of `filmkit edit`, ahead of that release's
      `filmkit narrate --edition en`, since its convergence times a take's cues on the edition's
      caption lines and would otherwise take 08.8 again. Done when the sound gate passes both
      editions, each soundtrack and each segment at 18.0 dB or more, the declaration holds no
      `[[captions.rate_exceptions]]`, the English edition's `convergence.json`, written after task
      2.8's pin, records it settled, and each edition's assembly receipt records its designed pauses
      and gaps as the requirement "The narration keeps an unhurried pace" states them (design
      decision 16); waits on tasks 2.6 and 2.8. On 0.40.0 the sound gate passes the Chinese edition;
      in English it refused five cues, in 03.7, 04.2, 04.3, 08.8 and 09.3, at 25.8 to 26.7
      characters per second, and since 08.8's split, whose cues read 25.0 and 11.7, it refuses only
      the other four, none of which a split at a phrase boundary brings inside the rate; that
      release's narration judges no caption rate
      (`build/evidence/next-edition/2026-11-30-fast-cues/`). The split's first cue reads exactly
      25.0, with no margin, so a new take of 08.8 on the release task 2.8 pins can bring it above
      the rate again; the gate then refuses it like any other fast cue.
      On 0.41.0 the sound gate passes both editions with no gated finding. The English narration
      took 03.7, 04.2, 04.3, 08.1 and 09.3 again, bound at `df22a0e`, and its `convergence.json`
      records the edition settled, no thought unsettled and none for the ear; the Chinese narration,
      recorded on 0.40.0, was judged again on 0.41.0 and kept every take. Clarity: the Chinese
      soundtrack 19.03 dB and each segment 18.83 dB or more, the English 20.06 dB and 19.54 dB or
      more. The declaration holds no `[[captions.rate_exceptions]]`. Both assembly receipts record
      each designed pause and gap: every paragraph gap within its range, every opening and chapter
      gap its declared pause lengthened only by rounding, every statement pause within the thought
      range but those of the closing segment 09, which the coda pause lengthens (Chinese about
      1.95 s; English 3.26 s between 09.3 and 09.4, the coda's 1.9 s heard as quiet, plus 1.27 s
      of that join's native quiet not heard as quiet and the boundary margin), and every take at its
      native tempo
      (`build/evidence/next-edition/2026-12-01-sound-gate/`).
  - [x] 7.3.1 Narrate both editions with `filmkit narrate` on the release task 2.9 pins, which
        judges every take again on its decode and reads each take's own alignment for a sound
        after its last word. Done when the sound gate passes both editions, each soundtrack and
        each segment at 18.0 dB or more, each edition's `convergence.json` written after task
        2.9's pin records it settled with no thought unsettled, and the English 09.3's take in
        use has no sound after its last word by that line; waits on task 2.9.
  - [x] 7.3.2 Narrate both editions with `filmkit narrate` on the release task 2.10 pins. Done when
        every take is kept and judged again, each Chinese one carried to its new request, each
        soundtrack equals 7.3.1's byte for byte, and the sound gate passes both; waits on task 2.10. Held: on 0.43.0 every take was kept and judged again with none refused, each of the nine Chinese segments carried to its new request, no take generated; each soundtrack, assembled anew on 0.43.0 and read through the engine's edition, equals 7.3.1's byte for byte (zh `332fe8a3…`, en `36bed488…`), and the sound gate passes both.
- [x] 7.4 Put both narrations to the owner's ear. Done when a recorded decision of the owner accepts each edition's narration,
      his listening list holds 03.7's second ETHOS, the term's reference occurrence (task 6.5), heard correct in each edition,
      each reading the listening plan lists under `disputed` is heard and recorded with its `readings_sha256`, and each of
      decision 2's 23 Chinese readings is heard correct or respelled and narrated anew; waits on task 7.3.2 and the owner.
      Held: given both narrations on 1 December 2026, he answered that ETHOS reads correctly and
      that the English closing join at 14:18 was too long. The Chinese narration of task 7.3.2 is
      the one put to him then (SHA-256 `332fe8a3…`); the English differs from that one only in 09.3,
      whose take now ends without the breath. Given the 23 Chinese readings and the English 09.3
      before and after on 13 December 2026, he answered 「都能过」. He did not say that he heard
      either narration whole. The listening plan lists no reading under `disputed`.

## 8. Picture

- [ ] 8.1 After the owner's acceptance in task 7.4, recompose each stage the picture gate refuses on
      the narrated timelines, declaring a finding only with its reason where the composition keeps
      it. Done when `filmkit build audit` passes both editions.
- [ ] 8.2 Change the Chinese picture on a word inside the still run that 2.0.1 holds over
      「目标和标准要改……不能为了让结果通过，就悄悄放宽。」. Done when the stage over that sentence
      changes its picture on one of its words on the narrated timeline and `filmkit build audit`
      passes the Chinese edition; the still scan of task 9.2 judges the run.
- [ ] 8.3 Put the 30 places of design decision 9 to the owner as one sheet with a recommendation, on
      the pinned release, which lets a caption follow the speech (0.37.1). Done when his answer is
      recorded and each place draws the words he approved or keeps its current words by his answer,
      with only the wrapping exceptions he grants declared. His answer (1 December 2026): all 30
      written in full as the sheet's rows give them, and its four exceptions granted (design decision
      9); the words are drawn with task 8.1's recomposition.
- [ ] 8.4 Repair each note of design decision 10 at its cause on the new picture and sound; a note
      whose cause is the source's goes to the source's owner first (C-5). Done when design decision
      10 names each note's repair, or the source fault it was sent as; round 22's reviewers, whom
      the prompt asks to verify each repair on the packaged films, judge them in task 9.3.

## 9. Edition

- [ ] 9.1 Set `VERSION` to 2.1.0 (design decision 15), declare in each edition's script the
      `release.date` from which filmkit 0.46.0 writes the films' creation time, and record the
      edition in the Changelog. Done when `mise run check` passes.
- [ ] 9.2 Build both editions with `filmkit build all`. Done when `filmkit verify --technical-only`
      passes both editions, its still scan of each packaged film listing no still run with 3.5 s of
      speech or more, the Chinese run of 2.0.1 that task 8.2 answers included.
- [ ] 9.3 Prepare review round 22 with `filmkit review prepare`, have each edition reviewed by an
      independent reviewer, and record both reviews with `filmkit review record`; where a repair
      changes the films, build them again as task 9.2 does and hold a further round the same way.
      Done when, in the last round, every dimension and each overall score is 95 or more, each of
      the three levels passes and no material or minor finding stands, and every note of round 21,
      of round 22 and of each further round is repaired by design decision 10's rule; waits on task
      5.2 and on task 2.6, whose filmkit 0.40.0 carries `judge-a-thought-only-by-a-declared-line`
      (design decision 6).
- [ ] 9.4 Deliver the reviewed editions with `filmkit deliver`. Done when the delivery folder reads
      back with every digest matching.
- [ ] 9.5 Record the release with `filmkit release`. Done when `content/release.json` records the
      edition's assets and the sources `[release] sources` declares, and `filmkit verify --release`
      passes against the staged release folder.

## Workflow follow-up

- Archive this Change and prove the archived head once; then publish the proposal, read both forges'
  review runs, the source-only supply (task 2.7) and `film-sources` (task 4.3) among their steps,
  land, tag and publish `dev` and `main`.
- Publish the release pages as design decision 11 states, with the kit's release-asset upload,
  design decision 3's one declared exception until ETHOS's R-12 is released: the new page with the
  record and each edition's 1080p captioned film; 2.0.1's page keeps its record, gains its clean-clone rebuild's
  `report.json` (`build/evidence/reproduction/v2.0.1-clean-clone/`) and loses its two films.
- Rebuild the tag from a clean clone by the engine's rebuild guide and compare it under the
  reproduction standard with `filmkit verify --release <staged folder> --clean-clone --report <file>`;
  add the report to the release's page beside its record on both forges; the owner's own listening of the delivered films
  is a separate acceptance.
- Retire the lane and the proposal ref under the owner's standing words for release closeouts.
