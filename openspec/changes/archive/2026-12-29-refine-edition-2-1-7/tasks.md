## 1. Picture

- [x] 1.1 Declare `stack`, `column` and `mark` floors in `content/film.toml` `[picture.spacing]`
      and run `check-picture:zh` and `check-picture:en`. Done when the audit's gated and recorded
      spacing findings are listed. (0.75 / 1.0 / 0.3; first run gated 18 zh and 23 en pairs.)
- [x] 1.2 Fix every spacing pair the audit gates (layout change or recorded exception with its
      reason). Done when `check-picture:zh` and `check-picture:en` pass with no gated finding.
      (Layout fixes in 03, 05, 06, 07, 08, 09; check-picture passed both editions, ticket 29420.)
- [x] 1.3 Anchor the link endpoints on the outlines: the 05.3 link from the claim panel to the
      local-proof plane, and every other link whose endpoint sits at a bounding corner or inside
      or off the outline it connects. Done when the links start and end on the outlines and
      `geometry-check` and `check-picture` pass. (05.3, 04.6, 05 boundary, 08 release;
      check-picture passed; geometry-check runs in 2.1.)
- [x] 1.4 Author the two Chinese legend notes of 09.4 as their lines in `content/zh/picture.json`
      and check every other Chinese wrapped name for a break inside a word. Done when no Chinese
      wrapped label breaks inside a word. (Wrapping exceptions declared; check-picture passed.)
- [x] 1.5 Run `mise run check` and `openspec validate refine-edition-2-1-7 --strict`. Done when
      both pass. (Both passed 29 December 2026.)

## 2. Edition

- [x] 2.1 Rebuild both editions: `filmkit check`, `build`, `geometry-check`, `check-picture`,
      `package-film`, `scan-film`, `verify --technical-only`. Done when every node is fresh and
      passed. (All 38 plan nodes fresh; geometry-check tickets 38977, render 83184 and 19655,
      qualify-renderer 55447, compare-pictures 34674, package-film 48927, scan-film 82222,
      verify 4872, all exit 0.)
- [x] 2.2 Review round 30: `filmkit review prepare`, an independent review of both editions,
      `filmkit review record`. Done when the record is written. (prepare ticket 48127; zh 100.0,
      no finding; en 99.7, five notes, no material finding; record exit 0.)
- [x] 2.3 Cut edition 2.1.7: `VERSION` 2.1.7, Changelog section, `filmkit deliver`,
      `filmkit release`, `filmkit verify --release`. Done when the release is staged and verified.
      (Round 30 re-prepared and reviewed on the 2.1.7 films: zh 100.0, en 99.8, no material
      finding; deliver ticket 50530; release 80870; verify --release 10066, 670 files hashed.)
