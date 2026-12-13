Every command named here is light, except the repository's check and the full proof: each of those
runs as the child of one host ticket, `ethos host run --wait 14400 --root <lane> -- <command>`,
queued under host rules 2, 8 and 9. No task changes a film source, script, cast, manifest, picture,
test, gate or declared command. The tasks start once the release is published and read back:
0.2.0-beta.15 was published on 13 December 2026, and the owner asked that day that the rebind
proceed.

## 1. Supply

- [ ] 1.1 Replace the 0.2.0-beta.14 rows of the `http:ethos` declaration in
      `.config/mise/config.toml` with the `linux-arm64`, `linux-x64` and `macos-arm64` rows of the
      declaration published with 0.2.0-beta.15, under a comment that names the release and the rows
      it takes, and lock again with native `mise lock`. Done when each archive checksum equals that
      archive's published digest, the lock holds 0.2.0-beta.15 for every platform entry for which it
      held 0.2.0-beta.14, its diff changes only `http:ethos`, and it keeps `lockfile_version = 3`.
- [ ] 1.2 Install the locked supply with `mise install --locked` and bind the repository family to
      the 0.2.0-beta.15 runtime with the locked console's `hook install`, keeping 0.2.0-beta.14 as
      the rollback. Done when CURRENT names the 0.2.0-beta.15 runtime and ROLLBACK the
      0.2.0-beta.14 runtime, and `ethos status --json` in the lane reports the lane ready.

## 2. CI

- [ ] 2.1 Check the generated CI files against their projections under 0.2.0-beta.15 and apply
      exactly the patch that `ethos lane project --json` previews, if it reports one. Done when
      `ethos lane project --check --json` reports every projection conforming.

## 3. Record and check

- [ ] 3.1 Repair the reported paradigm gaps that this repository owns, and record the reading. Done
      when `ethos status --json` reports the paradigm with no reported gap, or a gap left to its
      named owner is recorded here.
- [ ] 3.2 Record under `Changed` in the Changelog's `Unreleased` section that the repository runs
      ETHOS 0.2.0-beta.15 instead of 0.2.0-beta.14, and the release command's loss of `--tag` where
      it touches this repository's release steps. Done when the Markdown format check passes.
- [ ] 3.3 Run the repository's check on the lane head as the child of one host ticket. Done when
      `mise run check` passes and its counts are recorded here.

## Workflow follow-up

- Archive this Change, then run the full proof on the archived head as the child of one host
  ticket, launched as the generated hosted job does with `mise exec --locked --`. Done when it
  reports `proven`.
- Publish `refs/heads/proposal/20261213-rebind-ethos-beta-15` to both Forges, wait for each run to
  its end (the GitLab pipeline as the child of one host ticket until its last guest job ends), then
  land the archive on `dev`, publish `dev` and `main`, read the protected jobs back, and retire the
  proposal ref and the lane.
- Refresh the December lane onto the landed head before its next build.
