/* The model: concepts and structures drawn as one grid of cells. */

import { ctx } from "filmkit/canvas.js";
import { box, stroke } from "filmkit/drawing/strokes.js";
import { P } from "../palette.js";
/* A cell stands this far inside its slot, so neighbours keep twice the inset between them. */
const CELL_INSET = 4;
/* A model drawn as a small grid of concepts, as one mark. `cell` lights one cell, and `grow` widens it. */
export function modelGrid(
  x,
  y,
  w,
  h,
  { alpha = 1, color = P.ink, cell = null, lit = 0, grow = 0 } = {},
) {
  if (alpha < 0.01) return;
  const cols = 4,
    rows = 3,
    cw = w / cols,
    ch = h / rows;
  stroke(
    () => {
      for (let i = 0; i < cols; i++)
        for (let j = 0; j < rows; j++)
          ctx.roundRect(
            x + i * cw + CELL_INSET,
            y + j * ch + CELL_INSET,
            cw - 2 * CELL_INSET,
            ch - 2 * CELL_INSET,
            6,
          );
    },
    { color, alpha, width: 2.5 },
  );
  if (cell) {
    const [i, j] = cell,
      gx = cw * grow * 0.9,
      gy = ch * grow * 0.5;
    box(
      x + i * cw + CELL_INSET,
      y + j * ch + CELL_INSET - gy,
      cw - 2 * CELL_INSET + gx,
      ch - 2 * CELL_INSET + gy * 2,
      {
        fill: P.row,
        stroke: P.authority,
        alpha: alpha * lit,
        radius: 6,
        width: 3.5,
      },
    );
  }
}
