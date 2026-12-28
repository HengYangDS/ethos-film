The rebuild, the review record and the proof run as children of host tickets.

## 1. Fix and rebuild

- [ ] 1.1 Remove the unused `L` import from the nine modules. Done when no module imports `L`
      without using it and `filmkit build compose-picture` passes.
- [ ] 1.2 Rebuild edition 2.1.6 from the recomposed picture. Done when the stale nodes pass and
      `filmkit verify --technical-only` passes.
- [ ] 1.3 Record the review and the release again and verify it. Done when `filmkit review record`
      (round 29 or a new round, as the films stand) passes, `filmkit release --replace` records
      release 2.1.6 and `filmkit verify --release` passes.

## 2. Check

- [ ] 2.1 Run `mise run check` and `openspec validate drop-the-unused-edition-imports --strict`.
      Done when both pass.
