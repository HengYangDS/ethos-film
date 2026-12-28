The rebuild, the review's films and the proof run as children of host tickets where the engine's
plan calls them heavy.

## 1. Picture

- [x] 1.1 Measure the mass of scene 04's delete stage with take 305607 bound: run the filmkit
      preview of the English edition for the span 315-319 with audit only, and read the run
      and its frames. Done when the off-centre frames and the picture parts that hold them
      are recorded. Met (2026-12-28): take 305607 bound (commit 71fa4df); the English preview
      of 315-319 with audit only refused with `mass off_centre_mass 04: 316.50-318.00 -129.5 px`
      over 121 frames (`preview-en-315-319.json`). The frames are 04.3's delete stage: its
      table glides left about 129.5 px to make room for the English term row "Corrections
      that had to stay", which is wider than the Chinese name, leaving the lit mass about
      129.5 px left of centre while the lit box stays centred (+0.4 px).
- [x] 1.2 Change scene 04's picture so the English run stays under the 1.5 s gate while the
      Chinese edition keeps passing. Done when `check-picture:zh` and `check-picture:en` pass.
      Met (2026-12-28): `picture/film/scenes/p04/scene.js` steps the English delete stage's
      dx to 45 px by the cue `c.corrections - 0.1` (commit 81036ba; the Chinese edition's dx
      stays 0, unchanged); the preview audits pass, English 315-319 over 121 frames
      (`preview-en-315-319-b.json`) and Chinese 310-318 over 241 frames
      (`preview-zh-310-318.json`); check-picture zh pass, 25,981 frames, and en pass, 26,491
      frames (ticket 01798431770300446000-36130-5421a31cbc9f5696.json, released 12:28:01 CST).
- [x] 1.3 Run `mise run check` and `openspec validate refine-edition-2-1-5 --strict`. Done when
      both pass. Met (2026-12-28): `mise run check` exit 0 in 28 s (Prettier matched, 11
      pytest passed; `build/evidence/refine-edition-2-1-5/mise-check.out`); the strict
      OpenSpec validation exit 0, valid, skip_specs set with zero deltas accepted.

## 2. Edition

- [x] 2.1 Bind take 305607 for English thought 08.1 and run `filmkit narrate --edition en`.
      Met (2026-12-28): `content/en/voice-reference.json` `retakes/08/groups/1` seed 107632 to
      305607 (commit 71fa4df, text and spoken digests unchanged); the English narration exit 0
      under ticket 01798426048929848000-77959-4fa5230e6761e2b5.json (queued 10:47:29 CST,
      admitted 11:17:15, released 11:22:13), fit free_seconds 0.47570833333; the Chinese
      narration exit 0 under ticket 01798430261174647000-23948-8ac6bbce1fa4ad38.json (admitted
      11:57:41, released 12:02:32), free_seconds 0.21041666666666667 (`narrate.out`,
      `narrate-zh.out`).
- [x] 2.2 Rebuild both editions under filmkit 0.53.1: `filmkit check`, `build`,
      `geometry-check`, `check-picture`, `package-film`, `scan-film`, `verify --technical-only`.
      Met (2026-12-28): light nodes pass outside tickets: check-sound, stage-picture,
      stage-picture-uncaptioned, prove-captions and entry (`light-nodes.out`),
      player-check-cover (`light-nodes-cover.out`), validate-picture (`light-nodes-validate.out`),
      validate-picture-uncaptioned (`light-nodes-validate-uncaptioned.out`); heavy nodes each
      under one ticket, all exit 0: geometry-check (66028, 0 findings), check-picture (36130,
      zh 25,981 and en 26,491 frames), render-picture (91352, lowest PSNR 49.53 and 49.94 dB),
      render-picture-uncaptioned (54032, 49.58 and 50.06 dB), qualify-renderer:zh (59170, pass,
      findings none), compare-pictures (24991, both pass, 0 findings), package-film (52870),
      scan-film (75040, over_limit 0), validate-picture x4 and verify --technical-only (99959,
      pass, 665 files hashed, both editions pass). Outputs in `part-*.out`; full ticket ids in
      the ticket logs of `build/evidence/refine-edition-2-1-5/`.
- [x] 2.3 Review round 28: `filmkit review prepare`, an independent review of both editions,
      `filmkit review record`. Met (2026-12-28): `filmkit review prepare --round 28` exit 0
      under ticket 01798440436271708000-46781-4c5a7eb8e03363a0.json (released 14:51:39 CST,
      25 members, player-check pass, the media and player pages reading Version 2.1.5; the
      first prepare, ticket 01798438152572902000-20918-baa20299a7c33793.json at 14:13:59, was
      redone after `VERSION` moved to 2.1.5); two independent Opus 5.6 reviewers wrote
      review-en.json and review-zh.json in `build/evidence/reviews/round-28/`; the review
      record on round 28 exit 0 (dry run first): zh 100.0
      (minimum 100, 0 findings), en 99.8 (minimum 99, 0 material, 4 notes EN-R28-01 to
      EN-R28-04), 信、达、雅 pass in both; records written to `build/artifacts/review/round-28/`.
- [x] 2.4 Cut edition 2.1.5: `VERSION` 2.1.5, Changelog section, `filmkit deliver`,
      `filmkit release`, `filmkit verify --release`. Met (2026-12-28): VERSION reads 2.1.5 and
      the `[Unreleased]` entry was written before the rebuild (commit 1f67a28); the release
      exit 0 under ticket 01798443713822462000-80238-175e941bc3be7cce.json (released
      15:45:19 CST) wrote the `[2.1.5] - 2026-12-28` section and `content/release.json`
      (version 2.1.5, 21 assets; commit d0776c0); the delivery exit 0 under ticket
      01798443261941848000-51942-4ea60798f15bae68.json (released 15:41:33 CST): 25 members to
      /Users/yheng/Movies/ethos-introduction-film, all match, three player pages pass; the
      release verification exit 0 under ticket 01798443978458790000-3799-7284ffb119d01abf.json
      (released 15:58:17 CST): pass, 665 files hashed, every node fresh and passed, release
      2.1.5 (`build/evidence/refine-edition-2-1-5/report.json`).

After the tasks the ETHOS lifecycle runs the full proof, the archive of this Change, land,
closeout, the release tag `v2.1.5`, publishing, the clean-clone rebuild report on the release
page and hosted CI.
