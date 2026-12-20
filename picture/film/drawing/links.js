import { rounded } from "filmkit/drawing/links.js";
import { ctx } from "filmkit/canvas.js";
import { along, dot, lengthOf, stroke } from "filmkit/drawing/strokes.js";
import { drawnShare } from "./strokes.js";
import { P } from "../palette.js";
import { clamp, ease } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
export { along } from "filmkit/drawing/links.js";
export function sharedRun(way, others) {
  const total = lengthOf(way),
    near = ([x, y], other) =>
      other.slice(1).some(([bx, by], k) => {
        const [ax, ay] = other[k],
          dx = bx - ax,
          dy = by - ay,
          d2 = dx * dx + dy * dy,
          u = d2 ? clamp(((x - ax) * dx + (y - ay) * dy) / d2) : 0;
        return Math.hypot(x - ax - u * dx, y - ay - u * dy) < 0.5;
      });
  let run = 0;
  for (const other of others) {
    if (total <= 0 || !near(way[0], other)) continue;
    if (near(along(way, 1).point, other)) return total;
    let on = 0,
      off = total;
    for (let k = 0; k < 16; k++) {
      const middle = (on + off) / 2;
      if (near(along(way, middle / total).point, other)) on = middle;
      else off = middle;
    }
    run = Math.max(run, on);
  }
  return run;
}
export const FLOW_PACE = 180,
  FLOW_EVERY = 2.2,
  FLOW_SOONEST = 1,
  FLOW_EDGE = 0.25;
export const flowClock = (t, stagger = 0) => voiceTime(t) + stagger * FLOW_EVERY;
export function flowAlong(
  points,
  clock,
  r,
  {
    upto = 1,
    since = -Infinity,
    every = null,
    single = false,
    clear = [],
    color = P.line,
    alpha = 1,
  } = {},
) {
  if (clock === null || alpha < 0.01 || upto <= 0.9 || points.length < 2) return;
  let total = 0;
  for (let i = 1; i < points.length; i++)
    total += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  const travel = total / FLOW_PACE,
    period = single
      ? Math.max(every ?? FLOW_EVERY, travel)
      : (every ?? Math.min(FLOW_EVERY, Math.max(FLOW_SOONEST, travel))),
    edge = Math.min(FLOW_EDGE, travel / 2),
    grown = ease((upto - 0.9) / 0.1);
  for (let time = ((clock % period) + period) % period; time < travel; time += period) {
    if (clock - time < since) continue;
    const [x, y] = along(points, time / travel).point;
    const size =
      grown *
      ease(time / edge) *
      ease((travel - time) / edge) *
      clear.reduce(
        (k, [cx, cy, cr, presence = 1]) =>
          k *
          (1 -
            ease(presence / 0.3) *
              (1 - ease((Math.hypot(x - cx, y - cy) - cr) / (FLOW_PACE * edge)))),
        1,
      );
    if (r * size < 0.5) continue;
    dot(x, y, r * size, { color, alpha });
  }
}
export function linkPoints(x1, y1, x2, y2, { route = null, mid = null, r = 14 } = {}) {
  const kind = route ?? (Math.abs(x1 - x2) < 0.5 || Math.abs(y1 - y2) < 0.5 ? "straight" : "vhv");
  const m = mid ?? (kind === "vhv" ? (y1 + y2) / 2 : (x1 + x2) / 2);
  const corners = {
    straight: [
      [x1, y1],
      [x2, y2],
    ],
    vhv: [
      [x1, y1],
      [x1, m],
      [x2, m],
      [x2, y2],
    ],
    hvh: [
      [x1, y1],
      [m, y1],
      [m, y2],
      [x2, y2],
    ],
    vh: [
      [x1, y1],
      [x1, y2],
      [x2, y2],
    ],
    hv: [
      [x1, y1],
      [x2, y1],
      [x2, y2],
    ],
  }[kind];
  return rounded(corners, r);
}
export function link(
  x1,
  y1,
  x2,
  y2,
  {
    route = null,
    mid = null,
    r = 14,
    color = P.line,
    alpha = 1,
    upto = 1,
    draw = null,
    width = 2,
    dash = null,
    flow = null,
    flowSince = -Infinity,
    flowEvery = null,
    end = true,
  } = {},
) {
  if (alpha < 0.01 || upto <= 0 || Math.hypot(x2 - x1, y2 - y1) < 1) return;
  const points = linkPoints(x1, y1, x2, y2, { route, mid, r });
  if (draw) upto = drawnShare(draw, lengthOf(points), clamp(upto));
  if (upto <= 0) return;
  const drawn = along(points, upto).kept;
  if (drawn.length > 1)
    stroke(() => drawn.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))), {
      color,
      alpha,
      width,
      dash,
    });
  // The quiet end point lands as the relation arrives: it grows to its size over the last tenth of the drawing.
  const point = (width + 2.5) * ease((upto - 0.9) / 0.1);
  if (end && point > 0.3) dot(x2, y2, point, { color, alpha });
  if (flow !== null)
    flowAlong(points, flow, width + 2, { upto, since: flowSince, every: flowEvery, color, alpha });
}
