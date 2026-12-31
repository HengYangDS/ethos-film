## Why

The owner asked on 2026-12-25 and again on 2026-12-30 that every governed repository's pinned
third-party supply move to its latest stable release (C-48). This repository's engine filmkit
0.58.0 and the packages it pins held back the rest of the supply; filmkit 0.59.0 is published
with Vale 3.33.2 and annotated-types 0.9.0.

## What Changes

- `pyproject.toml`: the filmkit pin moves from tag v0.58.0 to v0.59.0, and the engine's
  constraint list follows filmkit 0.59.0's `released.json` (annotated-types 0.9.0 via the lock,
  httpcore2 and httpx2 2.18.4, regex 2026.12.31, typer 0.30.3). `pyyaml` is held at 6.0.4
  because filmkit 0.59.0 still released on it; the comment names that source.
- `uv.lock`: relocked (filmkit 0.59.0, annotated-types 0.9.0, httpcore2 and httpx2 2.18.4,
  regex 2026.12.31, typer 0.30.3; pyyaml stays 6.0.4).
- `.config/mise/config.toml` and `.config/mise/mise.lock`: Vale moves from 3.33.1 to 3.33.2.
- `NOTICE`: names filmkit 0.59.0.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None.

## Impact

Locked supply only; no source, film content or publication changes. `pyyaml` 6.0.5 stays
deferred until filmkit refreshes its own supply (recheck 2027-01-15).
