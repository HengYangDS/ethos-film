The rebuild, the review's films and the proof run as children of host tickets where the engine's
plan calls them heavy.

## 1. Picture

- [x] 1.1 Paint the English legend notes of 09.4 in the full spoken words in
      `picture/film/scenes/p09/close.js`, cues unchanged. Done when the composed picture draws
      both notes in full and `mise run check` and the geometry check pass. Met (2026-12-27):
      commit 83518e8 authors the passages note as "distinctions made / only where they /
      decide action" and the boundary note as "evidence and claims / each keeping / to their
      scope", cues unchanged, with the third `[[picture.wrapping.exceptions]]` in
      `content/film.toml` for the boundary lines; geometry-check zh 25,980 and en 26,490
      frames, 0 findings (ticket 01798391800559681000-34786-1cc130fb301eb2d8.json, released
      01:16:40 CST); check-picture en pass, 26,491 frames (ticket
      01798391846337141000-39361-7f2809129eb3cd5a.json, released 01:17:26 CST); `mise run check`
      exit 0 on the final head 3a83d0c (24.6 s, Prettier matched, 11 pytest passed;
      `build/evidence/refine-edition-2-1-4/mise-check-final.out`).

## 2. Edition

- [x] 2.1 Rebuild both editions under filmkit 0.53.1: `filmkit check`, `narrate`, `build`,
      `check-picture`, `geometry-check`, `package-film`, `scan-film`, `verify --technical-only`.
      Met (2026-12-28): `filmkit check` pass; narrate en exit 0 (ticket
      01798391267097147000-98090-dd3f9c97592266ce.json, released 01:15:28 CST, segment 08
      reused, fit fraction 0.3903333) and zh exit 0 (ticket
      01798372506525209000-10379-fea6ce108064be80.json, released 20:08:25 CST); light nodes
      pass (light-nodes-107632.out); heavy nodes each under their own ticket, all exit 0:
      geometry-check (01798391800559681000-34786-1cc130fb301eb2d8.json), check-picture
      (01798391846337141000-39361-7f2809129eb3cd5a.json), render-picture
      (01798391993489218000-51370-3cabe18962837b93.json, lowest PSNR 48.5 dB),
      render-picture-uncaptioned (01798392896540058000-20871-3ee110a61a265f67.json, 48.55 dB),
      qualify-renderer zh (01798393960518058000-66966-5ae6fc8c51eed6fb.json, pass, findings
      none), compare-pictures (01798394786828144000-8279-71b0814eceec0366.json, both pass, 0
      findings), package-film (01798395140066403000-63582-12d9933c56f3264f.json), scan-film
      (01798395687045403000-60347-1b13e115d2a0540c.json, over_limit 0), validate-picture four
      nodes and verify --technical-only (01798396401572062000-9458-ae89262acf709cba.json,
      pass, 840 files hashed, zh and en pass). Outputs in
      `build/evidence/refine-edition-2-1-4/part-*.out`.
- [x] 2.2 Review round 27: `filmkit review prepare`, an independent review of both editions,
      `filmkit review record`. Met (2026-12-28): `filmkit review prepare --round 27` exit 0 under
      ticket 01798397008838496000-66722-2f43a500857a765b.json (released 02:50:18 CST, 25
      members, player-check pass); two independent Opus 5.6 reviewers wrote review-en.json and
      review-zh.json in `build/evidence/reviews/round-27/`; `filmkit review record` exit 0:
      zh 100.0 (minimum 100, 0 findings), en 99.7 (minimum 99, 0 material, 5 notes EN-R27-01 to
      EN-R27-05), 信、达、雅 pass in both; records written to
      `build/artifacts/review/round-27/`.
- [x] 2.3 Cut edition 2.1.4: `VERSION` 2.1.4, Changelog section, `filmkit deliver`,
      `filmkit release`, `filmkit verify --release`. Done when `content/release.json` states
      2.1.4, the delivery reads back with every digest matching, and `filmkit verify --release`
      passes. Met (2026-12-28): VERSION reads 2.1.4 (commit caf27d8); the `[2.1.4]` Changelog
      section and `content/release.json` (21 assets, version 2.1.4) were written by `filmkit release`
      exit 0 under ticket 01798400193846299000-30031-6ca5ab358daa0763.json (released
      03:36:41 CST; commit 3a83d0c); `filmkit deliver` exit 0 under ticket
      01798399950507594000-95763-8f9bb5ed445e43a6.json (released 03:34:35 CST): 25 members to
      /Users/yheng/Movies/ethos-introduction-film, all match, three player pages pass;
      `filmkit verify --release build/artifacts/release` exit 0 under ticket
      01798400338523713000-46801-753c107ce56eaf34.json (released 03:39:05 CST): pass, 840 files
      hashed, every node fresh and passed, release 2.1.4.

After the tasks the ETHOS lifecycle runs the full proof, the archive of this Change, land,
closeout, the release tag `v2.1.4`, publishing, the clean-clone rebuild report on the release
page and hosted CI.

Note: EN-R26-01 (re-narrate 08.1) is dropped; the 2.1.3 take 107632 stays. Five clearer
qualified takes each moved the English timeline at scene 04 past the 1.5 s mass gate (see
design.md decision 3).
