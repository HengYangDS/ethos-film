## Why

Tag `v2.1.7` is immutable in ETHOS and its tagged `CHANGELOG.md` was written at the cut, before
round 30 was re-run on the 2.1.7-stamped films, so it cites the first run's numbers (English
99.7 with five notes) where the recorded review is 99.8 with four notes. Edition 2.1.8 is cut
so that a release tag's changelog and its release page state the recorded review.

## What Changes

- `VERSION` moves from 2.1.7 to 2.1.8 and `CHANGELOG.md` opens an `[Unreleased]` `### Changed`
  entry stating that the films are re-stamped only: no script, narration, picture, caption,
  transcript or cover changes.
- `entry`, `package-film` and `scan-film` are rebuilt for the new version stamp; review round 31
  reviews the rebuilt films; `filmkit deliver`, `filmkit release` and `filmkit verify --release`
  cut 2.1.8.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`VERSION`, `CHANGELOG.md`, `content/release.json` (through `filmkit release`) and the
version-stamped package records. No drawn frame, soundtrack, caption or transcript changes.
