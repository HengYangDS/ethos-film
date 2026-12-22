Every heavy command named here runs as the child of one host ticket, `ethos host run --wait 14400
--root <lane> -- <command>`, queued under host rules 2, 8 and 9; light commands run outside any
ticket at nice 10 or more. No task changes a film word, narration take, caption, picture law or
palette value.

## 1. Pin the engine

- [x] 1.1 Pin filmkit `v0.50.0` in `pyproject.toml`, update `uv.lock` for that tag, run `mise install
--locked` and `mise run bootstrap`, then run `filmkit adopt v0.50.0` and `filmkit adopt v0.50.0
--dry-run`. Done when `pyproject.toml` and `uv.lock` name filmkit at tag v0.50.0, the installed
      engine reports 0.50.0, `filmkit adopt v0.50.0 --dry-run` reports no change, and `mise run
check:dependencies` passes offline. Met (2026-12-22): `uv lock` pinned tag v0.50.0 at `61e9e49a2ef8…`; `mise install --locked` installed 0 tools; `mise run bootstrap` exit 0; the installed engine reports 0.50.0; `filmkit adopt v0.50.0` changed `NOTICE` line 35 to 0.50.0 and `--dry-run` reports `changes []`; `mise run check:dependencies` exit 0 offline.
- [x] 1.2 Set `VERSION` to 2.1.3 and write the release's changelog text under `[Unreleased]` as fields:
      filmkit 0.50.0 in place of 0.49.1, the films rebuilt under it, review round 26, and the
      clean-clone report the page carries; name `v2.1.2` as the release whose films this release
      rebuilds. Done when `npm run format:markdown:check` passes. Met: `VERSION` reads 2.1.3; `[Unreleased]` carries the `### Changed` text with `{{zh score}}`, `{{zh notes}}`, `{{en score}}`, `{{en notes}}` and `{{lowest dimension}}`, and keeps the `### Fixed` bullet; format check passes.

## 2. Rebuild under filmkit v0.50.0

- [ ] 2.1 Copy the tool cache `build/runtime/tool-cache/` from the main checkout into the lane's
      `build/runtime/`, then run `filmkit supply` and `filmkit check`. Done when `filmkit supply` exits
      0 and `filmkit check` passes.
- [ ] 2.2 Run `filmkit narrate --edition all` under a host ticket of its own. Done when both editions
      reuse every take and the narration's records pass.
- [ ] 2.3 Run `filmkit plan all` outside any ticket, build the light nodes it names outside any ticket
      where any is stale, run the heavy nodes as the children of host tickets, then run `filmkit
verify --technical-only` under a host ticket. Done when verify passes both editions with every
      node fresh and passed.
- [ ] 2.4 Compare the rebuilt films with 2.1.2's staged release films: video and audio stream digests,
      the creation date and the `Information` tag. Done when every stream digest and the creation date
      equal 2.1.2's and the only difference is the version the `Information` tag states, 2.1.3
      against 2.1.2.

## 3. Review, deliver and record the release

- [ ] 3.1 Prepare review round 26 with `filmkit review prepare --round 26` under a host ticket and
      `--previous` pointing at `build/evidence/reviews/round-25`, with round 25's dispositions and a
      changes note stating the engine move and the version tag, have each edition reviewed by an
      independent reviewer on Opus, and record both reviews by running `filmkit review record
--round-dir` on `build/evidence/reviews/round-26`. Done when in the round every dimension and
      each overall score is 95 or more, each of 信, 达 and 雅 passes and no material or minor finding
      stands.
- [ ] 3.2 Deliver the reviewed editions with `filmkit deliver` under a host ticket. Done when the
      delivery folder reads back with every digest matching.
- [ ] 3.3 Record the release with `filmkit release` and run `filmkit verify --release` under host
      tickets. Done when `content/release.json` states version 2.1.3 and the release verification
      passes.

## 4. Check

- [x] 4.1 Run `mise run check` and `openspec validate adopt-filmkit-0-50-0 --strict`. Done when both
      pass. Met: `mise run check` exit 0 (27 node tests passed, Prettier matched, 11 pytest passed); `openspec validate adopt-filmkit-0-50-0 --strict` valid.
