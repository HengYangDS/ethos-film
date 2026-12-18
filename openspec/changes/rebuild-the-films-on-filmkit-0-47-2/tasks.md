Every heavy command named here runs as the child of one host ticket, `ethos host run --wait 14400
--root <lane> -- <command>`, queued under host rules 2, 8 and 9; light commands run outside any
ticket at nice 10 or more. No task changes a film source, script, cast, pronunciation, manifest,
cover, composition, page, test or gate.

## 1. Pin the engine

- [x] 1.1 Pin filmkit v0.47.2 in `pyproject.toml` and update `uv.lock` for that tag, then install the
      supply with `mise install --locked` and `mise run bootstrap`. Done when `pyproject.toml` and
      `uv.lock` name filmkit at tag v0.47.2, `mise run check:dependencies` passes offline, and the
      installed engine reports 0.47.2. Met (`75ceb47`): `uv.lock` pins tag v0.47.2 at `28d072b9ac11…`;
      `mise install --locked` installed 0 tools (7 already installed); `mise run bootstrap` and
      `mise run check:dependencies` pass; `.venv` holds filmkit 0.47.2.
- [x] 1.2 Set `VERSION` to 2.1.1 and record the release under a dated `## [2.1.1] - 2026-12-18`
      heading in the Changelog: filmkit v0.47.2 in place of v0.47.1, the films rebuilt under it with
      2.1.0's words and picture, review round 24, and the clean-clone report the page carries; name
      `v2.1.0` as the release whose films this release rebuilds. Done when
      `npm run format:markdown:check` passes and the dated section starts with `### `. Met
      (`501c544`): `format:markdown:check` passes and the section's first heading is `### Changed`.
- [x] 1.3 Run the repository's check on the lane head as the child of one host ticket. Done when
      `mise run check` passes and its counts are recorded here. Met: exit 0 under ticket
      `01797532185861434000-55878-db6dcbfa0a697a1d.json` (queued 02:29:45, admitted 03:15:48,
      released 03:16:10): npm tests 28 passed, 0 failed; format check passed; pytest 11 passed;
      `check:dependencies` offline passed.

## 2. Rebuild under filmkit v0.47.2

- [x] 2.1 Copy the tool cache `build/runtime/tool-cache/` from the December lane's checkout into the
      lane's `build/runtime/`, then run `filmkit supply` and `filmkit check`. Done when
      `filmkit supply` exits 0 keeping the copied tools and source, and `filmkit check` passes. Met:
      8.0 GB copied (APFS clones, 468 files); `filmkit supply` exit 0 in 10.0 s keeping the copied
      tools and the source; `filmkit check` exit 0 in 14.7 s (source at `cdb51d469930…`: 17
      documents, 41 section names, 23 quotations).
- [x] 2.2 Run `filmkit narrate --edition all` under a host ticket of its own. Done when both
      editions are narrated and the narration's records pass. Met: exit 0 under ticket
      `01797535197826039000-84590-7000f248fa6ed6bd.json` (queued 03:19:57, admitted 03:49:30,
      released 03:59:28); both editions settled on their first take (57 thoughts each, judge
      refused 0, `fit: fits`), zh runtime 866 s and en 883 s.
- [x] 2.3 Run `filmkit plan all` outside any ticket, build the light nodes it names outside any
      ticket where any is stale, run the heavy nodes as the children of host tickets, then run
      `filmkit verify --technical-only`. Done when verify passes both editions with every node fresh
      and passed, and the still scan of each packaged film lists no still run of 3.5 s of speech or
      more. Met: the light nodes ran outside any ticket at nice 10 (72.2 s, then 6.2 s, rc 0); the
      eight heavy kinds ran as host tickets in the plan's order, all exit 0
      (`build/evidence/rebuild-2.1.1/tickets.md`); `filmkit verify --technical-only` exit 0: every
      node fresh and passed, 666 files hashed, still scans 2.48 s (zh) and 2.72 s (en) against the
      3.5 s limit. Note: verify ran outside a ticket and took 112 s at about 8.5 cores, a host rule 2
      breach recorded in the ledger.
