## Why

Edition 2.2.0 fixed two flow speeds (`adopt-shared-flow-primitive`) with hand-set geometry: the
glide the columns make in scene 07 is written twice in `p07/owners.js` (once for `glideShare`,
once for `crossYield`), the handoff rail's numbers are bare literals exported from `p08/lane.js`
for `p08/release.js`, and `release.js` recomputes the flow period and the clock offset itself
instead of using `rail.js`'s. Each fact should have one named source.

## What Changes

- `p07/owners.js`: the glide's time, distance and least time are named once and passed to both
  `glideShare` and `crossYield`.
- `p08/lane.js`: the handoff geometry (the two Agents' places, the lean, the rail's reach and
  past, the link gap) is named; the rail's ends and longest stretch derive from those names.
- `p08/rail.js`: exports `railPeriod(longest)`; `railFlow` takes `continues` (the earlier rail
  and the cut time) and computes the continuing clock itself.
- `p08/release.js`: drops its own period and clock arithmetic; both stages pass `continues`.

No film, caption, transcript or cover changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`picture/film/scenes/p07/owners.js`, `picture/film/scenes/p08/lane.js`, `rail.js`, `release.js`;
no edition if the rebuilt films are byte-identical to 2.2.0.
