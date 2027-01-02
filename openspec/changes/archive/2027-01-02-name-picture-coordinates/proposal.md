## Why

The picture code names each scene's main layout at the top of its module, but many positions
are still bare literals at the call sites: the frame axis is written `960` 147 times in 25
files while `FRAME_WIDTH = 1920` sits in `palette.js`, a centred element is placed as `X - 100`
beside a width of `200`, and rows, offsets and anchors are repeated or hand-added. Each place
that decides a position should have one named source, and values related by geometry should
derive from it, so a moved element moves everything that follows it and a reader sees what a
number is.

## What Changes

- `picture/film/palette.js`: exports the frame's size and its two centre lines beside
  `FRAME_WIDTH`: `FRAME_HEIGHT`, `FRAME_AXIS`, `FRAME_CY`.
- Every picture module: inline coordinate literals (positions, anchors, offsets, pitches,
  spans, box extents) become named layout values at the module top, derived from each other
  where they are related; the frame axis, the frame's vertical centre and its width and height
  use the shared names. Stroke widths, radii, type sizes, opacities, times, ratios and counts
  are not coordinates and stay as they are.

No drawn position, size, time or pace changes; the rebuilt films must be byte-identical to
release 2.2.0.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`picture/film/palette.js` and the picture modules under `picture/film/`; no edition if the
rebuilt films are byte-identical to 2.2.0.
