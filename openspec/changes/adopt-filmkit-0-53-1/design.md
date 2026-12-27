## Context

See [proposal.md](proposal.md). The tag `v2.1.3` pins filmkit 0.50.0 and rebuilds the published
films; `dev` moves from 0.53.0 to 0.53.1 without a release. 0.53.1 repairs the two defects named
in its changelog and moves the supply it declares; the changelog says no command, gate or film
behavior changes. Under 0.53.0 the rebuild and comparison passed after the stale text-metrics
table (written by 0.52.1) was moved aside by hand; 0.53.1 makes the engine rebuild that table
itself.

## Goals / Non-Goals

**Goals:**

- Every check and proof of this repository runs on filmkit 0.53.1.
- A rebuild under 0.53.1, in which every picture is rendered again, meets the reproduction
  standard against release 2.1.3.
- The published edition and its record stay as they are.

**Non-Goals:**

- A new edition of films that did not change.

## Decisions

1. **Rebuild and compare, then publish the pin alone.** One alternative was the pin with no
   rebuild, which filmkit's `CONTRIBUTING.md` does not allow; the other was edition 2.1.4 with
   its own review round, delivery and release, for films equal to the edition before. The
   `film-reproduction` specification lets a rebuild that meets its standard inherit the published
   review, so no review round is due. This is the course the owner chose for 0.51.0 on 24 December
   2026, taken again for this release.
2. **The lane renders again and rebuilds; no clean clone is made.** 0.53.1 says no film behavior
   changes, but its engine version differs from the one that wrote the 0.53.0 records, so those
   records are stale and the rebuild runs from narration again. The comparison needs the engine
   and the release's 21 assets, staged in the lane and equal to `content/release.json`. A clean
   clone proves a tag, and this Change cuts none.
3. **A difference stops the Change.** If a check under 0.53.1 refuses these sources, or a film
   differs, the pin stays at 0.53.0 and the owner decides again.

## Risks / Trade-offs

- [`dev` names a newer engine than the one that built 2.1.3] → the Changelog says so, and the tag
  `v2.1.3` stays the way to reproduce the release as it was cut.
- [The render receipts of 2.1.3 were written by 0.50.0 and are fresh only under that engine] → the
  rebuild under 0.53.1 writes its own receipts for the comparison; the published record is not
  rewritten.
- [0.53.1 moves the declared tool supply, including Vale to 3.33.1 and the engine's Python runtime] →
  the lane moves the Vale pin, holds the 16 runtime packages in `[tool.uv]`
  constraint-dependencies as `filmkit check` asks, and runs `mise run check` on the moved
  toolchain; a refusal stops the Change.
