## Context

See [proposal.md](proposal.md). filmkit 0.60.0 was adopted pin-only with the new flow primitive
left out of this repository's drawing code (`adopt-filmkit-0-60-0`). The shared library
`filmkit/picture/library/drawing/flows.js` was derived from this film's `links.js` and is
imported as `filmkit/drawing/flows.js`; it reads the film's palette through `film/palette.js`.

## Goals / Non-Goals

**Goals:** the film draws its flows with the shared primitive, the duplicate is gone, and the
motion audit sees the film's flows (`report.flows`).

**Non-Goals:** changing any flow's pace, period, size, colour or timing; changing the declared
`picture.motion.pace_limit`.

## Decisions

1. **Re-export from `links.js`.** Callers keep importing `flowClock`, `flowAlong` and `FLOW_*`
   from `picture/film/drawing/links.js`; only that module changes. The shared primitive adds
   the audit phase (`window.FILMKIT_FLOW_PHASE`, 0 by default) and pushes `layout.flows`, and
   otherwise draws the same dots, so the films should stay byte-identical.
2. **Equal films → pin-like record; a differing film or a refused flow → stop for the owner.**
   The rebuild is compared with release 2.1.9 by SHA-256 and the motion audit's flow report is
   read.

## Risks / Trade-offs

- [The shared primitive draws differently] → the comparison with 2.1.9 detects it; a differing
  film stops for the owner.
- [The flow audit refuses a flow over the declared pace limit] → the finding is reported to the
  owner with the affected window; no pace or design change is made without the owner's word.

## Outcome

Accepted; the owner chose to fix the two flow spots and cut edition 2.2.0 (2027-01-01 11:08).
`links.js` re-exports the shared primitive and `playback.js` publishes `layout.flows` in
`window.__filmLayout`. With flows published, `check-picture` refused three flows over the
film's declared pace limit of 450 px/s on 2.1.9's picture design: zh 07 625.10–626.03 s at
476 px/s (en 07 621.23–622.17 s, 476 px/s) on the duty-to-owner link while the columns glide
(`p07/owners.js`), and zh 08 692.77–693.43 s at 11019 px/s where the release stage's rail flow
cut in left of the handoff's (`p08/rail.js`). The fixes: in scene 07 the link's flow gives its
pace to the crossing glide (`crossYield`, `timing/pauses.js`); in scene 08 the handoff rail's
extent is shared from `p08/lane.js` and the release and publish stages offset the flow clock
(`railClock`, `p08/release.js`) so the point continues across the stage cut. Both editions pass
`check-picture` with flows published, no pace finding and a worst of 440 px/s (zh 07 440,
zh 08 305, en 07 440). The rebuilt films differ from 2.1.9's; captions, transcripts and covers
are byte-identical. Edition 2.2.0 is cut from this Change.
