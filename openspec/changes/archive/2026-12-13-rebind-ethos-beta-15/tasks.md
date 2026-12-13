Every command named here is light, except the repository's check and the full proof: each of those
runs as the child of one host ticket, `ethos host run --wait 14400 --root <lane> -- <command>`,
queued under host rules 2, 8 and 9. No task changes a film source, script, cast, manifest, picture,
test, gate or declared command. The tasks start once the release is published and read back:
0.2.0-beta.15 was published on 13 December 2026, and the owner asked that day that the rebind
proceed.

## 1. Supply

- [x] 1.1 Replace the 0.2.0-beta.14 rows of the `http:ethos` declaration in
      `.config/mise/config.toml` with the `linux-arm64`, `linux-x64` and `macos-arm64` rows of the
      declaration published with 0.2.0-beta.15, under a comment that names the release and the rows
      it takes, and lock again with native `mise lock`. Done when each archive checksum equals that
      archive's published digest, the lock holds 0.2.0-beta.15 for every platform entry for which it
      held 0.2.0-beta.14, its diff changes only `http:ethos`, and it keeps `lockfile_version = 3`.
      Met: `config.toml:138–143` carries the release's `linux-arm64`, `linux-x64` and `macos-arm64` rows with checksums `a3d4ab95…`, `265bceef…`, `e6a50000…`; `mise lock http:ethos` checked 5 targets and pruned the beta.14 entry; the lock names 0.2.0-beta.15 seven times and 0.2.0-beta.14 zero, under `lockfile_version = 3`.
- [x] 1.2 Install the locked supply with `mise install --locked` and bind the repository family to
      the 0.2.0-beta.15 runtime with the locked console's `hook install`, keeping 0.2.0-beta.14 as
      the rollback. Done when CURRENT names the 0.2.0-beta.15 runtime and ROLLBACK the
      0.2.0-beta.14 runtime, and `ethos status --json` in the lane reports the lane ready.
      Met: `mise install --locked` installed the locked supply and plain `hook install --json` returned `pass installed`, CURRENT the 0.2.0-beta.15 runtime `fda39382a918af5f…`, ROLLBACK the 0.2.0-beta.14 runtime `c9abff8d29927f71…`; `ethos status --json` reports the lane `pass`/`ready`.

## 2. CI

- [x] 2.1 Check the generated CI files against their projections under 0.2.0-beta.15 and apply
      exactly the patch that `ethos lane project --json` previews, if it reports one. Done when
      `ethos lane project --check --json` reports every projection conforming.
      Met: `ethos lane project --check --json` reports `pass conforming` for every projection, with no patch previewed.

## 3. Record and check

- [x] 3.1 Repair the reported paradigm gaps that this repository owns, and record the reading. Done
      when `ethos status --json` reports the paradigm with no reported gap, or a gap left to its
      named owner is recorded here.
      Met: The one reported gap was this file's sibling `AGENTS.md` opening; it now states the declared operating contract, and `ethos status --json` reports `paradigm.verdict pass` with `required_gaps []` and `reported_gaps []`.
- [x] 3.2 Record under `Changed` in the Changelog's `Unreleased` section that the repository runs
      ETHOS 0.2.0-beta.15 instead of 0.2.0-beta.14, and the release command's loss of `--tag` where
      it touches this repository's release steps. Done when the Markdown format check passes.
      Met: `CHANGELOG.md` `Unreleased`/`Changed` opens with the beta.15 entry, which also records that `ethos land --release` takes no `--tag` and that no step here passed one; `npm run format:markdown:check` passes.
- [x] 3.3 Run the repository's check on the lane head as the child of one host ticket. Done when
      `mise run check` passes and its counts are recorded here.
      Met: At `284dbab`, as the child of one host ticket, `mise run check` passes: 13 Python tests, Node 0 failed, Prettier clean, 6.68 s.

## Workflow follow-up

- Archive this Change, then run the full proof on the archived head as the child of one host
  ticket, launched as the generated hosted job does with `mise exec --locked --`. Done when it
  reports `proven`.
- Publish `refs/heads/proposal/20261213-rebind-ethos-beta-15` to both Forges, wait for each run to
  its end (the GitLab pipeline as the child of one host ticket until its last guest job ends), then
  land the archive on `dev`, publish `dev` and `main`, read the protected jobs back, and retire the
  proposal ref and the lane.
- Refresh the December lane onto the landed head before its next build.
