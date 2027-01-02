## Context

See [proposal.md](proposal.md). Edition 2.2.0 (`adopt-shared-flow-primitive`) made scene 08's
rail flow continue across the handoff/release cut and scene 07's link flow yield to the
crossing glide. Both fixes carry the same values in more than one place.

## Goals / Non-Goals

**Goals:** one named source for each value; the rail's flow geometry (period, continuing clock)
lives in `rail.js` beside `railFlow`; the rebuilt films are byte-identical to 2.2.0.

**Non-Goals:** changing any drawn position, time or pace; touching the other scenes' literals.

## Decisions

1. **`railFlow(t, x0, x1, { continues })`.** `continues` names the earlier rail by its start
   `x0` and its `longest` stretch and the cut time `at`; `rail.js` derives the period with
   `railPeriod(longest)` and offsets the clock so the point stands where the earlier rail's
   stood at the cut. `release.js` keeps only `doneAt + STAGE_CUT` and the handoff rail's
   exported ends.
2. **Handoff geometry named in `lane.js`.** The numbers the handoff stage already used become
   `HANDOFF_FIRST`, `HANDOFF_SECOND`, `HANDOFF_LEAN`, `HANDOFF_REACH`, `HANDOFF_PAST`,
   `HANDOFF_GAP`; `HANDOFF_RAIL` and `HANDOFF_LONGEST` derive from them.
3. **Glide values named once in `owners.js`.** `glideAt`, `glideWay`, `glideLeast` feed both
   `glideShare` and `crossYield`.

## Risks / Trade-offs

- [The refactor changes a drawn position] → the rebuild is compared with the v2.2.0 published
  films and documents by SHA-256; a difference stops the work.

## Outcome

The rebuilt films, captions, transcripts and covers are byte-identical to release 2.2.0's
(comparison in `build/evidence/name-flow-geometry/comparison.md`): no edition is cut. `npm test`
(27 pass) and `mise run check` pass; the Change is archived and proven, then `ethos land`,
`ethos land --closeout` and `ethos publish` of `dev`.
