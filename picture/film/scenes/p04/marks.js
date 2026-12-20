import { ctx } from "filmkit/canvas.js";
import { along, rounded } from "filmkit/drawing/links.js";
import { FLOW_EVERY, flowAlong } from "../../drawing/links.js";
import { box, lengthOf, stroke, text } from "filmkit/drawing/strokes.js";
import { drawnShare, ring } from "../../drawing/strokes.js";
import { check, stopSign } from "../../drawing/symbols.js";
import { P } from "../../palette.js";
import { clamp, ease } from "filmkit/timing/easing.js";
export function card(x, y, w, h, { alpha = 1, color = P.line, dash = null, width = 2.5 } = {}) {
  box(x, y, w, h, { stroke: color, alpha, radius: 12, width, dash });
}
const CELLS = [0.2, 0.34, 0.22];
export function recordRows(
  x,
  y,
  w,
  rows,
  { step = 36, alpha = 1, color = P.muted, width = 3 } = {},
) {
  if (!rows.length) return;
  stroke(
    () => {
      for (const r of rows) {
        let cx = x;
        for (const share of CELLS) {
          ctx.moveTo(cx, y + r * step);
          ctx.lineTo(cx + w * share, y + r * step);
          cx += w * share + w * 0.08;
        }
      }
    },
    { color, alpha, width },
  );
}
export const valueCell = (x, w) => [x + w * 0.7, x + w * 0.92];
export function agents(points, { alpha = 1, size = 1, color = P.ink } = {}) {
  if (alpha < 0.01 || !points.length) return;
  const r = 22 * size;
  stroke(
    () =>
      points.forEach(([x, y]) => {
        ctx.moveTo(x, y - r);
        ctx.lineTo(x + r, y);
        ctx.lineTo(x, y + r);
        ctx.lineTo(x - r, y);
        ctx.closePath();
      }),
    { color, alpha, width: 2.5 },
  );
  // The cores are small discs drawn as one stroke, so their paint stays where they are rather than spanning the gap.
  stroke(
    () =>
      points.forEach(([x, y]) => {
        ctx.moveTo(x + 2.25 * size, y);
        ctx.arc(x, y, 2.25 * size, 0, Math.PI * 2);
      }),
    { color, alpha, width: 4.5 * size },
  );
}
export function linkSet(
  routes,
  { alpha = 1, upto = 1, draw = null, color = P.line, width = 2, flow = null, end = true } = {},
) {
  if (alpha < 0.01 || upto <= 0) return;
  const paths = routes.map(([x1, y1, x2, y2, kind, mid]) => {
    const m = mid ?? (kind === "vhv" ? (y1 + y2) / 2 : (x1 + x2) / 2);
    const corners = {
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
    return rounded(corners, 14);
  });
  if (draw) upto = drawnShare(draw, Math.max(...paths.map(lengthOf)), clamp(upto));
  if (upto <= 0) return;
  stroke(
    () =>
      paths.forEach((points) =>
        along(points, upto).kept.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))),
      ),
    { color, alpha, width },
  );
  // The end points land as the routes arrive: they grow to their size and ink over the last tenth of the drawing, each
  // a mark of its own, as each grows at its own route's end (one stroke through all of them would be one mark as wide
  // as the set, seen to appear at once where the last tenth passes within a frame).
  const ends = end ? ease((upto - 0.9) / 0.1) : 0;
  if (ends > 0.07)
    paths.forEach((points) => {
      const [x, y] = points.at(-1);
      stroke(
        () => {
          ctx.moveTo(x + 2.25 * ends, y);
          ctx.arc(x, y, 2.25 * ends, 0, Math.PI * 2);
        },
        { color, alpha: alpha * ends, width: 4.5 * ends },
      );
    });
  if (flow !== null)
    paths.forEach((points, k) =>
      flowAlong(points, flow + (k / paths.length) * FLOW_EVERY, width + 2, { upto, color, alpha }),
    );
}
export function verdictMark(kind, x, y, r = 22, { alpha = 1, color = P.ink } = {}) {
  if (alpha < 0.01) return;
  if (kind === "pass") check(x, y + r * 0.08, r * 1.4, { color, alpha, width: 4 });
  else if (kind === "block") stopSign(x, y, r, { color, alpha });
  else {
    ring(x, y, r, { color, alpha, width: 3 });
    text("?", x, y + 1, r * 1.25, { role: "mark", align: "center", color, alpha });
  }
}
