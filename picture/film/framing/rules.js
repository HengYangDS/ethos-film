import { ethosMark, markExtent } from "../drawing/mark.js";
import { labelSize, measure } from "filmkit/drawing/strokes.js";
import { named } from "filmkit/naming/lists.js";
import { NOTE } from "filmkit/naming/names.js";
import { LEADING, nameText, wrapName } from "../naming/names.js";
import { LABEL, P } from "../palette.js";
export const KICK_Y = 196,
  RULE_Y = 218,
  RULE_WRAP = 600,
  GLYPH_GAP = 40;
export function ruleHeadingLayout(
  number,
  statement,
  size,
  glyph,
  { cx = 960, dy = 0, wrap = RULE_WRAP } = {},
) {
  const lines = wrapName(statement, wrap),
    tw = Math.max(measure(number, NOTE), ...lines.map((v) => measure(v))),
    top = KICK_Y - labelSize(NOTE) / 2 + dy,
    bottom = RULE_Y + labelSize(LABEL) * (1 + LEADING * (lines.length - 1)) + dy,
    e = size > 0 ? markExtent(size, glyph) : null,
    gw = e ? e.right - e.left + GLYPH_GAP : 0,
    left = cx - (gw + tw) / 2;
  return {
    lines,
    tx: left + gw,
    mx: e ? left - e.left : null,
    my: e ? (top + bottom) / 2 : null,
    top,
    bottom,
  };
}
export function ruleHeading(
  t,
  {
    number,
    numberAt,
    statement,
    statementAt,
    size = 0,
    glyph = {},
    shares = glyph,
    alpha = 1,
    ...o
  },
) {
  const h = ruleHeadingLayout(number, statement, size, glyph, o);
  if (size > 0) ethosMark(h.mx, h.my, size, { ...shares, alpha });
  nameText(number, h.tx, KICK_Y + (o.dy ?? 0), {
    align: "left",
    size: NOTE,
    color: P.muted,
    alpha: alpha * named(t, numberAt),
  });
  nameText(h.lines, h.tx, RULE_Y + (o.dy ?? 0), {
    align: "left",
    valign: "top",
    alpha: alpha * named(t, statementAt),
  });
  return h;
}
