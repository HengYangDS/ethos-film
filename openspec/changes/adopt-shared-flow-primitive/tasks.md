## 1. Shared primitive

- [x] 1.1 Point `picture/film/drawing/links.js` at `filmkit/drawing/flows.js` and drop its own
      flow code. Done when `npm test` passes. (27 tests pass; `playback.js` also publishes
      `layout.flows` in `window.__filmLayout`)
- [x] 1.2 Rebuild both editions under filmkit 0.60.0 and compare them with release 2.1.9; read
      the motion audit's flow report. Done when the comparison and the flow report are recorded
      and the next step is stated. (check-picture refused three flows over 450 px/s: zh 07 476,
      zh 08 11019, en 07 476; owner chose fix and edition 2.2.0)

## 2. Edition 2.2.0

- [x] 2.1 Fix the refused flows: scene 07 flow yields to the crossing glide (`crossYield`),
      scene 08 rail flow continues across the stage cut (`railClock`). Done when `check-picture`
      passes both editions with flows published. (flows published, 0 pace findings, worst
      440 px/s)
- [x] 2.2 Rebuild both editions and compare with 2.1.9. Done when the comparison is recorded.
      (films differ; captions, transcripts, covers byte-identical)
- [x] 2.3 Cut edition 2.2.0: `VERSION` and `CHANGELOG`, review round 33, deliver, release,
      verify `--release`. (round 33: zh 100.0, en 99.8, lowest 99; deliver 25 members; release
      recorded; verify --release 670 files pass)
- [ ] 2.4 Archive, prove, land, publish and retire the lane. Done when `v2.2.0` is tagged and
      published and the lane is retired.
