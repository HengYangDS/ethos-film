## Why

The published edition 2.1.7 CHANGELOG entry and the release-page notes cite the English review
round 30 as "99.7 with five notes", the result of the first round-30 review of the pre-cut
films. Round 30 was then re-prepared and re-reviewed on the 2.1.7-stamped films, and the
recorded review (`filmkit review record`) is 99.8 with four notes (the version-stamp note no
longer applies). The released record should state the recorded result.

## What Changes

- The `[2.1.7]` entry in `CHANGELOG.md` states the recorded round-30 result: the English review
  scored 99.8 with four notes and no material finding.
- `v2.1.7` is re-created at the corrected commit with `ethos land --retag` and the release page
  is published from it, so the tagged changelog and the page carry the recorded numbers.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`CHANGELOG.md` (the `[2.1.7]` entry). No film, script, picture, narration, caption, release record or manifest
changes; `filmkit verify --release` stays valid on the corrected tree.
