# Tasks

## 1. Pin and shared rule

- [x] 1.1 Move
      (2026-12-26: `mise lock` wrote ETHOS 0.3.0-beta.1, node 26.15.1, python 3.14.11 and uv 0.14.0
      into `mise.lock` for the five declared platforms and pruned 5 stale entries; Vale stays at
      3.31.0; `mise lock --check --json` reports 25 targets with no problem.) `"github:HengYangDS/ethos"` to 0.3.0-beta.1, node to 26.15.1, python to 3.14.11 and
      uv to 0.14.0 in `.config/mise/config.toml`, then
      regenerate `.config/mise/mise.lock` with native `mise lock`; done when the lock holds those
      versions for the declared platforms and `mise lock --check --json` reports no problem.
- [x] 1.2 Keep
      (2026-12-27: `filmkit check` refused `uv lock --upgrade`, which moved 17 packages of the
      engine's runtime past filmkit 0.51.0's released versions (python_lock); `uv.lock` is
      restored to the base, and `mise run check`'s `check:dependencies` passes.) the outdated packages in `uv.lock` at filmkit 0.51.0's released versions; the move goes to a
      separate Change.
- [x] 1.3 Apply
      (2026-12-26: `ethos lane repair-paradigm --apply` reported `pass repaired` with 1 edit;
      `openspec/config.yaml` carries the derived-measures rule.) `ethos lane repair-paradigm --apply` so `openspec/config.yaml` carries the new
      shared design rule on derived measures and protected outcomes; done when the paradigm
      report has no required gap and `openspec/config.yaml` carries the rule in its design rules.
- [x] 1.4 Rebind
      (2026-12-26: `ethos hook install --root <lane> --runtime <0.3.0-beta.1 runtime> --reason …`
      installed the hooks; rollback digest 2e61104bf81e7deb… (0.2.0).) the repository runtime to 0.3.0-beta.1 with `ethos hook install` and record the
      rollback digest; done when `ethos status --json` reports 0.3.0-beta.1 with no required gap.
- [x] 1.5 Record
      (2026-12-27: the `[Unreleased]` `Changed` block in `CHANGELOG.md` carries the move and the two
      held pins; `ethos lane format --check --json` passes.) the move under `Unreleased` in `CHANGELOG.md`; done when
      `ethos lane format --check --json` passes.

## 2. Verification

- [x] 2.1 Check
      (2026-12-27 on commit 307be90: `mise run check` passed under host-admission ticket
      01798309227159483000-69781, admitted 02:24:37, released 02:25:05, exit 0, pytest 11 passed;
      `ethos prove --readiness --execute` reports `pass observed`.) the repository on 0.3.0-beta.1; done when `mise run check` passes and
      `ethos prove --readiness --execute` passes.
