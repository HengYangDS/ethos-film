The repository's check, the heavy parts of the rebuild and the full proof run as children of host
tickets. The tasks start once filmkit v0.51.0 is published.

## 1. Pin

- [x] 1.1 Adopt filmkit v0.51.0 and lock it. Done when `pyproject.toml`, `uv.lock` and `NOTICE` name
      0.51.0 at the published tag's commit, the lock's diff touches only `filmkit`, and the installed
      package is 0.51.0.
      Met: commit 29196a8; the lock names `11a3fdba`, the commit of the signed tag, and no other
      package moves.
- [x] 1.2 Record the move in the Changelog's `Unreleased` section. Done when the entry says how the
      films stand and the Markdown format check passes.
      Met: the entry under `Changed`; `npm run format:markdown:check` passes.

## 2. Check

- [x] 2.1 Run `filmkit check` on the sources. Done when it passes, and what it did not judge is
      recorded here.
      Met: it passes; not judged: both editions' voice references, which hold no qualification, and
      `calibration`, as the film keeps no recording.
- [x] 2.2 Run `mise run check` on the adopted pin. Done when it passes and its counts are recorded
      here.
      Met: at 29196a8, 27 Node tests and 11 Python tests pass and the Markdown is formatted.
- [x] 2.3 Rebuild both editions under 0.51.0 and compare them with release 2.1.3. Done when
      `filmkit verify --release` passes and its report states each film's comparison.
      Met: 659 files hashed, verdict pass; all eight films are byte-identical to the release, as are
      both soundtracks and the four staged pictures; no take was generated.
