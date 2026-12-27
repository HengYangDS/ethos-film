The repository's check, the heavy parts of the rebuild and the full proof run as children of host
tickets. The tasks start now that filmkit v0.53.1 is published.

## 1. Pin

- [ ] 1.1 Adopt filmkit v0.53.1 and lock it. Done when `pyproject.toml`, `uv.lock` and `NOTICE`
      name 0.53.1 at the published tag's commit, the npm lock follows `package.json`, the
      lock's diff touches only what `filmkit adopt` moves, and the installed package is 0.53.1.
- [ ] 1.2 Record the move in the Changelog's `Unreleased` section. Done when the entry says how the
      films stand and the Markdown format check passes.

## 2. Check

- [ ] 2.1 Run `filmkit check` on the sources. Done when it passes, and what it did not judge is
      recorded here.
- [ ] 2.2 Run `mise run check` on the adopted pin. Done when it passes and its counts are recorded
      here.
- [ ] 2.3 Render again and rebuild both editions under 0.53.1 and compare them with release 2.1.3.
      Done when `filmkit verify --release` passes and its report states each film's comparison.
