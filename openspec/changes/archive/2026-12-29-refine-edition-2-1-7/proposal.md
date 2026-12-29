## Why

Round 29 reviewed edition 2.1.6: the Chinese edition scored 99.7 with one note (ZH-R29-01: the
two upper legend notes of the ETHOS mark in 09.4 break inside 自己 and 行动), the English edition
99.8 with four notes carried from round 28 or measured with no impact. After the release the
owner watched the delivered films on 29 December 2026 and found two classes of visual defect
still present: text or graphic spacing too small, squeezed together, and line start and end
points in unreasonable places, typically connector lines in minutes 7–8 (「视频仍存在文字或图间距
过小，挤压在一起的情况。以及存在线的起止点位置不合理，视觉上有问题」; 「尤其是连接线，在 7 ～ 8
分钟，有典型的连接线端点不合理情况」). The owner pointed at the 05.3 link from the "Done. All
tests pass." panel to the local-proof plane (`build/evidence/owner-notes-2026-12-29/frames/crop-428-link.png`)
and asked for the common defects to be found and fixed at their root across the whole film
(「寻找共性的缺陷，全局全范围根因修复」).

The causes are shared, not local. The 05.3 link starts at the claim panel's bounding-box corner
(`edge.right, edge.top`), a point the panel's 16 px corner radius cuts away, so the line begins
16 px beyond the end of the top edge's straight run and about 7 px off the outline, and its end
dot stands 12 px below the plane's bottom edge without touching it. The frame audit measures
only the spacing floors the film declares in `[picture.spacing]`; the film declares `row = 1.5`
alone, so `stack`, `column` and `mark` (a name against a lit stroke or fill: the card borders,
the links and the marks) have never been measured, and the Chinese qualifier
"由风险、规定和结论的范围决定" in 05.4 stands about 24 px (about 1.1 em of its face) from the
boundary card's right border unmeasured. `wrapName` splits a Chinese name between characters
when it carries no list or clause mark; the two legend notes have none, so the break lands
inside 自己 and 行动.

## What Changes

- Declare the remaining spacing floors in `content/film.toml` `[picture.spacing]` (`stack`,
  `column`, `mark`) and fix every pair the frame audit then gates, by changing the picture's
  layout or by declaring a recorded exception with its reason where the design keeps the gap.
- Anchor link endpoints on the outline of the rounded shape they connect: export the claim
  panel's corner radius, start the 05.3 link on the panel's top edge where its straight run ends
  and end it on the plane's bottom edge, and fix every other link whose endpoint sits at a
  bounding corner or inside or off the outline it connects.
- Author the two Chinese legend notes of 09.4 as their lines in `content/zh/picture.json`, so no
  line breaks inside a word, and check every other Chinese wrapped name for a break inside a word.
- Cut edition 2.1.7: rebuild both editions, review round 30, delivery, release, clean-clone
  report and release page.
- Record the change under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `.openspec.yaml` sets `skip_specs: true`.

## Impact

`content/film.toml`, `content/zh/picture.json`, `picture/film/scenes/p05/rule-two.js`,
`picture/film/scenes/claim.js`, any other `picture/film/` module whose links or spacing the
audit gates, `VERSION`, `CHANGELOG.md`, and the records `filmkit deliver` and `filmkit release`
write. Out of scope: script text, narration, timing, and the English review notes that carry
no impact.
