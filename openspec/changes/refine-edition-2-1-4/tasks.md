The rebuild, the review's films and the proof run as children of host tickets where the engine's
plan calls them heavy.

## 1. Picture

- [ ] 1.1 Paint the English legend notes of 09.4 in the full spoken words in
      `picture/film/scenes/p09/close.js`, cues unchanged. Done when the composed picture draws
      both notes in full and `mise run check` and the geometry check pass.

## 2. Narration

- [ ] 2.1 Re-narrate thought 08.1 of the English edition from a clearer auditioned take. Done
      when a qualified take with a 16-grid clarity above 17.56 dB is bound as the retake in
      `content/en/voice-reference.json`, `filmkit narrate --edition en` accepts it, and the bound
      take keeps the English timeline's scene 04 mass run under the 1.5 s gate (take 305607
      failed it).

## 3. Edition

- [ ] 3.1 Rebuild both editions under filmkit 0.53.1: `filmkit check`, `narrate`, `build`,
      `check-picture`, `geometry-check`, `package-film`, `scan-film`, `verify --technical-only`.
- [ ] 3.2 Review round 27: `filmkit review prepare`, an independent review of both editions,
      `filmkit review record`.
- [ ] 3.3 Cut edition 2.1.4: `VERSION` 2.1.4, Changelog section, `filmkit deliver`,
      `filmkit release`, tag `v2.1.4`, publish, clean-clone report on the release page.
- [ ] 3.4 Full proof, land, closeout, publish, hosted CI.
