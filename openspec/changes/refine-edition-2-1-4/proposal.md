## Why

Round 26 reviewed edition 2.1.3: the Chinese edition scored 100.0 with no finding, the English
edition 99.7 with four notes, and each note said no repair was required. On 27 December 2026 the
owner chose to do the two optional improvements (「做可选改进」). EN-R26-04: the English legend
notes of 09.4 paint "only where they decide action" and "each keeping to their scope", leaving
out the spoken subjects "distinctions made" and "evidence and claims"; the review names the
words to paint if a later picture-names sheet adds them. EN-R26-01: thought 08.1 reads 17.56 dB
by the review's 16-grid median, about 1.5 dB below its segment (the 18.0 dB floor holds for the
soundtrack and every segment, and a single thought is recorded, not judged). The other two
notes, EN-R26-02 (two cues at 25.0 characters per second) and EN-R26-03 (longest unmarked pause
0.31 s), are inside the rules and stay as they are.

## What Changes

- Paint the two English legend notes of 09.4 in the full spoken words, the cues that time them
  unchanged.
- Re-narrate thought 08.1 of the English edition with a clearer take, chosen by measure from the
  audition's qualified candidates and bound as a retake in the cast.
- Cut edition 2.1.4: rebuild both editions, review round 27, delivery, release, clean-clone
  report and release page.
- Record the change under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `film-reproduction` states how a rebuilt edition is reviewed; this edition changes the
films, so the review is reopened. `.openspec.yaml` sets `skip_specs: true`.

## Impact

`picture/film/scenes/p09/close.js`, `content/en/voice-reference.json`, `VERSION`,
`CHANGELOG.md`, and the records `filmkit deliver` and `filmkit release` write
(`content/release.json`, the edition records and the review round). Out of scope: the Chinese
edition's picture and narration, the other round-26 notes, and the ETHOS pin.
