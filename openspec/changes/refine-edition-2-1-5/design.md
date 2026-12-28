## Context

See [proposal.md](proposal.md). Edition 2.1.4 is the published release; round 27 found no
Chinese finding and five English notes, none material. Round 26's EN-R26-01 (thought 08.1
reads 17.56 dB by the 16-grid median) was dropped from 2.1.4 because the clearer takes moved
the English timeline at scene 04 past the mass gate. The engine is filmkit 0.53.1.

## Goals / Non-Goals

**Goals:**

- Scene 04's picture holds its mass within 90 px of x 960 for less than 1.5 s on the English
  timeline with a clearer 08.1 take.
- Edition 2.1.5 carries the clearer take through review, delivery and release.

**Non-Goals:**

- Changing any script text, the Chinese narration, or the other round-27 notes.
- Weakening or declaring an exception to the mass gate.

## Decisions

1. **Scene 04's mass is fixed in the picture, not in the timing.** The gate measures the
   picture's lit mass on the edition's timeline; the 2.1.4 audit showed the run at 316.50-318.00 s
   (2.1.3 timing 316.50-317.75 s) in the delete stage of 04.3, at -127.9 to -129.5 px. The
   Change changes the stage's layout or its stage shift, keeping the words, cues and stage cuts.
2. **Take 305607 for thought 08.1.** It is the clearest of the five qualified takes auditioned
   in the 2.1.4 Change (18.02 dB by the 16-grid median on its take WAV, against 107632's
   17.46 dB) and has the smallest fit rounding fraction (0.4757 s against 2.1.3's 0.390 s), so
   the English timeline moves least (0.043 s at scene 04).
3. **Edition 2.1.5, reviewed anew.** The films change, so the reproduction standard does not
   inherit the published review: `filmkit review prepare` lays out round 28, an independent
   reviewer reviews both editions, `filmkit review record` records them, then `filmkit deliver`
   and `filmkit release` cut 2.1.5 with a clean-clone rebuild report and a release page.

## Risks / Trade-offs

- [A clearer take shifts the English timeline by 0.043 s] → the picture fix leaves the mass run
  under 1.5 s with margin, and `check-picture:en` holds it.
- [The picture change touches both editions] → the Chinese edition's mass run must stay passing;
  both editions rebuild and are reviewed in round 28.
