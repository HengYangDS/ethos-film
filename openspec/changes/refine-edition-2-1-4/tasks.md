The rebuild, the review's films and the proof run as children of host tickets where the engine's
plan calls them heavy.

## 1. Picture

- [ ] 1.1 Paint the English legend notes of 09.4 in the full spoken words in
      `picture/film/scenes/p09/close.js`, cues unchanged. Done when the composed picture draws
      both notes in full and `mise run check` and the geometry check pass.

## 2. Edition

- [ ] 2.1 Rebuild both editions under filmkit 0.53.1: `filmkit check`, `narrate`, `build`,
      `check-picture`, `geometry-check`, `package-film`, `scan-film`, `verify --technical-only`.
- [ ] 2.2 Review round 27: `filmkit review prepare`, an independent review of both editions,
      `filmkit review record`.
- [ ] 2.3 Cut edition 2.1.4: `VERSION` 2.1.4, Changelog section, `filmkit deliver`,
      `filmkit release`, tag `v2.1.4`, publish, clean-clone report on the release page.
- [ ] 2.4 Full proof, land, closeout, publish, hosted CI.

Note: EN-R26-01 (re-narrate 08.1) is dropped; the 2.1.3 take 107632 stays. Five clearer
qualified takes each moved the English timeline at scene 04 past the 1.5 s mass gate (see
design.md decision 3).
