## Why

filmkit 0.50.0 was published on 22 December 2026. It carries one Change, `conform-to-the-screen-surface`:
every filmkit command renders its result as the Screen Surface contract states, one JSON document on
standard output for a tool and a human frame for the `filmkit` verb, with progress and diagnostics as
structured log records on standard error. What each command computes and records is unchanged, and the
release record (npm and Python versions) equals v0.49.1's. filmkit's release notes say a film pinned to
v0.49.1 moves its tag to v0.50.0 and rebuilds its records under the new engine version; with `dev` at
`c079eae` this Change moves the film to v0.50.0 and records release 2.1.3.

## What Changes

- Pin filmkit v0.50.0 in `pyproject.toml` and `uv.lock`, and write the document versions the release
  record states with `filmkit adopt v0.50.0` (`NOTICE` names filmkit 0.50.0; the npm pins and the other
  document versions equal v0.49.1's).
- Set `VERSION` to 2.1.3, write the release's changelog section under `[Unreleased]` as fields, rebuild
  both editions under v0.50.0, hold review round 26 over the rebuilt films, deliver them and record the
  release with `filmkit release`.
- No film word, narration take, caption, picture law or palette value changes; the rebuilt films'
  streams and creation date equal 2.1.2's and only the version tag states 2.1.3.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The film's sources, words, narration, captions and picture laws do not change; only the engine
release and the records it rebuilds change, so `.openspec.yaml` sets `skip_specs: true`.

## Impact

Tracked: `pyproject.toml`, `uv.lock`, `NOTICE`, `VERSION`, `CHANGELOG.md`, `content/release.json` (when
`filmkit release` rewrites it) and the documents `filmkit adopt` updates if any. Below `build/` only: the
rebuilt run records, review round 26, the staged release assets and the rebuild comparison. Out of scope:
the words, narration, captions and the picture's drawn frames; the `v2.1.0`, `v2.1.1` and `v2.1.2`
pages; filmkit itself; and the `[screen] modules` declaration, which lands with an ETHOS pin upgrade to
v0.2.0-beta.18 or later.
