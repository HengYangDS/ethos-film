The repository's check, the heavy parts of the rebuild and the full proof run as children of host
tickets. The tasks start now that filmkit v0.53.0 is published.

## 1. Pin

- [x] 1.1 Adopt filmkit v0.53.0 and lock it (the lane first took v0.52.0 and then v0.52.1; 0.53.0
      replaces them before landing). Done when `pyproject.toml`, `uv.lock` and `NOTICE` name 0.53.0
      at the published tag's commit, `package.json` and its lock hold `@lume/kiwi` 0.4.4, the
      lock's diff touches only `filmkit`, and the installed package is 0.53.0.
      Evidence: commit b11bf34; `uv.lock` diff touches only filmkit; bootstrap installed 0.53.0 and `@lume/kiwi` 0.4.4.
- [x] 1.2 Record the move in the Changelog's `Unreleased` section. Done when the entry says how the
      films stand and the Markdown format check passes.
      Evidence: `CHANGELOG.md` Unreleased `Changed` entry for 0.53.0; `npm run format:markdown:check` pass.

## 2. Check

- [x] 2.1 Run `filmkit check` on the sources. Done when it passes, and what it did not judge is
      recorded here.
      Evidence: `filmkit check --read-only` pass under `mise exec --locked --` (17 documents, 41 section
      names, 23 quotations); not judged: references zh/en (no qualification), calibration (no recording).
- [x] 2.2 Run `mise run check` on the adopted pin. Done when it passes and its counts are recorded
      here.
      Evidence: `mise run check` exit 0 under a ticket (check-ticket.log): dependencies, 27 Node tests,
      Prettier, 11 pytest.
- [x] 2.3 Render again and rebuild both editions under 0.53.0 and compare them with release 2.1.3.
      Done when `filmkit verify --release` passes and its report states each film's comparison.
      Evidence: rebuild parts 1–7 under 0.53.0; `compare-pictures:zh` pass at band rows 1912–1974 (0 of
      51960 frames differ outside), `:en` pass; `verify --release` pass, all eight films
      `identical_file: true` against release 2.1.3 (report at `build/evidence/adopt-filmkit-0-52-0/report.json`).
