## Context

See [proposal.md](proposal.md). Edition 2.1.6 is the published release; the engine is filmkit
0.55.1. Round 29 found one Chinese note (ZH-R29-01) and four English notes, none material. The
owner's notes of 29 December 2026 name two classes of defect in the delivered films: spacing too
small, and line endpoints in unreasonable places.

## Goals / Non-Goals

**Goals:**

- Every spacing relation the frame audit can measure has a declared floor and passes: a name
  against another name on its row (`row`), a name below another (`stack`), a wrapped label's
  lines against the next name (`column`), and a name against a lit stroke or fill (`mark`).
- Every link that connects a rounded shape starts and ends on that shape's outline, or at the
  same small clear of it that the scene's other links keep, never at a bounding-box corner or
  inside the shape.
- No Chinese name breaks inside a word.

**Non-Goals:**

- Weakening or dropping a floor to pass, and changing the words, cues, narration or timing.
- Changing the English review notes that carry no impact.

## Decisions

1. **Declare the spacing floors the audit already reads, then fix what it gates.** filmkit's
   frame audit (`picture/frame-audit/spacing.mjs`) measures `row`, `stack`, `column` and `mark`
   whenever `[picture.spacing]` declares a floor for each; the film declared `row` alone. The
   Change declares the others: `stack = 0.75`, `column = 1.0`, `mark = 0.3` (em of the smaller
   face, the name's own face for `mark`). `mark` is 0.3 because the designed padding inside a
   card is about 0.4 em, and under 0.3 em a name reads as touching the mark; a 1.0 floor would
   have gated the design's own padding. Every pair the audit then gated is fixed in layout, not
   recorded as an exception.
2. **Link endpoints are anchored on the outline.** The claim panel's corner radius is exported
   beside its geometry (`CLAIM_RADIUS = 16` in `claim.js`), and the 05.3 link starts on the
   panel's top edge where the straight run ends (`edge.right - CLAIM_RADIUS`) and ends on the
   local-proof plane's bottom edge instead of its bounding corner. The 04.6 links leave their
   card on its right border instead of 20 px inside it. Links that end at a name or a panel take
   the larger clear the mark floor asks for (05 boundary, 08 release).
3. **Spacing fixes in layout.** Every gated pair moved its owning gap rather than its label:
   03 lifetimes term rows 2 px higher; 03 tools the English gloss one `NAME_GAP` under its name
   (Chinese keeps `TERM_STACK`, centred as a qualifier) and the layer name 4 px higher; 05
   outcomes the waits line 14 px lower and the open mark 3 px lower; 05 verified the rejected
   name 3 px higher and the panel 1 px higher, keeping the gap over the mark floor; 06 the stop
   sign left of the wider of the term and its qualifier; 07 `KEY_GAP` 16; 08 handoff the labels
   2–6 px apart and the bubble 6 px lower; 08 feedback panels resized (`PANEL_W` 390 in English,
   height 149 and note 49, the English note 17 px higher; Chinese note 6 px lower to clear the
   stop sign) so the panel's stroke-inclusive box stays under the 60,000 px² container
   threshold; 09 close the point's names 4 px lower, clear of the lower passage. The 05
   outcomes example beat also holds `c.isUnknown` so the English still run stays under 3.5 s.
4. **Chinese lines that would break inside a word are authored as their lines.** `wrapName`
   breaks a Chinese name between characters only when it has no list or clause mark; its
   contract says such a name is authored as its lines. The two legend notes of 09.4 carry a
   newline in `content/zh/picture.json` at a phrase boundary (`各自守在` / `自己的范围里`,
   `只在决定` / `行动的地方分开`) and are declared as wrapping exceptions in `content/film.toml`
   with the same reason.
5. **Edition 2.1.7, reviewed anew.** The picture changes, so the reproduction standard does not
   inherit the published review: `filmkit review prepare` lays out round 30, an independent
   reviewer reviews both editions, `filmkit review record` records them, then `filmkit deliver`
   and `filmkit release` cut 2.1.7 with a clean-clone rebuild report and a release page.

## Risks / Trade-offs

- [Moving a label changes the drawn frames and the stage's derived standing] → each move was
  checked with `filmkit preview --audit-only` over the affected span, then `check-picture` on
  both editions; both editions rebuild and are reviewed in round 30.
- [A tighter `mark` floor than 0.3 would gate the designed card padding] → the floor records
  the design's own clear, and the comment in `content/film.toml` says so; raising it is a
  design change, not a gate change.
