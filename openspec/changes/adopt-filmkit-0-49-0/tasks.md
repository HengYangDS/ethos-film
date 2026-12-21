Every heavy command named here runs as the child of one host ticket, `ethos host run --wait 14400
--root <lane> -- <command>`, queued under host rules 2, 8 and 9; light commands run outside any
ticket at nice 10 or more. No task changes a film word, narration take, caption, picture law or
palette value.

## 1. Pin the engine

- [x] 1.1 Pin filmkit `v0.49.1` (the v0.49.0 release and its stage-check patch) in `pyproject.toml`,
      update `uv.lock` for that tag, run `mise install --locked` and `mise run bootstrap`, then run
      `filmkit adopt v0.49.1` and `filmkit adopt v0.49.1 --dry-run`. Done when `pyproject.toml`
      and `uv.lock` name filmkit at tag v0.49.1, the installed engine reports 0.49.1,
      `filmkit adopt v0.49.1 --dry-run` reports no change, and `mise run check:dependencies` passes
      offline.
- [x] 1.2 Record the release in the changelog and bump `VERSION`; write the release's steps if any
      document differs. Done when `npm run format:markdown:check` passes.
- [x] 1.3 Adopt the 0.48.0 skeleton that 2.1.1 carried past: run `filmkit edit --successors` to
      remove each script's `source` and `timing_state`; move the chapters and segments into
      `[[chapters]]` and `[[chapters.segments]]` in `content/film.toml` and key both scripts'
      `chapters` and `segments` by their ids; state each edition's `clarity_minimum_db` in
      `[editions.<code>]`. Done when `filmkit check --read-only` reports no declaration finding;
      `filmkit narrate --edition all` reuses every take in 4.2.

## 2. Migrate the picture onto the engine library

- [x] 2.1 Add the library's values to `picture/film/palette.js` (`FRAME_WIDTH`, `FACES`, `CAMERA`,
      `HEAD_INK`, `MEASURING_FONT`) and rewrite each `picture/film/` module to import what the
      library holds from `filmkit/<path>` and what the film alone holds in place, wrapping
      `listIn`, `speaking`, `illustrative` and `hangOf` where the library takes the film's law as <!-- codespell:ignore listin -->
      an argument. Done when no module declares a name the library holds as its own copy, and
      `filmkit build compose-picture` composes without a missing import.
- [x] 2.2 Delete `picture/film.js`, `picture/bundle.mjs` and the `compose` script, and remove
      `picture/film.js` from the ESLint policy. Done when no tracked file names `picture/film.js`
      as the composition and the picture tests load the modules through `filmkit.api.TEST_ENTRY`.

## 3. Declaration, policy, tests, configuration and documents

- [x] 3.1 Remove `capture` and `native_uncaptioned` from `[picture]` in `content/film.toml`; list
      the tracked `picture/film/**/*.js` modules in `[release] sources` in place of
      `picture/film.js`, and make the format policy's `film-media-bound-sources` set equal to it.
      Done when `filmkit check`'s `declaration` and `documents` questions pass and the delivery
      test holds the sets equal.
- [x] 3.2 Update `tests/picture/` (drop the bundle test and its `REVIEWED` digest; keep the module
      and composition tests through the engine's test entry). Done when `npm test` passes.
- [x] 3.3 Add a bootstrap task running `filmkit build compose-picture` in the film's folder after
      the dependency check, add the command to `.github/workflows/ci.yml` (via the CI projection
      declaration where one owns the workflow) after the supply and before the proof, and update
      `README.md`, `CONTRIBUTING.md` and `docs/architecture/sources-and-engine.md` for the
      composed picture. Done when the format check and the projection check pass.

## 4. Rebuild, compare and verify

- [x] 4.1 Run `filmkit check` and `filmkit verify --technical-only` after a rebuild. Done when
      `filmkit check --read-only` passes both editions and `verify` passes with every node fresh.
- [x] 4.2 Rebuild both editions under filmkit v0.49.1 (light nodes outside any ticket, each heavy
      kind under a host ticket in `filmkit plan all`'s order). Done when every node is fresh and
      passed and `filmkit verify --technical-only` exits 0.
- [x] 4.3 Compare the rebuilt films with 2.1.1's staged release films: video and audio stream
      digests, creation date and the `Information` tag. Done when every stream digest and the
      creation date equal 2.1.1's and the only difference is the version the `Information` tag
      states, 2.1.2 against 2.1.1; a difference stops the release and goes to the owner.

## 5. Review, deliver and record the release

- [x] 5.1 Prepare review round 25 over the rebuilt build, have each edition reviewed by an
      independent reviewer, and record both reviews with `filmkit review record`. Done when every
      dimension and overall score is at the thresholds, 信, 达 and 雅 pass, and no material or
      minor finding stands.
- [x] 5.2 Deliver the reviewed editions with `filmkit deliver`. Done when the delivery folder
      reads back with every digest matching.
- [x] 5.3 Record the release with `filmkit release`, set `VERSION` to 2.1.2 with the changelog
      section filled from the records, and run `filmkit verify --release`. Done when
      `content/release.json` states version 2.1.2 and the release verification passes.

## Workflow follow-up

- Commit, run the full proof on the lane head as the child of one host ticket, archive this Change,
  prove the archived head once, land on `dev`, cut the signed tag `v2.1.2`, publish `dev`, `main`
  and the tag, and read the hosted checks back.
- Rebuild tag `v2.1.2` from a clean clone, run
  `filmkit verify --release <assets> --clean-clone --report <file>` under a host ticket, and upload
  `report.json` to the page beside the record.
- Retire the lane and the proposal ref where any stands.
