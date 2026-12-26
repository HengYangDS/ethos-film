# Proposal

## Why

ETHOS 0.3.0-beta.1 was published on 2026-12-26 at 00:12:51 UTC as a pre-release, tagged
`v0.3.0-beta.1` (annotated tag `c2788643`, peeling to `c007b0881`), with the release declaration
`ethos-0.3.0-beta.1.mise.toml`. The owner's rule R-68 asks every governed repository to move its
pin to each new ETHOS release at once. The same release carries the shared rule of Change
`measures-serve-their-outcome` (the design rule on derived measures and protected outcomes).
This repository pins ETHOS 0.2.0, node 26.14.0, python 3.14.10, uv 0.13.13 and Vale 3.31.0;
C-48 moves each to the latest stable release. `filmkit check` refuses Vale 3.33.1 (the engine's
register check runs Vale 3.31.0) and a `uv.lock` holding the engine's runtime at other versions,
so those two stay and their moves split into their own Change.

## What Changes

- Move `"github:HengYangDS/ethos"` in `.config/mise/config.toml` from 0.2.0 to 0.3.0-beta.1; move
  node from 26.14.0 to 26.15.1, python from 3.14.10 to 3.14.11 and uv from 0.13.13 to 0.14.0;
  keep `"github:vale-cli/vale"` at 3.31.0; regenerate `.config/mise/mise.lock` with native
  `mise lock` for the declared platforms.
- Keep `uv.lock` at the packages filmkit 0.51.0 was released on; `uv lock --upgrade` would move
  the engine's runtime past the versions `filmkit check` accepts.
- Apply the paradigm repair (`ethos lane repair-paradigm --apply`) so `openspec/config.yaml`'s
  design rules begin with the new shared design rule on derived measures and protected outcomes.
- Rebind the repository runtime to 0.3.0-beta.1 through `ethos hook install`.
- Record the move under `Unreleased` in `CHANGELOG.md`.

**BREAKING**: none. No command, output or film content changes.

Out of scope: the workflow pins supplied by the ETHOS model, which regenerate after ETHOS's
model moves; the adoption of filmkit 0.52.0, which the repository's own lane carries; the Vale
3.33.1 and `uv.lock` supply moves, which wait for a filmkit release that admits them; the
publication to the forge and the Lane's retirement, which follow landing.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None (`skip_specs`). The Change moves pins and locked packages, it changes no behaviour the
specs state.

## Impact

The toolchain pin, its lock and the changelog move; `uv.lock` stays as it is.
