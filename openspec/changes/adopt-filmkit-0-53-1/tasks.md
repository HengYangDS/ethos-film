The repository's check, the heavy parts of the rebuild and the full proof run as children of host
tickets. The tasks start now that filmkit v0.53.1 is published.

## 1. Pin

- [x] 1.1 Adopt filmkit v0.53.1 and lock it. Done when `pyproject.toml`, `uv.lock` and `NOTICE`
      name 0.53.1 at the published tag's commit, the npm lock follows `package.json`, the
      lock's diff touches only what `filmkit adopt` moves, and the installed package is 0.53.1.
      Evidence: commit 56974ef; `uv.lock` filmkit 8ce0b4c4; bootstrap installed 0.53.1; adopt
      moved `puppeteer-core` to 26.3.0, `@puppeteer/browsers` to 3.3.3 and NOTICE (mlx 0.33.0);
      `mise lock` moved Vale to 3.33.1; `[tool.uv]` constraint-dependencies holds the 16 runtime
      packages `filmkit check` names.
- [x] 1.2 Record the move in the Changelog's `Unreleased` section. Done when the entry says how the
      films stand and the Markdown format check passes.
      Evidence: `CHANGELOG.md` Unreleased `Changed` entry for 0.53.1; Markdown format check pass.

## 2. Check

- [x] 2.1 Run `filmkit check` on the sources. Done when it passes, and what it did not judge is
      recorded here.
      Evidence: `filmkit check --read-only` pass under `mise exec --locked --` (17 documents, 41
      section names, 23 quotations); not judged: references zh/en (no qualification), calibration
      (no recording).
- [x] 2.2 Run `mise run check` on the adopted pin. Done when it passes and its counts are recorded
      here.
      Evidence: `mise run check` exit 0 under a ticket (check-ticket.log): dependencies, 27 Node
      tests, Prettier, 11 pytest.
- [x] 2.3 Render again and rebuild both editions under 0.53.1 and compare them with release 2.1.3.
      Done when `filmkit verify --release` passes and its report states each film's comparison.
      Evidence: rebuild parts 1–7 under 0.53.1; `compare-pictures:zh` pass at band rows 1912–1974,
      `:en` pass; `verify --release` pass, all eight films `identical_file: true` against release
      2.1.3 (report at `build/evidence/adopt-filmkit-0-53-1/report.json`).
