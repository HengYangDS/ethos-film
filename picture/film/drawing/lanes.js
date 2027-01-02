/* Work Lanes: a lane's track, a group of lanes drawn as one mark, and the check before writing that stands on a lane. */

import { ctx } from "filmkit/canvas.js";
import { FLOW_EVERY, flowAlong, link } from "./links.js";
import { box, fill, line, stroke } from "filmkit/drawing/strokes.js";
import { folderIcon } from "./workspace.js";
import { P } from "../palette.js";
import { clamp } from "filmkit/timing/easing.js";
/* The lane mark's sizes: a folder 62 by 52, with the flow of work setting off 8 px past its right edge. The write
 * gate's two posts stand 30 px either side of its x, and its 22 px bar lifts over all but the top 40 px of its height. */
const FOLDER_W = 62,
  FOLDER_H = 52,
  FLOW_FROM = FOLDER_W + 8,
  GATE_HALF = 30,
  GATE_BAR = 22,
  GATE_LIFT = 40;
/* A work lane: its folder, the worktree, at the start of a track, and points of work moving along it: `flow` is the
 * flow's clock (flowClock). */
export function laneTrack(
  x0,
  x1,
  y,
  { alpha = 1, color = P.line, flow = null, tone = P.evidence, upto = 1 } = {},
) {
  if (alpha < 0.01) return;
  folderIcon(x0, y - FOLDER_H / 2, FOLDER_W, FOLDER_H, { alpha, color: P.ink });
  link(x0 + FOLDER_W, y, x1, y, { alpha, color, upto, width: 2.5, end: false });
  if (flow !== null)
    flowAlong(
      [
        [x0 + FLOW_FROM, y],
        [x1, y],
      ],
      flow,
      9,
      { color: tone, alpha },
    );
}
/* Several lanes of one group: their folders and tracks are drawn as one stroke each, so one name names them together,
 * and points of work move along each, the lanes' flows setting off in turn from the flow clock `q`. Two groups side by
 * side differ in `size`, so each reads as its own group. */
export function laneGroup(x0, x1, ys, { alpha = 1, q = 0, tones = [], size = 1 } = {}) {
  if (alpha < 0.01) return;
  const W = FOLDER_W * size,
    H = FOLDER_H * size,
    tab = Math.min(46, W * 0.4);
  const folders = () =>
    ys.forEach((y) => {
      const top = y - H / 2;
      ctx.moveTo(x0, top + 8);
      ctx.lineTo(x0, top + H);
      ctx.lineTo(x0 + W, top + H);
      ctx.lineTo(x0 + W, top + 14);
      ctx.lineTo(x0 + tab + 10, top + 14);
      ctx.lineTo(x0 + tab, top);
      ctx.lineTo(x0 + 8, top);
      ctx.closePath();
    });
  fill(folders, { color: P.row, alpha });
  stroke(folders, { color: P.ink, alpha, width: 2.5 });
  stroke(
    () =>
      ys.forEach((y) => {
        ctx.moveTo(x0 + W, y);
        ctx.lineTo(x1, y);
      }),
    { color: P.line, alpha, width: 2.5 },
  );
  ys.forEach((y, i) =>
    flowAlong(
      [
        [x0 + FLOW_FROM, y],
        [x1, y],
      ],
      q + i * 0.31 * FLOW_EVERY,
      9,
      { color: tones[i] ?? P.evidence, alpha },
    ),
  );
}
/* The gate before a write: two posts with a bar that lifts when the check passes. `open` is the share the bar has
 * lifted; callers drive it by the structural glide over the bar's way, h - 40 px (glideShare). */
export function writeGate(
  x,
  y,
  h,
  { alpha = 1, open = 0, color = P.authority, single = false } = {},
) {
  if (alpha < 0.01) return;
  const top = y - h / 2,
    bottom = y + h / 2,
    lift = clamp(open) * (h - GATE_LIFT);
  // `single` draws both posts as one stroke, so the gate reads as one mark and one name.
  if (single)
    stroke(
      () => {
        ctx.moveTo(x - GATE_HALF, top);
        ctx.lineTo(x - GATE_HALF, bottom);
        ctx.moveTo(x + GATE_HALF, top);
        ctx.lineTo(x + GATE_HALF, bottom);
      },
      { color, alpha, width: 3 },
    );
  else {
    line(x - GATE_HALF, top, x - GATE_HALF, bottom, { color, alpha, width: 3 });
    line(x + GATE_HALF, top, x + GATE_HALF, bottom, { color, alpha, width: 3 });
  }
  box(x - GATE_HALF, bottom - GATE_BAR - lift, 2 * GATE_HALF, GATE_BAR, {
    fill: color,
    alpha,
    radius: 4,
  });
}
