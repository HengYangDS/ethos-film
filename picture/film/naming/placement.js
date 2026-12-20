import { measure } from "filmkit/drawing/strokes.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameText, wrapName } from "./names.js";
import { LABEL, P } from "../palette.js";
export const CONTENT_CY = 500;
export const rowNameTop = (bottoms, gap = NAME_GAP) => Math.max(...bottoms) + gap;
export function railNames(
  names,
  xs,
  y,
  {
    side = 1,
    gap = NAME_GAP + 18,
    size = LABEL,
    alpha = () => 1,
    color = () => P.ink,
    wrap = RAIL_WRAP,
    set = `rail:${names[0]}`,
  } = {},
) {
  // Each name may use the rail up to its neighbours' share, less a gap, and wraps no wider than the rail's wrap width.
  const room = (i) =>
    Math.min(i ? xs[i] - xs[i - 1] : Infinity, i + 1 < xs.length ? xs[i + 1] - xs[i] : Infinity) -
    30;
  names.forEach((v, i) => {
    const width = Math.min(wrap, room(i));
    nameText(v, xs[i], y + side * gap, {
      width,
      size,
      valign: side > 0 ? "top" : "bottom",
      align: "center",
      alpha: alpha(i),
      color: color(i),
      set,
    });
  });
}
const RAIL_WRAP = 240;
export function railStations(
  names,
  first,
  last,
  { size = LABEL, gap = 34, wrap = RAIL_WRAP } = {},
) {
  const widths = names.map((v) =>
    Math.max(...wrapName(v, wrap, size).map((line) => measure(line, size))),
  );
  const need = widths.slice(1).map((w, i) => (widths[i] + w) / 2 + gap),
    pitch = names.length > 1 ? (last - first) / (names.length - 1) : 0;
  if (need.every((d) => d <= pitch)) return names.map((_, i) => first + i * pitch);
  const slack =
    Math.max(0, last - first - need.reduce((a, b) => a + b, 0)) / Math.max(1, need.length);
  return need.reduce((xs, d) => [...xs, xs.at(-1) + d + slack], [first]);
}
export function radialName(v, cx, cy, r, a, { gap = NAME_GAP, ry = r, width = 260, ...o } = {}) {
  const c = Math.cos(a),
    sn = Math.sin(a),
    x = cx + c * (r + gap),
    y = cy + sn * (ry + gap);
  const align = c > 0.3 ? "left" : c < -0.3 ? "right" : "center",
    valign = align === "center" ? (sn > 0 ? "top" : "bottom") : "middle";
  return nameText(v, x, y, { align, valign, width, ...o });
}
