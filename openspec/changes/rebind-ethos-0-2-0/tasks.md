Every command named here is light, except the repository's check and the full proof: each of those
runs as the child of one host ticket, `ethos host run --wait 14400 --root <lane> -- <command>`,
queued under host rules 2, 8 and 9. No task changes a film source, script, cast, manifest, picture,
test, gate or declared command. The tasks start once the release is published and read back:
0.2.0 was published on 2026-12-23 at 05:15:52 UTC, and the owner approved the move that day.

## 1. Supply

- [ ] 1.1 Move the `github:HengYangDS/ethos` pin in `.config/mise/config.toml` from 0.2.0-beta.18
      to 0.2.0 and lock again with native `mise lock`. Done when the lock holds 0.2.0 for every
      platform entry for which it held 0.2.0-beta.18, its checksums equal the release's
      `SHA256SUMS`, its diff changes only the ETHOS tool, and it keeps `lockfile_version = 3`.
- [ ] 1.2 Install the locked supply with `mise install --locked` and bind the repository family to
      the 0.2.0 runtime with `ethos hook install --runtime <installed 0.2.0 runtime> --reason …`,
      keeping 0.2.0-beta.18 as the rollback. Done when CURRENT names the 0.2.0 runtime and
      ROLLBACK the 0.2.0-beta.18 runtime, and `ethos status --json` in the lane reports the lane
      ready under 0.2.0.

## 2. CI

- [ ] 2.1 Check the generated CI files against their projections under 0.2.0 and apply exactly the
      patch that `ethos lane project --json` previews, if it reports one. Done when
      `ethos lane project --check --json` reports every projection conforming.

## 3. Record and check

- [ ] 3.1 Read the paradigm report under 0.2.0: declare `[screen].modules` in
      `.ethos/profile.toml` only where the report names a screen write, repair any other gap this
      repository owns, and record the reading. Done when `ethos status --json` reports no required
      gap, or each gap left to its named owner is recorded here.
- [ ] 3.2 Record under `Changed` in the Changelog's `Unreleased` section that the repository runs
      ETHOS 0.2.0 instead of 0.2.0-beta.18. Done when the Markdown format check passes.
- [ ] 3.3 Run the repository's check on the lane head as the child of one host ticket. Done when
      `mise run check` passes and its counts are recorded here.

## Workflow follow-up

- Archive this Change, then run the full proof on the archived head as the child of one host
  ticket, launched as the generated hosted job does with `mise exec --locked --`. Done when it
  reports `proven`.
- Land the archive on `dev`, publish `dev` and `main`, read the hosted runs back, and retire the
  lane.