- [x] 2.4 Compare the rebuilt films with 2.1.0's staged release films: video and audio stream
      digests, the creation date and the `Information` tag. Done when every stream digest and the
      creation date equal 2.1.0's and the only difference is the version the `Information` tag
      states, 2.1.1 against 2.1.0. Met: all eight films' video and audio stream digests equal
      2.1.0's staged films, creation_time `2026-12-15T00:00:00Z` equal, and the only tag difference
      is `com.apple.quicktime.information` (zh `版本号 2.1.0` to `版本号 2.1.1`, en `Version 2.1.0` to
      `Version 2.1.1`); comparison in `build/evidence/rebuild-2.1.1/compare-2.1.0.json`.

## 3. Review, deliver and record the release

- [x] 3.1 Prepare review round 24 with `filmkit review prepare --round 24` and `--previous` pointing
      at `build/evidence/reviews/round-23`, with round 23's dispositions and a changes note stating
      the engine move and the version tag, have each edition reviewed by an independent reviewer on
      Opus, and record both reviews by running `filmkit review record --round-dir` on
      `build/evidence/reviews/round-24`. Done when in the round every dimension and each overall
      score is 95 or more, each of 信, 达 and 雅 passes and no material or minor finding stands. Met:
      round 24 prepared under ticket `01797545590719117000-49788-fe8918ecdf5f0c26.json` (round 23's
      four notes disposed as declared); the two Opus reviewers wrote their reviews on 06:48 and
      07:20; `filmkit review record` exit 0: zh 100.0 (minimum 100, no findings), en 99.7 (minimum
      99; four notes EN-R24-01 to EN-R24-04, no material or minor finding); 信, 达 and 雅 pass in
      both.
- [x] 3.2 Deliver the reviewed editions with `filmkit deliver`. Done when the delivery folder reads
      back with every digest matching. Met: exit 0 under ticket
      `01797551695769306000-43618-f15db2773b8c4f00.json` (queued 07:54:55, admitted 07:54:55,
      released 07:56:43): 25 members copied to `/Users/yheng/Movies/ethos-introduction-film`,
      `all_match: true`, the player pages pass, the replaced delivery kept at
      `build/artifacts/delivery/predecessors/20261217T235614555957Z`.
- [x] 3.3 Record the release with `filmkit release`. Done when `content/release.json` states version
      2.1.1, records the editions' assets and the declared sources, and `filmkit verify --release`
      passes against the staged release folder. Met: `filmkit release` exit 0 under ticket
      `01797552068083314000-16851-bcef784e38c5ffd8.json` (queued 08:01:08, admitted 08:15:59,
      released 08:16:05): the record of 2.1.1 replaces 2.1.0 and states 21 assets and 19 declared
      sources, all eight films pass the 45.0 dB picture floor, and `build/artifacts/release` holds
      the 21 assets; `filmkit verify --release` exit 0 under ticket
      `01797553072704543000-26561-c3759cb96c89ec2c.json` (queued 08:17:52, admitted 08:31:58,
      released 08:32:02): every node fresh and passed, 666 files hashed, verdict pass for 2.1.1.

## Workflow follow-up

- Commit, run `ethos prove --host --gate film-media --gate film-reproduction --execute` on the lane
  head as the child of one host ticket, archive this Change, prove the archived head once, land on
  `dev`, cut the signed tag `v2.1.1` with `ethos land --release`, publish `dev`, `main` and the tag,
  and read the hosted checks back.
- Publish the `v2.1.1` page with the record's thirteen text assets and the notes composed from the
  tagged Changelog; the page carries no film.
- Rebuild tag `v2.1.1` from a clean clone by the engine's rebuild guide, with
  `filmkit verify --release <assets> --clean-clone --report <file>` under a host ticket, keep the
  report and logs in `build/evidence/reproduction/v2.1.1-clean-clone/`, and upload `report.json` to
  the page beside the record.
- Retire the lane and the proposal ref where any stands, and update the owner-words record and the
  plan status.
