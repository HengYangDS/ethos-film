## Context

See [proposal.md](proposal.md). The tag `v2.1.3` pins filmkit 0.50.0 and rebuilds the published
films; `dev` moves on to 0.51.0 without a release.

## Goals / Non-Goals

**Goals:**

- Every check and proof of this repository runs on filmkit 0.51.0.
- A rebuild under 0.51.0 meets the reproduction standard against release 2.1.3.
- The published edition and its record stay as they are.

**Non-Goals:**

- A new edition of films that did not change.

## Decisions

1. **Rebuild and compare, then publish the pin alone.** One alternative was the pin with no rebuild,
   which filmkit's `CONTRIBUTING.md` does not allow; the other was edition 2.1.4 with its own review
   round, delivery and release, for films equal to the edition before. The `film-reproduction`
   specification lets a rebuild that meets its standard inherit the published review, so no review
   round is due. The owner first chose the pin alone, on this session's wrong statement that no rule
   asked for a rebuild, and chose this course once the rule was put to him, on 24 December 2026.
2. **The lane rebuilds; no clean clone is made.** The comparison needs the engine and the release's
   21 assets, staged in the lane and equal to `content/release.json`. A clean clone proves a tag, and
   this Change cuts none.
3. **A difference stops the Change.** If a check under 0.51.0 refuses these sources, or a film
   differs, the pin stays at 0.50.0 and the owner decides again.

## Risks / Trade-offs

- [`dev` names a newer engine than the one that built 2.1.3] → the Changelog says so, and the tag
  `v2.1.3` stays the way to reproduce the release as it was cut.
