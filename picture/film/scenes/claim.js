import { ethosMark } from "../drawing/mark.js";
import { box, measure } from "filmkit/drawing/strokes.js";
import { growName } from "../naming/names.js";
import { P } from "../palette.js";
import { L } from "filmkit/timeline.js";
export const CLAIM_H = 84,
  CLAIM_PAD = 60,
  CLAIM_DATUM = 12;
export const claimParts = () => L(["“做完了", "，测试全过”"], ["“Done. ", "All tests pass.”"]);
export const claimWidth = () => measure(claimParts().join("")) + 2 * CLAIM_PAD;
export const datumMark = (x, y, r = CLAIM_DATUM, alpha = 1) =>
  ethosMark(x, y, (512 * r) / 14, { datum: 1, hole: 0, passages: 0, boundary: 0, alpha });
export function claimPanel(
  t,
  x,
  y,
  { alpha = 1, words = alpha, ats = null, datum = 1, datumAt = null } = {},
) {
  const parts = claimParts(),
    w = claimWidth(),
    left = x - w / 2,
    right = x + w / 2;
  box(left, y - CLAIM_H / 2, w, CLAIM_H, { stroke: P.ink, alpha, radius: 16, width: 2.5 });
  growName(t, parts, ats ?? [-Infinity], left + CLAIM_PAD, y, {
    valign: "middle",
    alpha: words,
    build: ats !== null,
  });
  const at = datumAt ?? [right, y];
  if (datum > 0.01) datumMark(at[0], at[1], CLAIM_DATUM * datum, alpha);
  return { left, right, top: y - CLAIM_H / 2, bottom: y + CLAIM_H / 2, width: w, datum: at };
}
