## Why

The repository declares and runs ETHOS 0.2.0-beta.15. ETHOS 0.2.0-beta.18, published on
22 December 2026, is the latest release. It adds the Screen Surface standard to the product design
contract and two reporting obligations of the repository paradigm that change no verdict, and
fixes a set of governance defects. The governing runtime moves in ETHOS's release wave and in a
Change of its own, not in a film or supply Change.

What 0.2.0-beta.18 changes that bears on this repository (a selection; the release's changelog
entry is the full list):

- The paradigm reports two reporting obligations that change no verdict: `screen-output` names a
  source file that writes to standard output outside the `[screen] modules` declared in
  `.ethos/profile.toml`, and `structured-logging` names a file that writes to standard error
  outside them. The profile accepts an optional `[screen]` section whose `modules` lists tracked
  paths or directory roots ending in `/`. A declared entry that matches no tracked path is itself
  reported.
- The product design contract gains the Screen Surface standard and requires its anchor
  `screen-surface` in the design owner document of a governed repository.
- A gate whose provider states its inputs now keys the mode and name of every committed path and a
  symbolic link with its blob, so the first comparison after the upgrade reads `none` until a
  result is recorded; no verdict changes.
- `ethos lane restore-accepted` returns an accepted ref that stands at an unattested local commit
  to its latest attested accepted head; a Git process ended by a signal reports
  `git_process_signaled` with verdict unknown instead of being read as a refused patch.

## What Changes

- Move the `github:HengYangDS/ethos` pin in `.config/mise/config.toml` from 0.2.0-beta.15 to
  0.2.0-beta.18, lock again with native `mise lock`, and install the locked supply.
- Bind the repository family to the 0.2.0-beta.18 runtime with the locked console's
  `hook install`, keeping 0.2.0-beta.15 as the rollback.
- Read the paradigm report that 0.2.0-beta.18 produces, declare `[screen].modules` in
  `.ethos/profile.toml` only where the report names a screen write, and repair any other gap this
  repository owns.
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
