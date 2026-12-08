## Why

On 8 December 2026 the owner asked that every repository ETHOS governs move its third-party
supply to the latest stable release, under the 24-hour release age each resolver already holds.
The films' supply last moved with the 2.0.1 edition; since then HyperFrames, `puppeteer-core`, the
Node and uv releases, the hosted job's Mise and many locked packages have newer stable releases.
The move changes no source the films are built from, so it lands now in a Change of its supply
alone, as the hosted Mise move of 26 November did, and the December edition builds on it.

## What Changes

- Move the exactly pinned npm packages to their latest stable releases at the 24-hour age:
  Prettier 3.10.2, `puppeteer-core` 25.19.0 and `@puppeteer/browsers` 3.3.0, and the `undici`
  override to 7.30.5, the newest release of the 7 line that HyperFrames 0.9.46 pins; re-resolve
  `package-lock.json` with npm.
- Move the development pins `coverage` 7.18.0 and `fontTools` 4.69.1 and re-resolve `uv.lock` with
  `uv lock --upgrade`.
- Move Node to 26.14.0 and uv to 0.13.13 in the Mise configuration and its lock.
- Run the hosted GitHub job with Mise 2026.12.4 from `[supply] mise_version`, through the pipelines
  ETHOS generates.
- Record the move under Changed in the Changelog's Unreleased section, with what the rebuild of
  both editions shows against the released 2.0.1.

Held, each with the condition that lifts it:

- HyperFrames 0.9.46, with `undici` on its 7 line: the engine v0.22.3 refuses to render a film
  that installs another HyperFrames (`require_renderer`), and a build with 0.10.17 stopped there.
  HyperFrames moves with the engine, which filmkit's own releases have since moved to a native
  canvas with no HyperFrames.
- `puppeteer-core` 26.0.0 and `@puppeteer/browsers` 3.3.1: HyperFrames 0.9.46 requires
  `puppeteer-core` ^25.10.0, and `puppeteer-core` 25.19.0 pins `@puppeteer/browsers` 3.3.0. Both move
  with HyperFrames, that is with the engine.
- Python stays at 3.12.16, the newest patch of the line the repository declares.
- The `filmkit` engine stays at its tag v0.22.3: it is this project's own engine, not third-party
  supply, and the December edition moves it.
- `jdx/mise-action` keeps its commit: ETHOS's CI model names it, and it moves with the next ETHOS
  binding.

Out of scope: the films' content, picture and sound sources, a new edition, a tag or a release, the
Mise floor `min_version`, and the GitLab guest's Mise.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The repository's checks, its production and its publication behave as before, so
`.openspec.yaml` sets `skip_specs: true`.

## Impact

`package.json`, `package-lock.json`, `pyproject.toml`, `uv.lock`, `.config/mise/config.toml`,
`.config/mise/mise.lock`, `.config/ci/verification.toml`, the generated `.github/workflows/ci.yml`
and `CHANGELOG.md`. `.gitlab-ci.yml` is generated again with the same bytes. The released films of
2.0.1 stay as they are; a later build renders with the moved supply. `tasks.md` is the sole progress
ledger.
