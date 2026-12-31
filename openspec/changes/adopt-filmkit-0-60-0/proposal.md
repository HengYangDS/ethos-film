## Why

filmkit 0.60.0 (latest stable, released 31 December 2026) adds the shared flow primitive
(`flowClock`, `flowAlong`, `FLOW_*`) and makes the motion audit judge a flow on a moving way
at every phase of its clock, refusing a window whose worst phase is over the film's declared
pace limit; a composition that publishes no flows is recorded as not publishing them. This
repository pins filmkit 0.59.0.

## What Changes

- Adopt filmkit 0.60.0 (`filmkit adopt v0.60.0`, `uv lock`), run `filmkit check` and rebuild both
  editions.
- Compare the rebuilt films with release 2.1.9: if they are equal, the pin lands alone; if a
  film differs, stop and report to the owner.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`pyproject.toml`, `NOTICE`, `uv.lock`; an edition only if the films differ from 2.1.9.
