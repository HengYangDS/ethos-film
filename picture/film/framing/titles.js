/* The title signature and the credits. */

import { line, text } from "filmkit/drawing/strokes.js";
import { en } from "../edition.js";
import { P } from "../palette.js";
import { film, word } from "filmkit/timeline.js";
import { ramp } from "filmkit/timing/easing.js";
/* The title card's layout: the wordmark at the top left, a rule across the card under it, the motto under the rule,
 * and the author's name and the voice note at the rule's right end. The rule and the motto share their left edge, and
 * the rule, the name and the note share their right edge. */
const WORDMARK = { x: 237, y: 300 },
  TITLE_LEFT = 260,
  TITLE_RIGHT = 1624,
  RULE_Y = 652,
  MOTTO_Y = 724,
  SIGNED_Y = 846,
  NOTE_Y = 902;
export function titleSignature(alpha, signed = alpha) {
  text("ETHOS", WORDMARK.x, WORDMARK.y, 300, {
    bold: true,
    tracking: -4,
    alpha,
    baseline: "top",
    role: "title",
  });
  line(TITLE_LEFT, RULE_Y, TITLE_RIGHT, RULE_Y, { color: P.line, width: 1, alpha });
  text(word("evidence-grounded-trust"), TITLE_LEFT, MOTTO_Y, en ? 42 : 50, {
    alpha,
    role: "title",
  });
  text("Yang HENG", TITLE_RIGHT, SIGNED_Y, 34, { align: "right", alpha: signed, role: "title" });
}
export function credits(t) {
  const start = film.duration - film.credits_duration;
  const a = ramp(t, start, 0.5);
  titleSignature(a, ramp(t, start + 0.2, 0.5));
  // The note follows the author's name, which inks in from 0.2 s, so the credits read title, author, note (M8-11).
  text(word("narration-synthetic-voice"), TITLE_RIGHT, NOTE_Y, 24, {
    align: "right",
    color: P.muted,
    alpha: ramp(t, start + 0.45, 0.35),
    role: "title",
  });
}
