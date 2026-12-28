The repository's check, the heavy parts of the rebuild and the full proof run as children of host
tickets. The tasks start now that filmkit v0.55.1 is published.

## 1. Pin

- [x] 1.1 Adopt filmkit v0.55.1 and lock it. Done when `pyproject.toml`, `uv.lock` and `NOTICE`
      name 0.55.1 at the published tag's commit, the lock's diff touches only what `filmkit adopt`
      moves, and the installed package is 0.55.1. Met (2026-12-29): commit 3fcc47f;
      `pyproject.toml` pins tag v0.55.1, `uv.lock` holds filmkit 0.55.1 at c6050adf and its diff
      touches only filmkit, `NOTICE` states 0.55.1; `mise run bootstrap` exit 0 under filmkit
      0.55.1 (`bootstrap-0551.log`).
- [x] 1.2 Record the move in the Changelog's `Unreleased` section. Done when the entry says how the
      films stand and the Markdown format check passes. Met (2026-12-29): `[Unreleased]` carries
      the `Changed` entry for filmkit 0.55.1 and edition 2.1.6 was written under `Unreleased`
      (commits f684a38 and b533db1), and `filmkit release` dated it `[2.1.6] - 2026-12-29`
      (commit debe584); the Markdown format check passes.

## 2. Picture words

- [x] 2.1 Declare `content/zh/picture.json` and `content/en/picture.json`. Done when each states
      `words`, every drawn text of that edition by the id its picture code calls, and
      `caption_size` 26, and `content/film.toml` lists both under `[release] sources`. Met
      (2026-12-29): commit 8766f81; zh 441 words, en 466 words, `caption_size` 26 each;
      `content/film.toml` lists both under `[release] sources`.
- [x] 2.2 Rewrite the picture modules. Done when no module imports `L` or `en` from
      `filmkit/timeline.js`, every drawn word is read by `word(id)`, the caption size comes from
      `film.picture.caption_size`, and the film's own per-edition cue phrases and layout values
      come from `picture/film/edition.js`. Met (2026-12-29): commit 8766f81; the `L` calls became
      `word(id)`, `framing/captions.js` reads `film.picture.caption_size`, the cue phrases and
      layout values are read from `picture/film/edition.js`; no module imports `L` or `en` from
      `filmkit/timeline.js`.
- [x] 2.3 Run the picture suite on 0.55.1. Done when `npm test` passes and every module test
      renders both editions. Met (2026-12-29): `mise run check` exit 0 under ticket
      01798496322689733000-33915-d469f2bf74c4c958.json: 27 Node tests passed, including both
      editions' module renders.

## 3. Check and compare

- [x] 3.1 Run `filmkit check` on the sources. Done when it passes, and what it did not judge is
      recorded here. Met (2026-12-29): `filmkit check --read-only` pass on the source at
      cdb51d469930…: 17 documents, 41 section names, 23 quotations; not judged: references zh
      and en (no qualification) and calibration (no recording)
      (`check-sources-216.out`).
- [x] 3.2 Run `mise run check` on the adopted pin. Done when it passes and its counts are recorded
      here. Met (2026-12-29): exit 0 under ticket 01798496322689733000-33915-d469f2bf74c4c958.json
      (admitted 06:19:27, released 06:19:50): dependencies, 27 Node tests, Prettier matched, 11
      pytest passed (`check-216.out`).
- [x] 3.3 Render again and rebuild both editions under 0.55.1 and compare them with release 2.1.5.
      Done when the comparison's result is recorded here and in the Changelog. Met (2026-12-29):
      `filmkit narrate --edition all` exit 0, prove-captions, check-picture (zh 25,981, en 26,491
      frames), render-picture, render-picture-uncaptioned, qualify-renderer:zh (pass, no finding),
      compare-pictures (both pass, 0 findings), package-film, scan-film (over_limit 0),
      validate-picture x4 and `verify --technical-only` pass (tickets 68979, 53828, 337, 69847,
      81955, 14439 and 92069); the drawn-frame digests equal 2.1.5's (zh captioned 87f834cf…,
      uncaptioned 53b74b66…; en captioned 20c829a0…, uncaptioned 421b4b7e…). `filmkit verify
--release build/artifacts/release` against release 2.1.5 refused: "The film-bound sources
      differ from the release manifest" — 0.55.0's breaking change rewrote the picture modules
      under `picture/film/` and added `content/<code>/picture.json` and
      `picture/film/edition.js`, all film-bound sources; the comparison therefore needs a new
      edition, cut as 2.1.6 below.

