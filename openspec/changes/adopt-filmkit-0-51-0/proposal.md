## Why

filmkit 0.51.0 lets a film hold its sound gate to findings that reviewers named, and says that no
film's output bytes change. The repository takes each engine release so that its checks run on the
current one. The three moves before this one rebuilt the films each time; this release gives no
reason to, and no specification or gate here asks for a rebuild when only the engine's pin moves. On
24 December 2026 the owner chose to move the pin alone.

## What Changes

- Move the `filmkit` pin from v0.50.0 to v0.51.0 in `pyproject.toml`, lock it, and let
  `filmkit adopt` write the version that `NOTICE` names.
- Record the move under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `film-reproduction` already states that the engine is one pinned release, so `.openspec.yaml`
sets `skip_specs: true`.

## Impact

`pyproject.toml`, `uv.lock`, `NOTICE` and `CHANGELOG.md`. Out of scope: rebuilding, reviewing,
delivering or releasing the films, which stay edition 2.1.3 as filmkit 0.50.0 built it; `VERSION`,
`content/release.json` and the release pages; and keeping calibration recordings for the new check,
which would be a Change of its own.
