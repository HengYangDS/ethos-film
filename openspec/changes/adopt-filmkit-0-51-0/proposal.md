## Why

filmkit 0.51.0 lets a film hold its sound gate to findings that reviewers named, and says that no
film's output bytes change. The repository takes each engine release so that its checks run on the
current one. filmkit asks a film to rebuild and compare under its own reproduction standard before it
adopts a release; it asks for no new edition where the films come out equal. On 24 December 2026 the
owner chose to rebuild and compare first, and to publish the pin alone if the films are equal.

## What Changes

- Move the `filmkit` pin from v0.50.0 to v0.51.0 in `pyproject.toml`, lock it, and let
  `filmkit adopt` write the version that `NOTICE` names.
- Rebuild both editions under 0.51.0 and compare them with release 2.1.3.
- Record the move under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `film-reproduction` already states that the engine is one pinned release, so `.openspec.yaml`
sets `skip_specs: true`.

## Impact

`pyproject.toml`, `uv.lock`, `NOTICE` and `CHANGELOG.md`. Out of scope: a new edition,
review round, delivery or release of the films, which stay edition 2.1.3; `VERSION`,
`content/release.json` and the release pages; and keeping calibration recordings for the new check,
which would be a Change of its own.
