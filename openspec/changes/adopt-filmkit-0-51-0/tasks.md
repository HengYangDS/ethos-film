The repository's check and the full proof each run as the child of one host ticket. The tasks start
once filmkit v0.51.0 is published.

## 1. Pin

- [ ] 1.1 Adopt filmkit v0.51.0 and lock it. Done when `pyproject.toml`, `uv.lock` and `NOTICE` name
      0.51.0 at the published tag's commit, the lock's diff touches only `filmkit`, and the installed
      command reports 0.51.0.
- [ ] 1.2 Record the move in the Changelog's `Unreleased` section. Done when the entry says that the
      films are not rebuilt and the Markdown format check passes.

## 2. Check

- [ ] 2.1 Run `filmkit check` on the sources. Done when it passes, and what it did not judge is
      recorded here.
- [ ] 2.2 Run `mise run check` on the lane head. Done when it passes and its counts are recorded here.
