## Context

See [proposal.md](proposal.md). The tag `v2.1.3` pins filmkit 0.50.0 and rebuilds the published
films; `dev` moves on to 0.51.0 without a release.

## Goals / Non-Goals

**Goals:**

- Every check and proof of this repository runs on filmkit 0.51.0.
- The published edition and its record stay as they are.

**Non-Goals:**

- A new edition, or a claim that 0.51.0 has rebuilt these films.

## Decisions

1. **The pin moves alone.** The alternative was a full rebuild as edition 2.1.4: about seven hours for
   2.1.3, a review round, and films whose streams equalled the edition before. The release record
   lists 76 sources and none is a lock or a manifest, so it stays true. The owner chose this on
   24 December 2026; a rebuild stays possible at any later time.
2. **A difference stops the Change.** If a check under 0.51.0 refuses these sources or the release
   record, the pin stays at 0.50.0 and the owner decides again.

## Risks / Trade-offs

- [`dev` names a newer engine than the one that built 2.1.3] → the Changelog says so, and the tag
  `v2.1.3` stays the way to reproduce the films.
- [The claim that no output byte changes is filmkit's own, and is not measured here] → nothing is
  published from the new engine; the next rebuild compares its streams with 2.1.3's.
