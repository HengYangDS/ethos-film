## Why

Edition 2.1.7 was cut after review round 30 had been prepared, reviewed and recorded on
2.1.6-stamped films; `VERSION` moved to 2.1.7 afterwards, `filmkit deliver` refused because the
review did not cover the delivered build, and the re-review's numbers were never written into
the changelog. The published tag cannot be moved in ETHOS, so edition 2.1.8 was cut to state the
recorded review. `CONTRIBUTING.md` describes the review and release commands but not the order
that avoids this.

## What Changes

- `CONTRIBUTING.md` states in its review paragraph that an edition's `VERSION` and changelog
  entry are set before `filmkit review prepare`, because the films carry the version and a later
  change makes the recorded review cover an earlier build; and that the recorded round's scores
  are written into the changelog only after `filmkit review record`.
- `CONTRIBUTING.md` states in its release section that a published release tag is not moved: a
  correction after publication lands on the accepted branch and, when it must reach a tagged
  changelog or page, in the next edition.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`CONTRIBUTING.md` only.
