/* 02.6 The usual answer is more process: another register, another ledger, another copy of the same rule. Each needs
 * someone to maintain it; over time they go stale, contradict each other and become a burden of their own. */

import { ctx } from "filmkit/canvas.js";
import { box, line, stroke } from "filmkit/drawing/strokes.js";
import { cross, documentIcon } from "../../drawing/symbols.js";
import { en } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { listIn } from "../../naming/lists.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameText } from "../../naming/names.js";
import { railNames } from "../../naming/placement.js";
import { FRAME_AXIS, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
import { glideShare } from "../../timing/pauses.js";
/* The shelf's geometry: three records stand on it at one pitch about the frame's axis, each 4 px above the shelf and
 * named over it; the shelf overhangs the outer records by 40 px, its name hangs under it, and the caption stands one
 * row further down. While a record lights, its outline stands LIT_PAD clear of it. */
const RECORD_W = 136,
  RECORD_H = 166,
  RECORD_PITCH = 240,
  RECORD_LIFT = 4,
  LIT_PAD = 8,
  SHELF_Y = 700,
  SHELF_OVERHANG = 40,
  SINK = 28,
  CAPTION_Y = 806;
/* A record of the process: a document whose middle row is the rule it keeps; `stale` dims it to a dashed outline. */
function record(x, y, w, h, { alpha = 1, stale = 0 } = {}) {
  if (alpha < 0.01) return;
  documentIcon(x - w / 2, y - h / 2, w, h, { alpha: alpha * (1 - stale), rows: 0 });
  box(x - w / 2, y - h / 2, w, h, {
    stroke: P.ink,
    alpha: alpha * stale * 0.7,
    radius: 4,
    width: 2,
    dash: [7, 7],
  });
  stroke(
    () =>
      [-2, -1, 1, 2].forEach((k) => {
        ctx.moveTo(x - w * 0.32, y + k * h * 0.16);
        ctx.lineTo(x + w * (k % 2 ? 0.16 : 0.3), y + k * h * 0.16);
      }),
    { color: P.muted, alpha: alpha * mix(0.8, 0.5, stale), width: 2 },
  );
  line(x - w * 0.32, y, x + w * 0.32, y, {
    color: P.ink,
    alpha: alpha * mix(1, 0.6, stale),
    width: 3,
  });
}
/* The shelf the process stands on, which cuts in named as more process on those words; the three records arrive on
 * it on their words, each named over it. Kept up, each lights in turn; then the records go stale, cross each other
 * where they meet and press the shelf down, and what they have become is named under the shelf. */
export function stageLedgers(t, a, c) {
  if (a <= 0) return;
  const xs = [FRAME_AXIS - RECORD_PITCH, FRAME_AXIS, FRAME_AXIS + RECORD_PITCH],
    ats = [c.register, c.ledger, c.copyRule],
    stale = ramp(t, c.stale - 0.15, 0.4),
    fight = ramp(t, c.fight - 0.15, 0.4),
    sink = SINK * glideShare(t, c.burden + 0.05, SINK, 0.6),
    SY = SHELF_Y + sink;
  line(xs[0] - RECORD_W / 2 - SHELF_OVERHANG, SY, xs[2] + RECORD_W / 2 + SHELF_OVERHANG, SY, {
    color: P.ink,
    alpha: a,
    width: 3,
  });
  nameText(word("more-process"), FRAME_AXIS, SY + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, c.process),
  });
  xs.forEach((x, i) => {
    const on = a * ramp(t, ats[i] - 0.15, 0.4),
      kept = clamp((t - c.keepUp - 0.05 - 0.3 * i) / 0.5),
      lit = kept > 0 && kept < 1 ? Math.sin(Math.PI * kept) : 0;
    record(x, SY - RECORD_LIFT - RECORD_H / 2, RECORD_W, RECORD_H, { alpha: on, stale });
    if (lit > 0)
      box(
        x - RECORD_W / 2 - LIT_PAD,
        SY - RECORD_LIFT - RECORD_H - LIT_PAD,
        RECORD_W + 2 * LIT_PAD,
        RECORD_H + 2 * LIT_PAD,
        {
          stroke: P.ink,
          alpha: on * lit * 0.6,
          radius: 8,
          width: 3,
        },
      );
  });
  // The third English name stands on one line, which its share of the rail holds: no break leaves both lines balanced
  // without ending one on "of" or "the".
  railNames(
    en
      ? [word("register"), word("ledger"), [word("copy-of-the-same-rule")]]
      : [word("register"), word("ledger"), word("copy-of-the-same-rule")],
    xs,
    SY - RECORD_LIFT - RECORD_H,
    { side: -1, gap: NAME_GAP, alpha: (i) => a * listIn(t, ats, i), set: "process" },
  );
  // Where two records meet they contradict each other.
  [0, 1].forEach((i) =>
    cross((xs[i] + xs[i + 1]) / 2, SY - RECORD_LIFT - RECORD_H / 2, 26, {
      color: P.ink,
      alpha: a * fight,
      width: 3.5,
    }),
  );
  // Only the result is named, centred under the shelf's name: the records turned dashed and the crosses between them
  // already show that they went stale and contradict each other, and the caption says so.
  nameText(word("a-burden-of-their-own"), FRAME_AXIS, CAPTION_Y, {
    valign: "top",
    alpha: a * named(t, c.burden),
  });
}
