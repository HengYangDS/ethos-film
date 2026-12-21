## Context

See [proposal.md](proposal.md). filmkit 0.49.0 (tag `v0.49.0`) and its patch 0.49.1 (tag
`v0.49.1`, commit `5a987a5d`, published 2026-12-20) are the
release whose Changes landed after v0.48.0. Of its breaking Changes, two change this film's
sources and one changes a record's law:

- `compose-the-picture` moves the composition to the engine: the film's `picture/film/` modules
  are bundled by the engine's `compose-picture` node with its pinned esbuild 0.28.2 and its drawing
  library (`src/filmkit/picture/library/`), imported as `filmkit/<path>`, into
  `build/runtime/work/composition/film.js`. `film/palette.js` resolves to the film's
  `picture/film/palette.js`. Every record that held `composition_sha256` now holds the composed
  script's digest. The film removes `picture/film.js`, `picture/bundle.mjs` and its `compose`
  script, and `[release] sources` names the tracked modules.
- `draw-both-pictures` withdraws `uncaptioned_picture` and the `[picture] capture` and
  `native_uncaptioned` keys. The film renders its uncaptioned picture from its own stage, so its
  uncaptioned film bytes change none; the keys must be removed.
- `qualify-a-reference-voice` makes the `reference` edit bind only a qualified recording; a cast
  bound before this release keeps passing, with its line as not judged. This Change binds no new
  reference.

