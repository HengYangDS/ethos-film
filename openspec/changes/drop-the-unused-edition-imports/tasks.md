The rebuild, the review record and the proof run as children of host tickets.

## 1. Fix and rebuild

- [x] 1.1 Remove the unused `L` import from the nine modules. Done when no module imports `L`
      without using it and `filmkit build compose-picture` passes. Met (2026-12-29): commit ed689fd;
      the four modules that still use `en` keep `import { en }`, the other five lose the import
      line; `filmkit build compose-picture` exit 0. The composed `film.js` keeps SHA-256
      9c753d16… (the unused imports were dropped in composing), so the films, stage and review
      binding stay as release 2.1.6 recorded them.
- [x] 1.2 Rebuild edition 2.1.6 from the recomposed picture. Done when the stale nodes pass and
      `filmkit verify --technical-only` passes. Met (2026-12-29): `filmkit plan all` showed the
      `check` node stale on the picture sources and `pyproject.toml`; part 1 under ticket
      01798498726518023000-94371-8876b4283dcc994b.json (admitted 06:58:46, released 07:01:10)
      ran `check`, re-narrated both editions and passed the light nodes, geometry-check,
      check-picture and render-picture; parts 2–6 (tickets 31287, 34633, 37985, 41361, 44995,
      exit 0) found the heavy nodes fresh; part 7 under ticket
      01798498925862682000-48486-06b51b7d65da3b90.json passed validate-picture x4 and `verify
--technical-only` (670 files hashed; its `verify --release` refused because the record still
      named the old module hashes, as task 1.3 repairs).
- [x] 1.3 Record the review and the release again and verify it. Done when `filmkit review record`
      (round 29 or a new round, as the films stand) passes, `filmkit release --replace` records
      release 2.1.6 and `filmkit verify --release` passes. Met (2026-12-29): the round-29 review
      record still binds (composition SHA-256 9c753d16…, script and media unchanged); `filmkit
release --replace` exit 0 under ticket 01798499050837865000-69041-eda7392a82e4b9c1.json
      (released 07:04:16) rewrote only the nine modules' source hashes in `content/release.json`
      (commit b176159); `verify --release` exit 0 under ticket
      01798499092761717000-78902-8aa4359f79739437.json (released 07:04:56): pass, 670 files
      hashed, release 2.1.6 (`report-216-fix.json`).

## 2. Check

- [x] 2.1 Run `mise run check` and `openspec validate drop-the-unused-edition-imports --strict`.
      Done when both pass. Met (2026-12-29): `mise run check` exit 0 under ticket
      01798499256212827000-28716-e54676ef4f37e3a8.json (admitted 07:08:16, released 07:08:36):
      dependencies, 27 Node tests, Prettier matched, 11 pytest passed (`check-fix.out`); `openspec
validate drop-the-unused-edition-imports --strict` valid, skip_specs with zero deltas
      accepted.