## 4. Edition 2.1.6

- [x] 4.1 Set `VERSION` to 2.1.6 and write the `Unreleased` Changelog entry. Done when the
      Markdown format check passes. Met (2026-12-29): `VERSION` reads 2.1.6, the entry for the
      engine move, the picture words and the edition was written under `Unreleased` (commit
      f684a38; review sentence b533db1) and dated `[2.1.6] - 2026-12-29` by `filmkit release`
      (commit debe584); the format check passes.
- [x] 4.2 Rebuild both editions at version 2.1.6: `filmkit narrate --edition all`, the heavy nodes
      and `filmkit verify --technical-only`. Done when verify passes both editions with every node
      fresh and passed. Met (2026-12-29): `filmkit plan all` named `entry`, `package-film` and
      `scan-film` stale; `entry` light exit 0; package-film:zh/en exit 0 under ticket
      01798492825032421000-60540-6e573355c8655b23.json (admitted 05:21:05, released 05:26:52);
      scan-film:zh/en exit 0 under ticket 01798493236619854000-23831-f44a46feaf73fefd.json
      (released 05:28:36, over_limit 0); validate-picture x4 light exit 0; `verify
--technical-only` exit 0 under ticket 01798493352949190000-92069-5ecc4bd8de561e45.json
      (released 05:30:51): 670 files hashed, zh and en pass.
- [x] 4.3 Review round 29: `filmkit review prepare --round 29`, an independent review of both
      editions, and `filmkit review record`. Done when every dimension and each overall score is
      95 or more, each of 信, 达 and 雅 passes and no material or minor finding stands. Met
      (2026-12-29): prepare exit 0 under ticket 01798493465315121000-27431-3c635a70513a866f.json
      (released 05:34:21): 25 members, pages pass; two independent Opus 5.6 reviewers wrote
      review-en.json and review-zh.json; record exit 0 under ticket
      01798496225825466000-65673-dcbde77c4d9b8317.json (dry run then record): zh 99.7 (minimum
      96, 1 note ZH-R29-01), en 99.8 (minimum 99, 4 notes EN-R29-01 to EN-R29-04), 0 material and
      0 minor in both; 信, 达 and 雅 pass in both.
- [x] 4.4 Cut edition 2.1.6: `filmkit deliver`, `filmkit release`, `filmkit verify --release`.
      Done when release 2.1.6 is recorded and the release verification passes. Met (2026-12-29):
      deliver exit 0 under ticket 01798496513487943000-11040-71f3839019d3d562.json (released 06:24:46):
      25 members to the macOS Videos delivery folder, all match, three pages pass; `filmkit release
--replace` exit 0 under ticket 01798496735533349000-8470-ce04b1aae7be44dc.json (released
      06:26:30) after the first release refused on the 2.1.5 assets in `build/artifacts/release`:
      version 2.1.6, 21 assets, 79 sources, `content/release.json` and the `[2.1.6] - 2026-12-29`
      section written (commit debe584); `verify --release` exit 0 under ticket
      01798496826078195000-54793-c7de0ca8bbe1eadc.json (released 06:27:09): pass, 670 files
      hashed, every node fresh and passed, release 2.1.6 (`report-216.json`).
- [x] 4.5 Run `mise run check` and `openspec validate adopt-filmkit-0-55-1 --strict`. Done when
      both pass. Met (2026-12-29): `mise run check` exit 0 under ticket
      01798496900577170000-18097-950f2f48a016f089.json (released 06:29:25): dependencies, 27 Node
      tests, Prettier matched, 11 pytest passed (`check-216-final.out`); `openspec validate
adopt-filmkit-0-55-1 --strict` valid, skip_specs with zero deltas accepted.
