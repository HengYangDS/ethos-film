## Why

The repository answered ETHOS 0.2.0-beta.12 when this lane began: `.config/mise/config.toml` and
`.config/mise/mise.lock` declared that release, and `ethos status` reported the running runtime as
0.2.0-beta.12 (read on 9 December 2026 at 20:44). The department head asked on 9 December 2026 that
every governed repository still bound to an older release be rebound, and seven governed
repositories already bind 0.2.0-beta.14. 0.2.0-beta.14, tagged `v0.2.0-beta.14` and published on
7 December 2026 at 06:06 UTC, is the latest (`gh release view`, read on 9 December 2026 at 20:48).
It publishes its own Mise declaration, `ethos-0.2.0-beta.14.mise.toml`, whose bytes equal the
asset's published digest, and whose three platform checksums equal the release's `SHA256SUMS` and
each archive's published digest (read on 9 December 2026 at 20:52).

While this lane was open, the Python 3.14 Change landed on the accepted branch and moved the pin and
the lock to 0.2.0-beta.14 itself (`84edef7`, read on 9 December 2026 at 21:19). The runtime still
answered 0.2.0-beta.12, the generated GitHub workflow still pinned the action of the older common
model, and the Changelog still named 0.2.0-beta.12 as the release the repository runs. This Change
therefore binds the runtime, aligns the workflow and the Changelog, and proves the head under
0.2.0-beta.14; the pin and the lock it would otherwise have written are already the accepted
branch's.

What 0.2.0-beta.14, and 0.2.0-beta.13 before it, ask of a repository that 0.2.0-beta.12 did not (a
selection; each release's own Changelog entry is the full list):

- **BREAKING** in 0.2.0-beta.14: ETHOS no longer runs on Python 3.12 or 3.13, and the distribution
  declares `requires-python` `>=3.14,<3.15`. The repository declares Python 3.14.10 of its own, and
  the released archive carries the runtime the console launches, so no declaration of this
  repository moves.
- **BREAKING** in 0.2.0-beta.14: `ethos land --release` derives its tag from the committed version.
  The release steps in `CONTRIBUTING.md` cut a release with `ethos land --release`, and this
  repository's tags are `v` followed by the version `VERSION` holds, which is the derived name.
- **BREAKING** in 0.2.0-beta.13: ETHOS supports macOS and Linux only, and publishes no Windows
  archive. The 0.2.0-beta.12 rebind removed this repository's Windows rows; `.config` holds no
  `windows` word (read on 9 December 2026 at 20:50), so nothing remains to remove.
- The common CI model pins `jdx/mise-action` v5.3.0 where it pinned v5.2.7. A repository whose
  GitHub workflow is a projection of the model keeps its old file until it regenerates it, and
  `ethos lane project --check` refuses the drift until then.
- The paradigm reports two new obligations, each of which changes a file a reader or an Agent opens
  first: one changelog preamble sentence, and one opening paragraph of `AGENTS.md`. Both report and
  block nothing.
- Each governed repository declares its own Python version, and the format check lays a
  repository's Python out at the target its own Ruff carrier declares. This repository declares
  `target-version = "py312"` in `.config/checks/ruff/ruff.toml`.
- `ethos publish --observe-hosted` states a release rehearsal when `.ethos/release.toml` holds
  `[release.rehearsal]`. This repository declares no rehearsal.

## What Changes

- Keep the declaration the accepted branch now holds — the rows of `ethos-0.2.0-beta.14.mise.toml`
  in the `http:ethos` table, its three platforms (`linux-arm64`, `linux-x64`, `macos-arm64`) and
  each row's `bin_path = "ethos/bin"` — and confirm it with `mise install --locked`, since this
  lane wrote those rows before the accepted branch carried them and the lock already agrees.
- Bind the repository to the 0.2.0-beta.14 runtime through the locked console's `hook install`,
  keeping the 0.2.0-beta.12 runtime as the rollback.
- Check both generated pipelines with `ethos lane project --check`, and apply the previewed
  projection for the drift it reports: the GitHub job's `jdx/mise-action` pin, which the
  0.2.0-beta.14 common model moves from `b44d12e7` to `924e7c58`.
- Read what the `changelog-preamble` and `agents-entry` obligations report on this repository, for
  the Change that answers them.
- Change the `Unreleased` Changelog entry that names the ETHOS release the repository runs, which
  the accepted branch's own move left at 0.2.0-beta.12, so that it names 0.2.0-beta.14.

Out of scope: the changelog preamble and the `AGENTS.md` opening that the new obligations report,
which a later Change takes up from this Change's reading; every film source, script, cast, manifest,
picture, test, gate and declared command; the films' content, picture and sound, an edition, a tag or
a release; the repository's own Node, Python and uv declarations and the hosted job's Mise, which
the supply move of 8 December 2026 set and the Python 3.14 Change of 9 December 2026 moved on; and
the legacy gate-provider names, which both releases still resolve.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The films, their build and their checks behave as before, so `.openspec.yaml` sets
`skip_specs: true`.

## Impact

`.github/workflows/ci.yml`, `CHANGELOG.md`, and the repository's runtime selection. The pin and the
Mise lock stay as the accepted branch declares them, at 0.2.0-beta.14, and `.gitlab-ci.yml` is
unchanged. The films of 2.0.1 stay as they are. The Change lands on `dev`, `main` follows as its
mirror, and it cuts no release. `tasks.md` is the sole progress ledger.
