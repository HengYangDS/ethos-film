## Context

- The film repository declares `requires-python = ">=3.12,<3.15"`, pins Python 3.12.16 in the Mise toolchain,
  and names `--python 3.12` in its tasks and in three gate commands.
- It installs the filmkit engine from a release tag; that release declares `>=3.12,<3.15`, so 3.14
  lies inside it, and its dependencies publish cp314 wheels or pure-Python ones.

## Goals / Non-Goals

- **Goal**: the floor is 3.14 and 3.15 is not supported; the Mise pin lies inside the range and
  every task and gate runs it; both locks are regenerated; the resolved package versions stay.
- **Non-goal**: dmgr, which the owner keeps at 3.12; Python 3.15; moving the engine's tag.

## Decisions

### 3.14.10, not 3.14.11

- **Decision**: pin Python 3.14.10.
- **Why**: 3.14.11's tag was created 2026-12-08T12:24:15Z, less than 24 hours before this change,
  and Mise lists no build for it yet; 3.14.10 is the release the other repositories pin.

### The ETHOS pin moves with the floor

- **Decision**: pin ETHOS 0.2.0-beta.14 and take its platform checksums from the release assets.
- **Why**: beta.12's paradigm contract declares the Python module's floor as 3.12 and the proof
  refuses any other floor; beta.14 dropped that row. The 24-hour release rule is met, and
  ddwg-essentials-film already pins beta.14.

### The tasks and gates keep naming the interpreter

- **Decision**: replace `--python 3.12` with `--python 3.14` and keep the flag.
- **Why**: the pin stays explicit, so a later toolchain change cannot silently run another minor.

### The lock keeps its package versions

- **Decision**: regenerate the lock without upgrading.
- **Why**: this Change moves the interpreter, not the supply.

### The bind carries the repository family to beta.14

- **Decision**: install the locked supply and run the locked console's `hook install` in this lane,
  so CURRENT names the 0.2.0-beta.14 runtime and ROLLBACK the 0.2.0-beta.12 runtime.
- **Why**: beta.12's paradigm contract pins the Python module's floor at 3.12, so the proof of this
  Change cannot pass until the runtime that reads the paradigm is beta.14. The selection lives in
  the Git common directory and moves every worktree of the repository at once, so it waits for the
  film maintainer's agreement; the films session gave it on 9 December 2026, after reading that its
  own December lane had no uncommitted work and nothing running.
- **Trade-off**: that December lane must refresh its base onto the accepted head before it opens its
  next task, and its `pyproject.toml` and `uv.lock` will conflict with this Change's.

## Risks / Trade-offs

- The film's suite and gates must pass on 3.14; the proof runs them.
