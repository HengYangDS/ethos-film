/* Drawing primitives: text, strokes, fills and the basic shapes every mark is drawn from. From ddwg-film v1.0.0 (c4e8aac), picture/film.js. */

import { along, lengthOf, stroke } from "filmkit/drawing/strokes.js";
import { ctx, layout } from "filmkit/canvas.js";
import { P } from "../palette.js";
import { clamp } from "filmkit/timing/easing.js";
import { drawShare, drawStart, drawTime } from "../timing/pauses.js";
/* The share drawn of a stroke that `draw` ({t, at, least, lead}) draws on from `at` over `extent` (the share of its
 * full `length` it reaches) at the film's tip pace (drawShare): a long stroke takes longer than a short one, so no tip
 * races; it rests with the voice in a quiet, and one whose words come late in their thought sets off a little sooner,
 * by at most `lead`, so it is whole by the thought's quiet (drawStart). */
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
/* A polyline drawn on from its start: `upto` is the share of its length drawn, so it grows continuously rather than a
 * segment at a time; with `draw` it draws on over that share, paced by its own length (drawnShare). */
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
