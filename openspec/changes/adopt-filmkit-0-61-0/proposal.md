## Why

filmkit 0.61.0 (latest stable, released 31 December 2026) writes the host's memory (swap in
use and memory pressure) at the start and end of each run record, and its `CONTRIBUTING.md`
names the checks to run before a Change is archived and the places a new drawing-library module
is entered. This repository pins filmkit 0.60.0.

## What Changes

- Adopt filmkit 0.61.0 (`filmkit adopt v0.61.0`, `uv lock`), run `filmkit check` and rebuild both
  editions.
- Compare the rebuilt films with release 2.2.0: if they are equal, the pin lands alone; if a
  film differs, stop and report to the owner.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`pyproject.toml`, `NOTICE`, `uv.lock`; an edition only if the films differ from 2.2.0.
