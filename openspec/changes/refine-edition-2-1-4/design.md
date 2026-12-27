## Context

See [proposal.md](proposal.md). Edition 2.1.3 is the published release; round 26 found no
Chinese finding and four English notes, each saying no repair was required. The owner chose the
two optional improvements on 27 December 2026 (「做可选改进」). The engine is filmkit 0.53.1.

## Goals / Non-Goals

**Goals:**

- The English legend notes of 09.4 say what the voice says, subjects included.
- Thought 08.1 of the English edition is clearer than the 17.56 dB round 26 measured.
- Edition 2.1.4 carries both changes through review, delivery and release.

**Non-Goals:**

- Changing any script text, the Chinese edition, or the two notes inside the rules.

## Decisions

1. **The owner's word covers both optional improvements.** The words painted are the narration's
   own words, as the review's repair column names them; no script text changes, so no new text
   approval is needed.
2. **Legend notes: the drawn words grow, the cues stay.** `picture/film/scenes/p09/close.js`
   draws the notes as "distinctions made only where they decide action" and "evidence and
   claims each keeping to their scope". The cue pairs keep the words that time them ("only
   where they decide action", "each keeping to their scope") and the English lead of 0.45 s, so
   each note still appears on the words the review recorded. `PART_NOTE` (220) wraps the longer
   English notes by measure; the geometry check and `check-picture` hold the layout.
3. **Thought 08.1: a clearer auditioned take bound as its retake.** `filmkit.narration.audition`
   synthesizes candidate takes of 08.1 at seed + k * 7919 and judges each by every line the film
   holds; a qualified take whose 16-grid clarity (the review's own cepstral measure) is above
   17.56 dB is bound into `content/en/voice-reference.json` with
   `python -m filmkit.narration.audition apply`, and `filmkit narrate --edition en` narrates the
   thought anew. Take 226417 is bound: on its take WAV it reads 17.97 dB against the 2.1.3 take
   107632's 17.46 dB. The clearer take 305607 (18.02 dB) was bound first, but its 3.68 s length
   against 107632's 3.84 s changed the fit's rounding fraction (free_seconds 0.476 against
   0.390), moving the English timeline 0.043 s later at scene 04, where the mass run crossed the
   1.5 s gate (316.50-318.00); the Change does not widen to scene 04's picture. A candidate that
   does not qualify, or a clarity not above 17.56 dB, stops the Change.
4. **Edition 2.1.4, reviewed anew.** The films change, so the reproduction standard does not
   inherit the published review: `filmkit review prepare` lays out round 27, an independent
   reviewer reviews both editions, `filmkit review record` records them, then `filmkit deliver`
   and `filmkit release` cut 2.1.4 with a clean-clone rebuild report and a release page.

## Risks / Trade-offs

- [The longer English notes may not fit the mouth's 117 px height] → `PART_NOTE` wraps by
  measure; the geometry check and `check-picture` refuse a layout that does not fit.
- [A new take of 08.1 may alter the English runtime or a sound gate] → the narration refits the
  runtime and the gates judge every line; a refusal stops the Change.
- [A new edition reopens the review] → the review is due for changed films; round 27 reviews
  them before delivery.
