/* 05.6 What every result other than pass says. By ETHOS's design: a judgment's three outcomes return in one row, as
 * they stood, and block and unknown, every result other than pass, are bracketed under as one and named; under that
 * name the five things they say stand in a column of five rows, each a mark and its name, built on its words. The
 * column stands on the frame's centre from its first state: every row is centred with the part above it, so nothing
 * moves as the list builds. */

import { ctx } from "../../canvas.js";
import { dot, labelSize, line, measure, ring, stroke } from "../../drawing/strokes.js";
import { person } from "../../drawing/symbols.js";
import { askIcon } from "../../drawing/workspace.js";
import { listIn, named } from "../../naming/lists.js";
import { NAME_GAP, NOTE, nameText } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "../../timeline.js";
import { mix, ramp } from "../../timing/easing.js";
import { docMark } from "../p08/rail.js";
import { verdictMark } from "../p04/marks.js";
import { outcomeNames } from "./rule-two.js";

/* One column down the frame's centre: the design's label, the outcomes' row, the bracket under block and unknown, its
 * name, then the five things' rows at one pitch. */
const KINDS = ["pass", "block", "unknown"],
  MARK_R = 18,
  // The bracket's ticks.
  TICK = 14,
  LABEL_Y = 249,
  OUT_Y = 315,
  BRACKET_Y = 361,
  NAME_Y = 401,
  THING_TOP = 475,
  THING_PITCH = 76,
  // The space between the outcomes' three columns.
  COLUMN_GAP = 64;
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

/* The outcomes' row: one column a mark and its name wide, every column the widest's, so the marks stand at one pitch
 * and the bracket beneath block and unknown spans their two columns. */
function rowColumns() {
  const wide =
    MARK_R * 2 + NAME_GAP + Math.max(...outcomeNames().map((v) => measure(v, LABEL)));
  return { wide, step: wide + COLUMN_GAP, marks: [0, 1, 2].map((i) => MARK_R + i * (wide + COLUMN_GAP)) };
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
    x = 960 - (row.wide * 3 + COLUMN_GAP * 2) / 2,
    em = labelSize(LABEL),
    names = outcomeNames(),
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
    nameText(names[i], mx + MARK_R + NAME_GAP, OUT_Y, { align: "left", alpha });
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
