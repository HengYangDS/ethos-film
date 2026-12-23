## Why

`.config/mise/config.toml` pins ETHOS 0.2.0-beta.18. ETHOS 0.2.0 was published on 2026-12-23 at
05:15:52 UTC as a stable release, tagged `v0.2.0` (annotated tag `6273f463`, peeling to
`4521849e`). The owner approved moving every governed repository to it on 2026-12-23 at 15:24.

What 0.2.0 changes that bears on this repository (the release's own Changelog entry at `v0.2.0`
is the full list):

- The product design contract gains a `CLI Surface` section kept by its `cli-surface` anchor:
  `--help` prints help on standard output and exits 0, a usage error writes its reason to
  standard error and exits 2, and each installed command answers `--version`. No verdict changes.
- The release pipeline admits a stable version tag `vX.Y.Z` and marks the GitHub release a
  prerelease only when the tag carries a prerelease suffix.
- ETHOS overrides `css-select` to 7.0.0 so its locked tree resolves `domutils` 4.1.2 instead of
  3.2.2, which five advisories published on 2026-12-22 affect. This is ETHOS's own supply tree;
  this repository installs the release archives and declares no Node dependency.
- The stable release is cut without a release candidate and without the 72-hour and 7-day adopter
  observation, under a waiver the release records. The release lists what it does not qualify.

## What Changes

- Move the `github:HengYangDS/ethos` pin in `.config/mise/config.toml` from 0.2.0-beta.18 to
  0.2.0, lock again with native `mise lock`, and install the locked supply.
- Bind the repository family to the 0.2.0 runtime with `ethos hook install`, keeping 0.2.0-beta.18
  as the rollback.
- Read the paradigm report under 0.2.0, declare `[screen].modules` in `.ethos/profile.toml` only
  where the report names a screen write, and repair any other gap this repository owns.
- Record the move under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The bind changes the governance runtime, not the films, their build or their checks, so
`.openspec.yaml` sets `skip_specs: true`.

## Impact

`.config/mise/config.toml`, `.config/mise/mise.lock`, `.ethos/profile.toml` when the paradigm
report names a screen write, `CHANGELOG.md`, and the repository-common runtime selection under
the Git common directory, which moves every worktree of the repository at once. Out of scope:
every film source, script, cast, manifest, picture, test, gate and declared command; any film
content; any other supply; and a release.
