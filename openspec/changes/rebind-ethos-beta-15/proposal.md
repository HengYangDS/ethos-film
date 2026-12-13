## Why

The repository declares and runs ETHOS 0.2.0-beta.14. ETHOS 0.2.0-beta.15, published on
13 December 2026, is its latest release: it repairs three known defects, lets a Work Lane take a
declared publication peer's accepted history, and joins the repository paradigm to the `ethos
status` verdict. The governing runtime moves in ETHOS's release wave and in a Change of its own, not
in a supply Change. Since 28 November 2026 the owner exempts ETHOS's own releases from the 24-hour
release age, and on 13 December he asked that this rebind proceed rather than wait for the next
day's wake-up.

What 0.2.0-beta.15 changes that bears on this repository (a selection; the release's changelog
entry is the full list):

- **BREAKING**: `ethos land --release` no longer accepts `--tag`. The tag name derives from the
  committed `VERSION`, and an adopter whose own workflow passes `--tag` has it refused as an
  unknown argument. This repository's tracked release steps pass none, and it cuts no release here.
- **BREAKING**: the agent guidance under `governance_context.agent_guidance` no longer has
  `sections`. Each reader role carries the whole page it reads, bound by its digest and the page's
  `nonblank_lines`; no tool of this repository read `sources[].sections`.
- **BREAKING**: docs health drops the `plan-discoverability` dimension and the `unindexed_plans`
  field. No gate of this repository read either.
- `ethos status` evaluates the repository paradigm and joins its required gaps to the verdict, so a
  tree that fails the paradigm reads `block` where it read `pass`. `prove`, `land` and `publish`
  already refused such a tree.
- A full proof reads generated-artifacts residue before its first gate and ends at once when the
  provider refuses some; a failed gate carries a bounded excerpt of its output under
  `data.checks[].failure_output`.

The two other film lanes bound 0.2.0-beta.15 in their own Changes: filmkit landed the bind on
`dev` on 13 December 2026, and ddwg-film rebinds in its own lane, so this Change brings the last
repository of the family onto the release.

## What Changes

- Replace the 0.2.0-beta.14 rows of the `http:ethos` declaration in `.config/mise/config.toml` with
  the `linux-arm64`, `linux-x64` and `macos-arm64` rows of the declaration published with
  0.2.0-beta.15, under a comment that names the release, and lock again with native `mise lock`.
- Bind the repository family to the 0.2.0-beta.15 runtime with the locked console's `hook install`,
  keeping 0.2.0-beta.14 as the rollback.
- Check both generated CI files against their projections under 0.2.0-beta.15, applying exactly the
  patch the check previews, if it reports one.
- Read the paradigm report that 0.2.0-beta.15 makes part of the verdict, and repair the gaps this
  repository owns.
- Record the move under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The bind changes the governance runtime, not the films, their build or their checks, so
`.openspec.yaml` sets `skip_specs: true`.

## Impact

`.config/mise/config.toml`, `.config/mise/mise.lock`, the generated CI files that the projection
patch names, `CHANGELOG.md`, and the repository-common runtime selection under the Git common
directory, which moves every worktree of the repository at once, the December lane included. Out of
scope: every film source, script, cast, manifest, picture, test, gate and declared command; the
December edition, which refreshes its lane onto the landed head after this Change lands; any other
supply; and a release.
