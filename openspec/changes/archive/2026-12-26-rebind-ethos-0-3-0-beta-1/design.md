# Design

## Context

`.config/mise/config.toml` pins node 26.14.0, python 3.14.10, uv 0.13.13, `github:vale-cli/vale`
3.31.0 and `github:HengYangDS/ethos` 0.2.0, locked for five platforms. `uv.lock` holds the Python
packages.

## Goals / Non-Goals

**Goals:**

- The ETHOS pin names 0.3.0-beta.1 and the lock holds its archives for the declared platforms with
  provenance.
- node is 26.15.1, python is 3.14.11 and uv is 0.14.0.
- Vale stays 3.31.0 and `uv.lock` stays at filmkit 0.51.0's released packages.
- `openspec/config.yaml` carries the new shared design rule on derived measures.

**Non-Goals:**

- Moving the workflow pins the ETHOS model supplies, adopting filmkit 0.52.0, or moving Vale and
  `uv.lock` while filmkit refuses them.
- Changing any command, output or film content.

## Decisions

### 1. One Change for the pin, the shared rule and the admitted tool moves

R-68 moves the pin at once; the tool moves that filmkit admits and the shared rule join the same
repository Change so this repository sees one landing.

### 2. The shared rule arrives through repair-paradigm

`ethos lane repair-paradigm --apply` writes the paradigm's common design rules first in
`openspec/config.yaml` and keeps the repository's own rules after them; it reported `pass
repaired` with one edit.

### 3. Vale and `uv.lock` stay

`filmkit check` refuses Vale 3.33.1 because the engine's register check runs Vale 3.31.0, and
refuses a `uv.lock` holding the engine's runtime at other versions than filmkit 0.51.0 was
released on (17 packages after `uv lock --upgrade`). The pin move lands first and these two
supply moves split into their own Change.

## Risks / Trade-offs

- A new ETHOS release or package version can change behaviour the suite relies on -> the Change
  lands only after `mise run check`, readiness and the full proof pass on the lane head. If a
  supply upgrade adds a gap, the pin move lands first and the upgrade is split into its own
  Change.
