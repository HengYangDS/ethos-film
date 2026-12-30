## Why

filmkit 0.58.0 (latest stable, released 30 December 2026) adds a film declaration
`[text_review] required = true` that refuses narration without a passed text review; a film that
does not declare the table behaves as before. This repository pins filmkit 0.57.0.

## What Changes

- Adopt filmkit 0.58.0 (`filmkit adopt v0.58.0`, `uv lock`), run `filmkit check` and rebuild both
  editions.
- Compare the rebuilt films with release 2.1.9 under the reproduction standard: if they are
  equal, the pin lands alone; if a film differs, stop and report to the owner.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`pyproject.toml`, `NOTICE`, `uv.lock`; an edition only if the films differ from 2.1.9.
