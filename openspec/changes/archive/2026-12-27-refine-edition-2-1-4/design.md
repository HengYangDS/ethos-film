## Context

See [proposal.md](proposal.md). Edition 2.1.3 is the published release; round 26 found no
Chinese finding and four English notes, each saying no repair was required. The owner chose the
two optional improvements on 27 December 2026 (「做可选改进」). The engine is filmkit 0.53.1.

## Goals / Non-Goals

**Goals:**

- The English legend notes of 09.4 say what the voice says, subjects included.
- Edition 2.1.4 carries that change through review, delivery and release.

**Non-Goals:**

- Changing any script text, the Chinese edition, or the two notes inside the rules.

## Decisions

1. **The owner's word covers the optional improvement the Change carries.** The words painted are
   the narration's own words, as the review's repair column names them; no script text changes,
   so no new text approval is needed.
2. **Legend notes: the drawn words grow, the cues stay.** `picture/film/scenes/p09/close.js`
   draws the notes as "distinctions made only where they decide action" and "evidence and
   claims each keeping to their scope". The cue pairs keep the words that time them ("only
   where they decide action", "each keeping to their scope") and the English lead of 0.45 s, so
   each note still appears on the words the review recorded. `PART_NOTE` (220) wraps the longer
   English notes by measure; the geometry check and `check-picture` hold the layout.
3. **Thought 08.1 keeps the 2.1.3 take; EN-R26-01 is dropped.** `filmkit.narration.audition`
   found qualified takes clearer than the 17.56 dB round 26 measured (305607, 226417, 329364,
   202660, 337283, from 17.73 to 18.02 dB by the review's cepstral measure on their take WAVs,
   against 107632's 17.46 dB). Each was bound and narrated in turn: their fit rounding fractions
   were 0.476, 0.577, 0.538, 0.568 and 0.640 s against 2.1.3's 0.390 s, and the English timeline
   moved later at scene 04 (the summary's words at 317.610, 317.661, 317.641 and 317.721 s
   against 2.1.3's 317.567 s), where the mass run reached the 1.5 s gate (316.50-318.00 s,
   -127.9 to -129.5 px). Every candidate's thought span is shorter than 107632's, so the fit
   cannot return to 2.1.3's fraction. The Change does not widen to scene 04's picture; the 2.1.3
   take 107632 stays, and the mass gate passes at 2.1.3's timing (run 1.25 s).
4. **Edition 2.1.4, reviewed anew.** The films change, so the reproduction standard does not
   inherit the published review: `filmkit review prepare` lays out round 27, an independent
   reviewer reviews both editions, `filmkit review record` records them, then `filmkit deliver`
   and `filmkit release` cut 2.1.4 with a clean-clone rebuild report and a release page.

## Risks / Trade-offs

- [The longer English notes may not fit the mouth's 117 px height] → `PART_NOTE` wraps by
  measure; the geometry check and `check-picture` refuse a layout that does not fit.
- [EN-R26-01 is dropped] → the film keeps 08.1 at 17.56 dB, which round 26 declared inside the
  rules (a single thought is recorded, not judged); a later Change that fixes scene 04's picture
  mass can carry the clearer take.
- [A new edition reopens the review] → the review is due for changed films; round 27 reviews
  them before delivery.
