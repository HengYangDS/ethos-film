Every command named here is light, except the repository's check and the full proof: each of those
runs as the child of one host ticket, `ethos host run --wait 14400 --root <lane> -- <command>`,
queued under host rules 2, 8 and 9. No task changes a film source, script, cast, manifest, picture,
test, gate or declared command. The tasks start once the release is published and read back:
0.2.0-beta.18 was published on 22 December 2026.

## 1. Supply

- [x] 1.1 Move the `github:HengYangDS/ethos` pin in `.config/mise/config.toml` from 0.2.0-beta.15 to
      0.2.0-beta.18 and lock again with native `mise lock`. Done when the lock holds 0.2.0-beta.18
      for every platform entry for which it held 0.2.0-beta.15, its diff changes only the ETHOS
      tool, and it keeps `lockfile_version = 3`.
      Met: `mise lock` checked 25 targets and pruned the beta.15 entry; the lock names
      0.2.0-beta.18 seven times and 0.2.0-beta.15 zero, under `lockfile_version = 3`; the five
      platform checksums equal the release's `SHA256SUMS` (linux-arm64 `a1ffbb2a…`, linux-x64
      `a98b63f0…`, macos-arm64 `779eacf6…`); the diff touches only the ETHOS tool (commit b2664ef).
- [x] 1.2 Install the locked supply with `mise install --locked` and bind the repository family to
      the 0.2.0-beta.18 runtime with the locked console's `hook install`, keeping 0.2.0-beta.15 as
      the rollback. Done when CURRENT names the 0.2.0-beta.18 runtime and ROLLBACK the 0.2.0-beta.15
      runtime, and `ethos status --json` in the lane reports the lane ready.
      Met: `mise install --locked` reports all tools installed; `ethos hook install --runtime` on
      the beta.18 installation with `--reason` returned `pass installed`; CURRENT is `dcb52b87…`
      (0.2.0-beta.18, source 75c0a7de) and ROLLBACK is `fda39382…` (0.2.0-beta.15);
      `ethos lane lease rebind` rebound generation 1 after the runtime moved; `ethos status --json`
      reports `pass dirty` with `required_gaps []`.

## 2. CI

- [x] 2.1 Check the generated CI files against their projections under 0.2.0-beta.18 and apply
      exactly the patch that `ethos lane project --json` previews, if it reports one. Done when
      `ethos lane project --check --json` reports every projection conforming.
      Met: `ethos lane project --json` previewed one edit, the `.github/workflows/ci.yml` upload
      step's `if:`; applied with `ethos lane project --apply --authorize --expect-head aec3081`
      and the previewed patch; `ethos lane project --check --json` reports `pass conforming`.

## 3. Record and check

- [x] 3.1 Read the paradigm report under 0.2.0-beta.18: declare `[screen].modules` in
      `.ethos/profile.toml` only where the report names a screen write, repair any other gap this
      repository owns, and record the reading. Done when `ethos status --json` reports no required
      gap, or each gap left to its named owner is recorded here.
      Met: `ethos status --json` under 0.2.0-beta.18 reports `paradigm.verdict pass`,
      `required_gaps []` and one reported gap, `repository_paradigm_release_age` for
      `env.npm_config_min_release_age=1` in `.config/mise/config.toml`, which belongs to the
      repository's own npm release-age setting and changes no verdict; no `screen-output`,
      `structured-logging` or design-anchor gap is reported, so `.ethos/profile.toml` keeps no
      `[screen]` section.
- [x] 3.2 Record under `Changed` in the Changelog's `Unreleased` section that the repository runs
      ETHOS 0.2.0-beta.18 instead of 0.2.0-beta.15. Done when the Markdown format check passes.
      Met: `CHANGELOG.md` `Unreleased`/`Changed` holds the beta.18 entry; the repository's
      `npm run format:markdown:check` passes; committed in b2664ef.
- [x] 3.3 Run the repository's check on the lane head as the child of one host ticket. Done when
      `mise run check` passes and its counts are recorded here.
      Met: at `01034f8`, as the child of one host ticket (queued 02:22:10 CST, admitted 02:24:11,
      released 02:24:35), `mise run check` passes: dependencies checked, 27 Node tests pass 0 fail,
      Prettier clean, 11 pytest passed (23.96 s). The two earlier attempts failed on a missing
      `.venv` (fixed by `mise run bootstrap`) and on `tasks.md` formatting (fixed by
      `npm run format:markdown`).

## Workflow follow-up

- Archive this Change, then run the full proof on the archived head as the child of one host
  ticket, launched as the generated hosted job does with `mise exec --locked --`. Done when it
  reports `proven`.
- Land the archive on `dev`, publish `dev` and `main`, read the hosted runs back, and retire the
  lane.
