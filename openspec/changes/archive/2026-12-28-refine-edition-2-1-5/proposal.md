## Why

Round 27 reviewed edition 2.1.4: the Chinese edition scored 100.0 with no finding, the English
edition 99.7 with five notes. Round 26's EN-R26-01 said thought 08.1 reads 17.56 dB, about
1.5 dB below its segment; the 2.1.4 Change dropped it because every clearer take auditioned
(305607, 226417, 329364, 202660, 337283) moved the English timeline at scene 04 past the mass
gate: `check-picture:en` refused with `mass off_centre_mass 04: 316.50-318.00 -127.9 to
-129.5 px`, a run of 1.5 s at the gate's limit. The design of that Change said a later Change
that fixes scene 04's picture mass can carry the clearer take; the owner asked for that Change
on 28 December 2026 (「另开 Change」).

## What Changes

- Fix the mass balance of scene 04's delete stage (04.3, `picture/film/scenes/p04/example.js`)
  so its mass no longer stands more than 90 px off x 960 for 1.5 s in the English timeline.
- Bind a clearer auditioned take for English thought 08.1 (take 305607) in
  `content/en/voice-reference.json` and re-narrate the English edition.
- Cut edition 2.1.5: rebuild both editions, review round 28, delivery, release, clean-clone
  report and release page.
- Record the change under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `.openspec.yaml` sets `skip_specs: true`.

## Impact

`picture/film/scenes/p04/example.js`, `content/en/voice-reference.json`, `VERSION`,
`CHANGELOG.md`, and the records `filmkit deliver` and `filmkit release` write
(`content/release.json`, the edition records and the review round). Out of scope: script text,
the Chinese narration, the other round-27 notes, and scene 09.4's legend notes.
