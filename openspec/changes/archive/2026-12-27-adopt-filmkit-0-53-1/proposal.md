## Why

filmkit 0.53.1 (published 2026-12-27 08:35 CST) is a maintenance release that repairs two
defects and moves its declared tool supply. `filmkit release --json` wrote a path object that
JSON could not serialize; the headless audits kept a stored text-metrics table written by
another engine because `current_table` compared only the stylesheet and fonts digests. Under
0.53.0 that stale table (written by 0.52.1, without the per-glyph ink) made
`compare-pictures:zh` refuse with the old caption band 956–984; this repository moved the table
aside and rebuilt, and reported the defect. 0.53.1 records the writing engine's version in the
table and rebuilds it when another engine wrote it. It also names ETHOS 0.3.0-beta.1, node
26.15.1, python 3.14.11, uv 0.14.0 and Vale 3.33.1, and moves `puppeteer-core` to 26.3.0,
`@puppeteer/browsers` to 3.3.3 and `prettier` to 3.10.3; no command, gate or film behavior
changes. The repository takes each engine release so that its checks run on the current one.
As for 0.51.0 and 0.53.0, the rebuild and comparison against release 2.1.3 come first, and the
pin alone is published if the films are equal.

## What Changes

- Move the `filmkit` pin from v0.53.0 to v0.53.1 in `pyproject.toml` and lock it; let
  `filmkit adopt` move `puppeteer-core`, `@puppeteer/browsers` and `NOTICE` to the versions it
  declares, move the Vale pin to 3.33.1, and hold the engine's runtime (16 packages, mlx and
  mlx-metal among them) at the versions 0.53.1 was released on in `[tool.uv]
constraint-dependencies`, as `filmkit check` requires.
- Render both editions again under 0.53.1 and compare them with release 2.1.3.
- Record the move under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `film-reproduction` already states that the engine is one pinned release, so `.openspec.yaml`
sets `skip_specs: true`.

## Impact

`pyproject.toml`, `uv.lock`, `package.json`, `package-lock.json`, `NOTICE`,
`.config/mise/config.toml`, `.config/mise/mise.lock` and `CHANGELOG.md`. Out of scope: a new
edition, review round, delivery or release of the films, which stay edition 2.1.3; `VERSION`,
`content/release.json` and the release pages; and the records that earlier engines wrote, which
stay as they were written.