0.49.1 fixes one defect found while rebuilding this Change under 0.49.0: `filmkit build
check-picture` refused every stage with `Staged member differs from its record or source: film.js`,
because `require_staged_members` compared the copied member with the composition at its place of
today while the composed output stands in its key folder (`member_source` resolves it by the place
rule, as the stage's copy does). The defect went to the filmkit session, was fixed there in commit
`5a987a5d` with a regression test, and shipped as the signed tag `v0.49.1`. The lane relocks to
v0.49.1; every node 0.49.0 recorded is stale under another engine and re-runs.

0.48.0's layout release, which 2.1.1 did not adopt, must be adopted with 0.49.0: the film
declares its chapters and segments once in `content/film.toml` (`[[chapters]]`, each with its
`[[chapters.segments]]` and each segment's `source_sections` and `concepts`), each edition's
script keys its `chapters` and `segments` by those ids, each edition states its
`clarity_minimum_db` in `[editions.<code>]`, the scripts lose their `source` and `timing_state`
through `filmkit edit --successors`, and `[review] clarity_minimum_db`, `[picture] capture` and
`[picture] native_uncaptioned` leave. The film states no `[sound] clarity_thought_margin_db`, no
`[[sound.clarity_exceptions]]`, no `[narration.flow] speaking_rate_limit` and no concept-contract
`[number]` table, so those withdrawn keys do not arise.

filmkit's comparison of 2026-12-19 (`build/evidence/compose-the-picture/frames-2026-12-19.md` in
the engine repository) already drew every frame of both editions through the engine's library on
a migrated copy of this film's modules at `0d4e561` and matched the tracked composition's frames
on all 6,994 sampled frames. The migration below follows the same rules: the library holds the
functions whose law agrees, the film keeps its own laws as arguments or wrappers, and
`film/palette.js` gains the values the library reads.

`filmkit check`'s `subsets` question and the proof read the composed picture at
`build/runtime/work/composition/film.js`; a fresh checkout has none until
`filmkit build compose-picture` runs, so the bootstrap and the hosted run must compose it.

## Goals / Non-Goals

**Goals:**

- Both editions are rebuilt under filmkit v0.49.1 from the modules over the engine's library; the
  rebuilt films' streams and metadata differ from 2.1.1's only in the version tag.
- Review round 25 covers the rebuilt films and the composed picture's digest; release 2.1.2 is
  recorded, delivered and tagged; the clean-clone report passes on tag `v2.1.2`.
- The hosted run and a fresh bootstrapped checkout compose the picture before `filmkit check`.

**Non-Goals:**

- Changing any word, narration take, caption, picture law, palette value or drawn frame.
- Binding a new reference recording or editing a cast.
- Changing the `v2.1.0` or `v2.1.1` pages or publishing a film on the 2.1.2 page.

## Decisions

1. **The engine is filmkit v0.49.1; the pin and document versions are written with
   `filmkit adopt`.** `filmkit adopt v0.49.1` reads the release record at the tag and writes each
   npm package the record names into `package.json` and each version `NOTICE`, `README.md` and
   `CONTRIBUTING.md` state, so `NOTICE`'s stale filmkit 0.46.0 line becomes 0.49.1. `uv lock` and
   `mise run bootstrap` follow as the film's steps.
2. **The picture migrates to the engine's library with the film's own laws kept as wrappers.**
   `picture/film/palette.js` gains `FRAME_WIDTH` 1920, `FACES` (`Ethos`, `EthosBold`, `EthosLatin`,
   `EthosLatinBold`), `CAMERA` (the film's push, reveal and drift lists), `HEAD_INK` 0.72 and
   `MEASURING_FONT` `"30px Ethos"`. Each module imports from the library what the library holds
   and keeps what only the film holds; the three library functions that take the film's law as a
   last argument (`listIn`, `speaking`, `illustrative`) and `hangOf`, which takes an em where the <!-- codespell:ignore listin -->
   library takes a size, are wrapped in the film's module so call sites stay as authored.
3. **The withdrawn picture keys are removed from `content/film.toml`.** The film already renders
   its uncaptioned pictures from their own stages on native canvas; only the keys go.
4. **`[release] sources` and the format policy name the tracked picture modules.** `picture/film.js`
   is deleted and cannot be a source; the declaration names each tracked `picture/film/**/*.js`
   module, and the format policy's `film-media-bound-sources` set equals it, as the delivery test
   holds.
5. **The bootstrap and the hosted run compose the picture.** The bootstrap's `depends_post` gains
   a task running `filmkit build compose-picture` in the film's folder after the dependency check;
   the CI workflow runs the same command after the supply and before the proof. Both are light and
   offline after the npm packages are installed.
6. **Release 2.1.2 is reviewed by round 25 and compared with 2.1.1.** A new `VERSION` changes each
   film's `Information` tag, and the composed picture changes `composition_sha256`, which every
   review record binds; round 25 is prepared over the rebuilt build and recorded. The streams and
   metadata of both builds are compared first, as for 2.1.1: every stream digest and the creation
   date equal 2.1.1's and the only tag difference is the version.
7. **The release's changelog section is written with fields.** `filmkit release` fills
   `{{version}}`, `{{lowest dimension}}` and each edition's `{{<code> score}}` and
   `{{<code> notes}}` from the recorded reviews; the `[Unreleased]` text carries those fields and
   no hard-coded scores.
8. **The 0.48.0 skeleton moves into the declaration in the same Change.** The skeleton is stated
   once in `content/film.toml` and each script keys its `chapters` and `segments` by its ids after
   `filmkit edit --successors` removes `source` and `timing_state`; each edition carries its own
   `clarity_minimum_db`. No word, title or narration take changes, so `filmkit narrate --edition
all` reuses every take (checked in 4.2).

## Risks / Trade-offs

- [A drawn frame differs from 2.1.1's under the native renderer though the headless comparison
  matched] → the rebuilt films are compared with 2.1.1's staged films before the review round; a
  stream digest difference stops the release and goes to the owner.
- [A module imports a library name the engine does not hold, or keeps a film copy that shadows
  the library] → `filmkit build compose-picture` and `npm test` refuse at composition; the
  migration is checked module by module against the library's exports.
- [The hosted proof fails `subsets` on a fresh checkout because the composed picture is absent] →
  the CI workflow composes it before the proof and the bootstrap composes it for local checkouts.
- [Round 25 finds a note, or a review threshold fails] → the finding is repaired at its owner and
  the round repeated; a build that fails a floor is not released.

## Migration Plan

Pin v0.49.1 and adopt the release's versions; migrate `picture/film/` onto the library and remove
the bundle and the `compose` script; remove the withdrawn keys and restate the declared sources;
update policies, tests, configuration, CI and documents; compose the picture and run `filmkit
check`; set `VERSION` 2.1.2 and write the changelog's `[Unreleased]` text; rebuild both editions
under host tickets and compare them with 2.1.1; prepare and record round 25; deliver; record
release 2.1.2; prove, land, tag `v2.1.2`, publish and put the clean-clone report on the page. To
roll back before the tag, the lane is abandoned and 2.1.1 stays the current release.

## Independent code review

A fresh reviewer session read `git diff ca1b871 8f9c87b` (no files changed, no build run) before the
archive. Its findings and their answers:

1. **Dead copies of library code.** `picture/film/drawing/strokes.js` kept `STRUCTURE`,
   `picture/film/timing/pauses.js` kept `RECEDE`, `SETTLE` and `easings`, and
   `picture/film/timing/stages.js` kept `declareCut`, each with its now-unused imports: task 2.1's
   condition that no module declares a name the library holds as its own copy. Removed. The
   composed picture changes with them, so the build is recomposed and rebuilt, and the review
   record, delivery and release are recorded again over the rebuilt build.
2. **Block comments dropped by the migration.** The 0.49 migration restated the film modules and
   lost their `/* … */` blocks (409 across 58 kept modules), which held the film's own calibration
   and provenance that the generic library does not carry. Restored from `ca1b871` at their code
   anchors; comments that went to the library with their code stay there only. The composed script
   is byte-identical, as the composer strips them.
3. **Stale path in a test comment.** `tests/picture/pace.test.mjs` named `framing/camera.js`; it
   now names `filmkit/framing/camera.js`.
4. **Changelog names the clean-clone report before it is uploaded.** The 2.1.2 section follows the
   2.1.1 entry's wording; the tag, publication and upload are the next steps, and the text holds
   once they are done.
