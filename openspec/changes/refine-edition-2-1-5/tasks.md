The rebuild, the review's films and the proof run as children of host tickets where the engine's
plan calls them heavy.

## 1. Picture

- [ ] 1.1 Measure the mass of scene 04's delete stage with take 305607 bound: run the filmkit
      preview of the English edition for the span 315-319 with audit only, and read the run
      and its frames. Done when the off-centre frames and the picture parts that hold them
      are recorded.
- [ ] 1.2 Change scene 04's picture so the English run stays under the 1.5 s gate while the
      Chinese edition keeps passing. Done when `check-picture:zh` and `check-picture:en` pass.
- [ ] 1.3 Run `mise run check` and `openspec validate refine-edition-2-1-5 --strict`. Done when
      both pass.

## 2. Edition

- [ ] 2.1 Bind take 305607 for English thought 08.1 and run `filmkit narrate --edition en`.
- [ ] 2.2 Rebuild both editions under filmkit 0.53.1: `filmkit check`, `build`,
      `geometry-check`, `check-picture`, `package-film`, `scan-film`, `verify --technical-only`.
- [ ] 2.3 Review round 28: `filmkit review prepare`, an independent review of both editions,
      `filmkit review record`.
- [ ] 2.4 Cut edition 2.1.5: `VERSION` 2.1.5, Changelog section, `filmkit deliver`,
      `filmkit release`, `filmkit verify --release`.

After the tasks the ETHOS lifecycle runs the full proof, the archive of this Change, land,
closeout, the release tag `v2.1.5`, publishing, the clean-clone rebuild report on the release
page and hosted CI.
