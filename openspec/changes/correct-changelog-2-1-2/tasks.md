Every command here is light. No task changes a film source, build, test, gate or CI file.

## 1. The Changelog entry

- [x] 1.1 In `CHANGELOG.md`, change the second bullet of the `[2.1.2]` entry so that it names the
      2.1.0 page as the one that keeps its record and its 1080p captioned films (design
      decision 1). Done when `git diff` shows that sentence names the 2.1.0 page and no other line
      of the entry changes.
- [x] 1.2 Under `## [Unreleased]`, add a `### Fixed` bullet that records the correction and that
      tag `v2.1.2` keeps the entry as released (design decision 2). Done when `git diff` shows the
      bullet and `npm run format:markdown:check` passes. (2026-12-21: `mise run check` passed;
      Prettier matched every file.)

## 2. Check

- [x] 2.1 Run the repository's check `mise run check` on the lane's head, under a host ticket when
      it keeps more than two cores busy, and record the result here. Done when it passes.
      (2026-12-21: `mise run check` passed — 27 node tests, Prettier matched, 11 pytest, exit 0.)
- [x] 2.2 Run the official OpenSpec validation of this Change and record the result here. Done
      when it passes. (2026-12-21: `openspec validate correct-changelog-2-1-2 --strict` valid.)
