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

- [x] 2.1 Copy the tool cache `build/runtime/tool-cache/` from the main checkout into the lane's
      `build/runtime/`, then run `filmkit supply` and `filmkit check`. Done when `filmkit supply` exits
      0 and `filmkit check` passes. Met (2026-12-22): 7.6 GB copied (rsync); `filmkit supply` exit 0; `filmkit check` pass (source at `cdb51d469930…`: 17 documents, 41 section names, 23 quotations; the two reference qualifications not judged).
- [x] 2.2 Run `filmkit narrate --edition all` under a host ticket of its own. Done when both editions
      reuse every take and the narration's records pass. Met: exit 0 under ticket `01797938266348328000-50546-dc21655dc3868b34.json` (queued 19:17:46, admitted 20:38:36, released 20:50:40): both editions converged, 57 thoughts each, 0 takes generated, fit fits, zh 866 s, en 883 s.
- [x] 2.3 Run `filmkit plan all` outside any ticket, build the light nodes it names outside any ticket
      where any is stale, run the heavy nodes as the children of host tickets, then run `filmkit
verify --technical-only` under a host ticket. Done when verify passes both editions with every
      node fresh and passed. Met: the light nodes ran outside any ticket at nice 10 (11 nodes, 68.8 s; validate-picture nodes, 6.2 s); the eight heavy kinds ran as host tickets in the plan's order, all exit 0 (`build/evidence/rebuild-0-50-0/tickets.md`); `filmkit verify --technical-only` exit 0 under ticket `01797949339941695000-10845-7c46568e40464372.json` (admitted 22:24:25, released 22:26:30): every node fresh and passed, 659 files hashed, zh and en pass (technical).
- [x] 2.4 Compare the rebuilt films with 2.1.2's staged release films: video and audio stream digests,
      the creation date and the `Information` tag. Done when every stream digest and the creation date
      equal 2.1.2's and the only difference is the version the `Information` tag states, 2.1.3
      against 2.1.2. Met: all eight films' video and audio stream digests equal 2.1.2's delivered films, creation_time `2026-12-15T00:00:00Z` equal, and the only tag difference is `com.apple.quicktime.information` (zh `版本号 2.1.2` to `版本号 2.1.3`, en `Version 2.1.2` to `Version 2.1.3`); comparison in `build/evidence/rebuild-0-50-0/compare-2.1.2-report.json` (the 2.1.2 films are the delivery folder's; the main checkout's `build/artifacts/release` holds 2.0.1 and was not used).

## 3. Review, deliver and record the release

- [x] 3.1 Prepare review round 26 with `filmkit review prepare --round 26` under a host ticket and
      `--previous` pointing at `build/evidence/reviews/round-25`, with round 25's dispositions and a
      changes note stating the engine move and the version tag, have each edition reviewed by an
      independent reviewer on Opus, and record both reviews by running `filmkit review record
--round-dir` on `build/evidence/reviews/round-26`. Done when in the round every dimension and
      each overall score is 95 or more, each of 信, 达 and 雅 passes and no material or minor finding
      stands. Met: round 26 prepared under ticket `01797950358013955000-67874-1fd131ee178c0fa7.json` (25 members; round 25's directory rebuilt from the v2.1.2 page record because it was lost with the retired lane); two Opus 5.6 reviewers wrote the reviews; `filmkit review record` exit 0 under ticket `01797953421264511000-37311-8a5f07e0b68f0c67.json`: zh 100.0 (minimum 100, no findings), en 99.7 (minimum 99; four notes EN-R26-01 to EN-R26-04, no material or minor finding); 信, 达 and 雅 pass in both.
- [x] 3.2 Deliver the reviewed editions with `filmkit deliver` under a host ticket. Done when the
      delivery folder reads back with every digest matching. Met: exit 0 under ticket `01797953520070483000-43090-8d9f5bdd3749e8b5.json` (admitted 23:32:00, released 23:34:35): 25 members to `/Users/yheng/Movies/ethos-introduction-film`, all match yes, pages pass, predecessors `build/artifacts/delivery/predecessors/20261222T153401850070Z`.
- [x] 3.3 Record the release with `filmkit release` and run `filmkit verify --release` under host
      tickets. Done when `content/release.json` states version 2.1.3 and the release verification
      passes. Met: `filmkit release` exit 0 under ticket `01797953715088351000-55444-f57f44e55a4f3159.json` (released 23:35:21): version 2.1.3, all eight films floor 45.0 dB, `build/artifacts/release` holds the record's 21 assets, `content/release.json` and the `[2.1.3]` section written (commit `5cc47c2`); `filmkit verify --release` exit 0 under ticket `01797953805749879000-62798-1dc44313e06b4786.json` (released 23:36:51): pass, 659 files hashed, every node fresh and passed, release 2.1.3.

## 4. Check

- [x] 4.1 Run `mise run check` and `openspec validate adopt-filmkit-0-50-0 --strict`. Done when both
      pass. Met: `mise run check` exit 0 (27 node tests passed, Prettier matched, 11 pytest passed); `openspec validate adopt-filmkit-0-50-0 --strict` valid.
