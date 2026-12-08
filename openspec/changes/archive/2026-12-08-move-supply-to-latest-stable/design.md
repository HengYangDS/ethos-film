## Context

See [proposal.md](proposal.md). Each resolver already holds the 24-hour release age in its own
configuration: Mise's `minimum_release_age = "24h"`, npm's `min-release-age=1` in
`.config/npm/npmrc` and uv's `exclude-newer = "24 hours"`. Each direct dependency is pinned
exactly, so a newer release enters only when a pin changes; the two locks hold the transitive
packages. `.config/ci/verification.toml` holds the hosted jobs' Mise in `[supply] mise_version`,
and ETHOS's common model generates the pipelines from it.

The supply reaches the films in two places. HyperFrames renders every picture through
`puppeteer-core` and its browser, and `sharp` reads images; the narration runs the `filmkit`
engine, whose own pins are exact, so in this repository's lock only the engine's transitive
packages move, among them `transformers` and `huggingface-hub`.

## Goals / Non-Goals

**Goals:**

- Every third-party pin and every locked package at its latest stable release that is at least 24
  hours old when the resolvers run, except the holds the proposal names.
- A statement, from a rebuild of both editions, of what the moved supply changes in the films.

**Non-Goals:**

- Moving the `filmkit` engine, the Python line or any gate, check or runner declaration.
- Re-releasing the films: the comparison describes a later build, it does not replace 2.0.1.

## Decisions

1. **Each resolver writes its own lock.** npm writes `package-lock.json` from the moved pins with
   `npm install --package-lock-only` and then `npm update --package-lock-only`, uv writes `uv.lock`
   with `uv lock --upgrade`, and `mise upgrade --bump node uv` writes the Mise configuration and its
   lock. Each resolver's own age refuses a younger release. Compared: a version list applied by
   hand, which could not be trusted to satisfy the locks' integrity fields.
2. **`puppeteer-core` follows HyperFrames.** HyperFrames 0.9.46 declares `puppeteer-core` ^25.10.0;
   a direct 26.0.0 would install a second copy beside the one HyperFrames drives. The film keeps one
   browser driver at 25.19.0, the newest 25 release, and `@puppeteer/browsers` at the 3.3.0 that it
   pins. Compared: taking 26.0.0, which the owner's direction would otherwise ask for, at the cost of
   two drivers of different majors in one picture build.
3. **HyperFrames stays with the engine, and `undici` stays on HyperFrames' line.** The engine
   v0.22.3 renders only with the HyperFrames its `RENDERER_VERSION` names, 0.9.46, and refuses a
   film that installs another (`require_renderer`); a first build of this lane with 0.10.17 stopped
   at `stage-picture` with that refusal. HyperFrames 0.9.46 pins `undici` 7.30.1, and the override
   selects 7.30.5, the newest 7 release at the 24-hour age. Compared: HyperFrames 0.10.17 with
   `undici` 8.14.1, which the engine refuses; and moving the engine, which the Non-Goals exclude.
4. **The hosted Mise moves through the projection.** Only `[supply] mise_version` changes by hand;
   the generated workflow takes exactly the patch that `ethos lane project` previews.
5. **The films are rebuilt and compared.** The picture and narration chains read the moved
   packages, and the repository's check does not render. Both editions are built from the tracked
   sources with the moved supply and compared with the released 2.0.1 under the reproduction
   standard; the Changelog states which packaged files keep their SHA-256 and which change.

## Risks / Trade-offs

- [`puppeteer-core` 25.19 or `sharp` 0.35.6 changes a frame] → the rebuild's picture validation and
  its comparison with 2.0.1 name every changed file; the December edition reviews the difference.
- [A new `transformers` changes a take] → the narration's own judgement and the comparison read
  every take; a changed take is recorded, not hidden.
- [Mise 2026.12.4 changes the hosted bootstrap] → the proposal's hosted runs on both Forges qualify
  it before landing.

## Migration Plan

The Change lands on `dev` in its own lane and ships with the December edition. Rollback is the
revert of its commits; no stored state changes.
