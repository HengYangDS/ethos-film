## Context

C-48 moves every governed repository's pinned third-party supply to its latest stable release,
respecting the 24-hour release age (R-1). This repository's earlier attempt was refused by its own
`film-sources` gate: filmkit 0.58.0's release record pinned Vale 3.33.1 and the lock's
annotated-types and pyyaml. filmkit 0.59.0 moved its record to Vale 3.33.2 and annotated-types
0.9.0 but still names pyyaml 6.0.4.

## Goals / Non-Goals

Goals: adopt filmkit 0.59.0, move the supply it releases to the latest admitted versions, and
keep the gate passing. Non-goals: changing the film supply, source content or other tool pins.

## Decisions

- The engine constraint list follows filmkit 0.59.0's `released.json`, so `filmkit check` holds
  the lock to the engine's record.
- `pyyaml` stays at 6.0.4 through `[tool.uv] constraint-dependencies`, as the gate's refusal
  states, with a comment pointing to `filmkit` `src/filmkit/released.json`; pyyaml 6.0.5 is the
  one deferred item, owned by filmkit's next supply refresh and rechecked on 2027-01-15.

## Risks / Trade-offs

The filmkit move from 0.58.0 to 0.59.0 may change the gate's behaviour; the full proof decides.
