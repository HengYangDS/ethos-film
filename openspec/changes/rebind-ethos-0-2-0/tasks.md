Every command named here is light, except the repository's check and the full proof: each of those
runs as the child of one host ticket, `ethos host run --wait 14400 --root <lane> -- <command>`,
queued under host rules 2, 8 and 9. No task changes a film source, script, cast, manifest, picture,
test, gate or declared command. The tasks start once the release is published and read back:
0.2.0 was published on 2026-12-23 at 05:15:52 UTC, and the owner approved the move that day.

## 1. Supply

- [x] 1.1 Move the `github:HengYangDS/ethos` pin in `.config/mise/config.toml` from 0.2.0-beta.18
      to 0.2.0 and lock again with native `mise lock`. Done when the lock holds 0.2.0 for every
      platform entry for which it held 0.2.0-beta.18, its checksums equal the release's
      `SHA256SUMS`, its diff changes only the ETHOS tool, and it keeps `lockfile_version = 3`.
      Met: `mise lock` pruned the 0.2.0-beta.18 entry; the lock names 0.2.0 seven times and
      0.2.0-beta.18 zero, under `lockfile_version = 3`, with provenance github-attestations; the
      checksums equal the release's `SHA256SUMS` (linux-arm64 `0f88683a…`, linux-x64 `561012de…`,
      macos-arm64 `c1f2e4bb…`); the diff touches only the ETHOS tool (commit 8965b01).
- [x] 1.2 Install the locked supply with `mise install --locked` and bind the repository family to
      the 0.2.0 runtime with `ethos hook install --runtime <installed 0.2.0 runtime> --reason …`,
      keeping 0.2.0-beta.18 as the rollback. Done when CURRENT names the 0.2.0 runtime and
      ROLLBACK the 0.2.0-beta.18 runtime, and `ethos status --json` in the lane reports the lane
      ready under 0.2.0. Met: `mise install --locked` reports all tools installed; the bind ran
      `ethos hook install` with `--runtime` (the 0.2.0 installation) and `--reason` and returned
      pass installed; CURRENT is `2e61104b…` (0.2.0, source 4521849e) and ROLLBACK is `dcb52b87…`
      (0.2.0-beta.18); `ethos status --json` reports `pass dirty` under 0.2.0 with
      `required_gaps []`.

## 2. CI

- [x] 2.1 Check the generated CI files against their projections under 0.2.0 and apply exactly the
      patch that `ethos lane project --json` previews, if it reports one. Done when
      `ethos lane project --check --json` reports every projection conforming.
      Met: the check under 0.2.0 reports pass conforming, no edit and no gap;
      `.github/workflows/ci.yml` is not edited.

## 3. Record and check

- [x] 3.1 Read the paradigm report under 0.2.0: declare `[screen].modules` in
      `.ethos/profile.toml` only where the report names a screen write, repair any other gap this
      repository owns, and record the reading. Done when `ethos status --json` reports no required
      gap, or each gap left to its named owner is recorded here. Met: `ethos status --json` under
      0.2.0 reports `paradigm.verdict pass`, `required_gaps []` and one reported gap,
      `repository_paradigm_release_age` for `env.npm_config_min_release_age=1` in
      `.config/mise/config.toml`, which changes no verdict; no `screen-output`, `structured-logging`
      or design-anchor gap is reported, so `.ethos/profile.toml` is unchanged.
- [x] 3.2 Record under `Changed` in the Changelog's `Unreleased` section that the repository runs
      ETHOS 0.2.0 instead of 0.2.0-beta.18. Done when the Markdown format check passes. Met: the
      `Unreleased`/`Changed` entry names 0.2.0 as the release the repository runs (replacing the
      0.2.0-beta.18 entry, which no release included); the repository's Prettier settings report
      `CHANGELOG.md` formatted; committed in 8965b01.
- [x] 3.3 Run the repository's check on the lane head as the child of one host ticket. Done when
      `mise run check` passes and its counts are recorded here.
      Met: at `5cd9e6b`, as the child of one host ticket (queued 15:42:46 CST, admitted 16:04:17,
      released 16:04:38), `mise run check` passes under 0.2.0: dependencies checked, 27 Node tests
      pass 0 fail, Prettier clean, 11 pytest passed (20.36 s).

## Workflow follow-up

- Archive this Change, then run the full proof on the archived head as the child of one host
  ticket, launched as the generated hosted job does with `mise exec --locked --`. Done when it
  reports `proven`.
- Land the archive on `dev`, publish `dev` and `main`, read the hosted runs back, and retire the
  lane.
