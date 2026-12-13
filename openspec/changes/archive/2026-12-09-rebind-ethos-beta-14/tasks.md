Every command named here is light, except the repository's check and the full proof: each of those
runs as the child of one host ticket, `ethos host run --wait 14400 --root <lane> -- <command>`,
queued under host rules 2, 8 and 9, with its START and DONE lines kept in
`build/evidence/rebind-ethos-beta-14/host-ticket-lines.md`. No task changes a film source, script,
cast, manifest, picture, test, gate or declared command. The tasks start once the release is
published and read back: 0.2.0-beta.14 was published on 7 December 2026 at 06:06 UTC, more than a
day before this lane began.

## 1. Supply

- [x] 1.1 Replace the 0.2.0-beta.12 declaration in `.config/mise/config.toml` with the rows of
      `ethos-0.2.0-beta.14.mise.toml`, keeping the `linux-arm64`, `linux-x64` and `macos-arm64`
      platforms and each row's `bin_path`, under a comment that names the release and the rows it
      takes; then lock again with native `mise lock`. Done when each row equals the published row,
      each checksum equals the release's `SHA256SUMS` and its archive's published digest, the lock
      holds 0.2.0-beta.14 for every platform entry it holds for ETHOS with no 0.2.0-beta.12 entry,
      and it keeps `lockfile_version = 3`.
      Met on 9 December 2026 at 20:52 to 21:02: the three rows equal those of the published
      declaration (sha256 `f37efc90…`), each archive's digest equals the release page's, and
      `mise lock http:ethos` holds 0.2.0-beta.14 for the five platform entries (`linux-arm64`,
      `linux-arm64-musl`, `linux-x64`, `linux-x64-musl`, `macos-arm64`), the two musl ones taking
      the same archive and checksum as their platform, with no 0.2.0-beta.12 entry and
      `lockfile_version = 3`. The Python 3.14 Change landed on the accepted branch while this lane
      was open, so the lane refreshed its base onto `4193421` at 21:18 and kept this declaration:
      the configuration then reads Python 3.14.10, and `mise install --locked` checks the same five
      `http:ethos` entries at 0.2.0-beta.14.

## 2. Runtime

- [x] 2.1 Install the locked supply with byte-code writing off, compare the installed runtime's
      files with its manifest's inventory, and bind the repository to the 0.2.0-beta.14 runtime
      with the locked console's `hook install`, keeping 0.2.0-beta.12 as the rollback. Done when
      the selection names 0.2.0-beta.14 as current and 0.2.0-beta.12 as rollback, and
      `ethos status --json` reports the lane ready under the 0.2.0-beta.14 runtime.
      Met on 9 December 2026 at 21:00: `mise install --locked` found `http:ethos@0.2.0-beta.14`
      installed and checked its five lock targets; the installed runtime's 13,786 file names equal
      its manifest's inventory with none extra and none missing, and the `hook install` payload
      check passed; `hook install` set CURRENT to the 0.2.0b14 runtime `c9abff8d…` and ROLLBACK to
      the 0.2.0b12 runtime `3e6b10f2…`, and `ethos status` in the lane reports `pass` under
      0.2.0-beta.14.
- [x] 2.2 Check both pipelines with `ethos lane project --check --json` under the 0.2.0-beta.14
      runtime, applying the previewed projection only for the drift it reports. Done when the check
      reports both projections conforming.
      Met on 9 December 2026 at 21:02: the check reported
      `generated_projection_drift:.github/workflows/ci.yml`, one line moving `jdx/mise-action` from
      `b44d12e7` to `924e7c58`; the preview's patch (sha256 `49fb9d72…`) was read and applied with
      `--authorize --expect-head c865d69`, and the check then reports both projections conforming.
      `.gitlab-ci.yml` is unchanged.
- [x] 2.3 Read what the `changelog-preamble` and `agents-entry` obligations report on the lane head
      under the 0.2.0-beta.14 runtime. Done when each gap, or its absence, is recorded here.
      Met on 9 December 2026 at 21:05: the 0.2.0b14 paradigm report over the tracked paths gives
      `verdict` pass with no required gap, and reports `repository_paradigm_agents_entry:AGENTS.md`
      — the entry's opening lacks the declared paragraph. `changelog-preamble` reports nothing.

## 3. Record and verify

- [x] 3.1 Change the `Unreleased` Changelog entry that names the ETHOS release the repository runs
      so that it names 0.2.0-beta.14. Done when the entry names no other release as the one the
      repository runs and `npm run format:markdown:check` passes.
      Met on 9 December 2026: the entry now reads 0.2.0-beta.14 instead of 0.2.0-beta.10, and the
      Markdown format check passes inside the repository's check at 21:46:03.
- [x] 3.2 Run the repository's check on the lane head as the child of one host ticket. Done when
      `mise run check` passes and its counts are recorded here.
      Met on 9 December 2026: the ticket queued at 21:38:24 and released at 21:46:03, holding
      `mise run bootstrap` and `mise run check`; the check passes with the dependency checks, 27
      Node tests, the Markdown format check and 13 Python tests, in 14.55 s.

## Workflow follow-up

- Archive this Change, then run the full proof on the archived head as the child of one host
  ticket, launched as the generated hosted job does with `mise exec --locked --`. Done when it
  reports `proven`.
- Publish `refs/heads/proposal/20261209-rebind-ethos-beta-14` to both Forges, wait for each run to
  its end, then land the archive on `dev`, publish `dev` and `main`, and retire the proposal ref
  after the accepted ref's own run passes.
