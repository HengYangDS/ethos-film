import { along, lengthOf, line, stroke } from "filmkit/drawing/strokes.js";
import { ctx, layout, sceneFade } from "filmkit/canvas.js";
import { resolution } from "../canvas.js";
import { wordFade } from "filmkit/canvas.js";
import { LABEL, P, TYPE } from "../palette.js";
import { clamp } from "filmkit/timing/easing.js";
import { drawShare, drawStart, drawTime } from "../timing/pauses.js";
const STRUCTURE = new Set([P.line, P.muted]);
export const drawnShare = (draw, length, extent = 1) => {
  const least = draw.least ?? 0.4,
    way = length * extent,
    share = drawShare(draw.t, drawStart(draw.at, way, least, draw.lead), way, least);
  // The frame publishes each such stroke's share and its tip's peak pace, so a checker can list one that rests
  // part-drawn in a quiet or whose tip races.
  layout.draws?.push({
    scene: layout.scene,
    at: draw.at,
    share,
    pace: (1.5 * Math.abs(way)) / drawTime(way, least),
  });
  return extent * share;
};
export function path(points, { upto = 1, draw = null, ...o } = {}) {
  if (points.length < 2) return;
  if (draw) upto = drawnShare(draw, lengthOf(points), clamp(upto));
  if (upto <= 0) return;
  const drawn = upto >= 1 ? points : along(points, upto).kept;
  stroke(() => drawn.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))), {
    width: 2.5,
    color: P.ink,
    ...o,
  });
}
export function ring(
  x,
  y,
  r,
  {
    color = P.evidence,
    alpha = 1,
    width = 2,
    upto = 1,
    draw = null,
    start = -Math.PI / 2,
    dash = null,
  } = {},
) {
  if (draw) upto = drawnShare(draw, 2 * Math.PI * r, clamp(upto));
  if (upto <= 0) return;
  // An ellipse turned to the start angle and swept from zero: the renderer's browser computes an arc's end angle in
  // single precision, and through a whole turn from a start away from zero it can paint no ink at all. The start is
  // brought into one turn first, so a ring turning with voice time keeps a small rotation.
  const turn = 2 * Math.PI,
    from = ((start % turn) + turn) % turn;
  stroke(() => ctx.ellipse(x, y, r, r, from, 0, turn * clamp(upto)), {
    color,
    alpha,
    width,
    dash,
  });
}
