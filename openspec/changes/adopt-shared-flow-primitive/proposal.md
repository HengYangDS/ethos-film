## Why

filmkit 0.60.0's shared drawing library now holds the flow primitive (`flowClock`, `flowAlong`,
`FLOW_PACE`, `FLOW_EVERY`, `FLOW_SOONEST`, `FLOW_EDGE`) that this film's own
`picture/film/drawing/links.js` carries as a private copy, and it publishes each flow it draws
in `layout.flows` so the motion audit can judge a flow on a moving way at every phase of its
clock. The private copy keeps the film on a duplicate of the shared code and keeps its flows
outside the audit.

## What Changes

- `picture/film/drawing/links.js` imports the flow primitive from `filmkit/drawing/flows.js`
  and re-exports it, and drops its own copy.
- Rebuild both editions and compare with release 2.1.9; the motion audit's flow report is read.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`picture/film/drawing/links.js`; an edition only if the films differ from 2.1.9 or the flow
audit refuses a flow over the declared pace limit.
