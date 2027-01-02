## Context

See [proposal.md](proposal.md). Edition 2.2.0's flow geometry was named in `name-flow-geometry`;
the rest of the picture code still places elements with bare numbers inside function bodies.
The picture is drawn on a fixed 1920 × 1080 frame, so every position is a number in that frame
and a bare one carries no meaning.

## Goals / Non-Goals

**Goals:** no hand-set coordinate literal at a call site; every position, anchor, offset and
box extent named once at its module top with a comment where the geometry is not obvious;
values related by geometry derived from one source (symmetry about the frame axis, rows from
a pitch, a box from its centre and extent); the frame's size and centre lines from one shared
source; the rebuilt films byte-identical to 2.2.0.

**Non-Goals:** changing any drawn position, size, time or pace; naming stroke widths, radii,
type sizes, opacities, ratios, counts or timing values; moving layout between modules.

## Decisions

1. **Frame constants in `palette.js`.** `FRAME_WIDTH = 1920` is already there; add
   `FRAME_HEIGHT = 1080`, `FRAME_AXIS = FRAME_WIDTH / 2` (960) and `FRAME_CY = FRAME_HEIGHT / 2`
   (540). `960` and `540` are the frame axis and centre only where they mean the frame; a local
   value that happens to equal one keeps its own name.
2. **One layout block per module.** Each module declares its layout at the top, in the form the
   module already uses (a layout object or named constants), and derives related values there:
   centred boxes from half their extent, symmetric pairs as `FRAME_AXIS ± d`, rows from a pitch.
3. **Only coordinates move.** Positions, offsets, anchors, pitches, spans and the extents of
   boxes that carry a position are named; widths of strokes, radii, type sizes, opacities,
   ratios, counts and times are left where they are.
4. **Equality by rebuild.** A pure refactor is accepted by rebuilding both editions and
   comparing every asset with release 2.2.0 by SHA-256.

## Risks / Trade-offs

- [A refactor changes a drawn position] → the rebuild is compared with the v2.2.0 published
  films and stops the work on any difference.
- [Renaming an exported value breaks a consumer] → exported names stay; only their definitions
  change.

## Outcome

The rebuilt films, captions, transcripts and covers are byte-identical to release 2.2.0's (16 of 16
assets; comparison in `build/evidence/name-picture-coordinates/comparison.md`): no edition is cut.
`npm test` (27 pass) and `mise run check` pass; the Change is archived and proven, then `ethos land`,
`ethos land --closeout` and `ethos publish` of `dev`.
