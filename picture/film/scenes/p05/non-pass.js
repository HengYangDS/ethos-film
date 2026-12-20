/* 05.6 What every result other than pass says. By ETHOS's design: a judgment's three outcomes return in one row, as
 * they stood, and block and unknown, every result other than pass, are bracketed under as one and named; under that
 * name the five things they say stand in a column of five rows, each a mark and its name, built on its words. The
 * column stands on the frame's centre from its first state: every row is centred with the part above it, so nothing
 * moves as the list builds. */

import { ctx } from "filmkit/canvas.js";
import { dot, labelSize, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { person } from "../../drawing/symbols.js";
import { askIcon } from "../../drawing/workspace.js";
import { named } from "filmkit/naming/lists.js";
import { listIn } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { nameText, termRow } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { docMark } from "../p08/rail.js";
import { verdictMark } from "../p04/marks.js";
import { outcomeNames, outcomeQuals } from "./rule-two.js";
/* One column down the frame's centre: the design's label, the outcomes' row, each outcome's condition on its name's
 * line as the outcomes stood in 05.5, the bracket under block and unknown, its name, then the five things' rows at one
 * pitch. The conditions give the row its width and height, and stay as the five things begin, so no more than twelve
 * names stand at once. */
const KINDS = ["pass", "block", "unknown"],
  MARK_R = 18,
  TICK = 14,
  LABEL_Y = 249,
  OUT_Y = 315,
  BRACKET_Y = 391,
  NAME_Y = 431,
  THING_TOP = 505,
  THING_PITCH = 76,
  COLUMN_GAP = 64,
  ROW_LEAN = L(0, 5);
const notPassName = () => L("只要不是通过", "Any result other than pass");
const thingNames = () =>
  L(
    ["发生了什么", "为什么停下", "证据，或者缺什么事实", "下一步做什么才安全", "是否需要人决定"],
    [
      "What happened",
      "Why that step stopped",
      "Its evidence, or the missing fact",
      "The one safe next action",
      "Whether a person has to decide",
    ],
  );
/* The outcomes' row: one column a mark and its name or its condition wide, every column the widest's, so the marks
 * stand at one pitch and the bracket beneath block and unknown spans their two columns; `ink` is how far the row's
 * ink reaches from its left edge, to the end of the last column's longer line, so the row centres on what it shows. */
function rowColumns() {
  const quals = outcomeQuals(),
    text = outcomeNames().map((v, i) =>
      Math.max(measure(v, LABEL), measure(quals[i].join(""), NOTE)),
    ),
    wide = MARK_R * 2 + NAME_GAP + Math.max(...text),
    marks = [0, 1, 2].map((i) => MARK_R + i * (wide + COLUMN_GAP));
  return { wide, marks, ink: marks[2] + MARK_R + NAME_GAP + text[2] };
}
/* The five things' column: their marks at one x, their names after the widest mark. */
function thingColumns() {
  const names = thingNames(),
    reach = MARK_R * 2 + NAME_GAP + Math.max(...names.map((v) => measure(v, LABEL)));
  return { left: 960 - reach / 2, names: 960 - reach / 2 + MARK_R * 2 + NAME_GAP };
}
/* The five marks: what happened an event, a point on a short line of time; why a step stopped a question raised, its
 * evidence or the missing fact a document, the safe next action the open step of 05.3, and a decision a person. */
function thingMark(i, x, y, alpha) {
  if (alpha < 0.01) return;
  if (i === 0) {
    line(x - 20, y, x + 20, y, { color: P.ink, alpha, width: 2.5 });
    dot(x, y, 7, { color: P.ink, alpha });
  } else if (i === 1) askIcon(x, y - 1, 19, { alpha, color: P.ink });
  else if (i === 2) docMark(x - 17, y - 22, 34, 44, { alpha, rows: 3 });
  else if (i === 3) {
    ring(x, y, 17, { color: P.ink, alpha, width: 2.5 });
    dot(x, y, 7, { color: P.ink, alpha });
  } else person(x, y + 5, { alpha, size: 0.8 });
}
export function nonPassStage(s, t, c, g) {
  if (g <= 0) return;
  const row = rowColumns(),
    // The row centres on its ink with the conditions; once they leave, the English row's ink ends 104 px nearer, so
    // it stands ROW_LEAN right, where its box stays within 50 px after and its mass within 90 px before.
    x = 960 - row.ink / 2 + ROW_LEAN,
    em = labelSize(LABEL),
    names = outcomeNames(),
    quals = outcomeQuals(),
    things = thingNames(),
    ats = [c.happened, c.why, c.evidence, c.nextSafe, c.person],
    other = g * named(t, c.notPass),
    aside = mix(1, 0.62, ramp(t, c.notPass + 0.2, 0.4));
  nameText(L("按 ETHOS 的设计", "By ETHOS's design"), 960, LABEL_Y, {
    align: "center",
    size: NOTE,
    color: P.muted,
    alpha: g,
  });
  KINDS.forEach((kind, i) => {
    const mx = x + row.marks[i],
      alpha = g * (i ? 1 : aside);
    verdictMark(kind, mx, OUT_Y, MARK_R, { alpha });
    // The row returns as 05.5 left it, one label per outcome: each name with its condition, the condition under it in
    // the column its width makes. Drawn as a name and a condition of its own, every name stood as a new one at the cut,
    // off its words (16 December: unknown 4.3 s after its last, pass 1.8 before its next).
    termRow(
      t,
      [names[i]],
      [c.nonPassFirst],
      quals[i],
      [c.nonPassFirst],
      mx + MARK_R + NAME_GAP,
      OUT_Y - em / 2,
      {
        align: "left",
        alpha,
        inline: false,
      },
    );
  });
  // Block and unknown bracketed under as one, and the name of what they are.
  const bx0 = x + row.marks[1] - MARK_R,
    bx1 = x + row.marks[2] + MARK_R;
  stroke(
    () => {
      ctx.moveTo(bx0, BRACKET_Y - TICK);
      ctx.lineTo(bx0, BRACKET_Y);
      ctx.lineTo(bx1, BRACKET_Y);
      ctx.lineTo(bx1, BRACKET_Y - TICK);
    },
    { color: P.ink, alpha: other, width: 2.5 },
  );
  nameText(notPassName(), 960, NAME_Y, { align: "center", alpha: other });
  const col = thingColumns();
  things.forEach((name, i) => {
    const on = g * named(t, ats[i]);
    thingMark(i, col.left + MARK_R, THING_TOP + i * THING_PITCH, on);
    nameText(name, col.names, THING_TOP + i * THING_PITCH, {
      align: "left",
      alpha: g * listIn(t, ats, i),
      set: "05.6:things",
    });
  });
}
