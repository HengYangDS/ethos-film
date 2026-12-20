import { ctx } from "filmkit/canvas.js";
import { FLOW_EVERY, FLOW_PACE, flowAlong, flowClock } from "../../drawing/links.js";
import { dot, line, stroke, text } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { documentIcon } from "../../drawing/symbols.js";
import { P } from "../../palette.js";
import { clamp, mix } from "filmkit/timing/easing.js";
export const RAIL_Y = 500;
export function journeyRail(x0, x1, { alpha = 1, upto = 1, dash = null } = {}) {
  if (alpha < 0.01 || upto <= 0) return;
  line(x0, RAIL_Y, mix(x0, x1, clamp(upto)), RAIL_Y, { color: P.line, alpha, width: 4, dash });
}
export function railFlow(t, x0, x1, { alpha = 1, longest = x1 - x0 } = {}) {
  flowAlong(
    [
      [x0, RAIL_Y],
      [x1, RAIL_Y],
    ],
    flowClock(t),
    6,
    { every: Math.max(FLOW_EVERY, Math.abs(longest) / FLOW_PACE), color: P.line, alpha },
  );
}
export function work(x, y = RAIL_Y, alpha = 1) {
  if (alpha < 0.01) return;
  dot(x, y, 10, { color: P.ink, alpha });
  ring(x, y, 19, { color: P.ink, alpha: alpha * 0.6, width: 2 });
}
export function ordinal(n, x, y, alpha = 1) {
  if (alpha < 0.01) return;
  text(String(n), x, y + 1, 26, { role: "mark", align: "center", color: P.muted, alpha });
}
export function platforms(x, ys, { alpha = 1, w = 150, h = 80 } = {}) {
  if (alpha < 0.01) return;
  stroke(
    () =>
      ys.forEach((y) => {
        ctx.roundRect(x - w / 2, y - h / 2, w, h, 14);
        ctx.moveTo(x - w / 2, y - h / 2 + 26);
        ctx.lineTo(x + w / 2, y - h / 2 + 26);
      }),
    { color: P.ink, alpha, width: 2.5 },
  );
}
export function docMark(x, y, w, h, { alpha = 1, rows = 4 } = {}) {
  if (alpha < 0.01) return;
  documentIcon(x, y, w, h, { alpha, rows: 0 });
  if (rows > 0)
    stroke(
      () => {
        for (let i = 0; i < rows; i++) {
          const ry = y + h * (0.3 + (i * 0.55) / Math.max(1, rows));
          ctx.moveTo(x + w * 0.14, ry);
          ctx.lineTo(x + w * (i % 2 ? 0.62 : 0.82), ry);
        }
      },
      { color: P.muted, alpha: alpha * 0.8, width: 2 },
    );
}
