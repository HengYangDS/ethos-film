/* 02.4 Claims go beyond their evidence: three steps whose claims overrun what they proved, and the opening sentence's
 * "all tests pass", which shows only that the tests someone wrote have passed. */

import { CLAIM_DATUM, CLAIM_H, claimPanel, claimWidth } from "../claim.js";
import { en, L } from "../../edition.js";
import { centring } from "../p03/kernel.js";
import { ctx } from "filmkit/canvas.js";
import { flowClock, link } from "../../drawing/links.js";
import { box, labelSize, measure, stroke } from "filmkit/drawing/strokes.js";
import { drawnShare } from "../../drawing/strokes.js";
import { illustrative } from "../../framing/chapters.js";
import { named } from "filmkit/naming/lists.js";
import { building, listIn, listLevel } from "../../naming/lists.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameText, termRow } from "../../naming/names.js";
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
import { glideSteps } from "../../timing/pauses.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";
/* 02.4 The steps' geometry: three rows at one pitch, each an evidence block STEP_EW wide from STEP_X0 with its claim
 * outline reaching STEP_CW, the evidence named to the left and the claim to the right. The rows stand STEP_BUILD px
 * lower while the list builds, a block lights inside an outline STEP_FLASH clear of it, and the own-part name hangs
 * OWN_GAP under the last row. */
const STEP_X0 = 760,
  STEP_EW = 130,
  STEP_CW = 500,
  STEP_H = 30,
  STEP_Y = 430,
  STEP_PITCH = 140,
  STEP_BUILD = 105,
  STEP_FLASH = 7,
  OWN_GAP = 40;
/* 02.4 The test grid: square cells CELL wide at one pitch, inset CELL_PAD inside each cell, the grid centred on the
 * frame's axis at GRID_Y with the claim panel above it at GRID_PANEL_Y. */
const CELL = 46,
  CELL_PAD = 4,
  GRID_Y = 650,
  GRID_PANEL_Y = 380;
/* 02.4 Each step's evidence is a short solid block, and the claim made from it an outline that grows out of the block
 * on the claim's words and runs far past it: one machine and everything, a merge and a release, a deployment and actual
 * benefit. The evidence is named at the left, the claim at the outline's end, each by its noun where the voice gives
 * one: English names the first evidence as a run, with "passed on one machine" joining under it on its words, and
 * Chinese names the second claim 发布, a release, on its word. On the words that say each step proves only its own
 * part, each block lights and the outlines' overrun turns dashed. */
export function stageClaims(t, a, c) {
  if (a <= 0) return;
  // The rows keep their spoken order and stand lower while the list builds, rising a step as each arrives, so the
  // picture under the index stays balanced.
  const ys = [0, 1, 2].map(
      (i) => STEP_Y + i * STEP_PITCH + building(t, [c.eCut, c.merge, c.deploy], STEP_BUILD),
    ),
    evidence = [c.local, c.merge, c.deploy],
    // When each step is named: the first step's clause has begun by the cut, which keeps the index and brings the
    // step, so the step and its name ink in from the cut; the others arrive on their words.
    said = [c.eCut + STAGE_CUT + 0.15, ...evidence.slice(1)],
    claims = [c.everything, c.release, c.benefit2],
    own = ramp(t, c.ownPart - 0.15, 0.4);
  const evidenceNames = [word("a-run"), word("a-merge"), word("a-deployment")],
    evidenceQuals = en ? [[word("passed-on-one-machine")], [], []] : [[], [], []],
    claimNames = [word("everything-passes"), word("a-release"), word("actual-benefit")],
    claimAts = [c.everything, L(c.releaseName, c.release), c.benefit2],
    em = labelSize(LABEL);
  ys.forEach((y, i) => {
    // The claim's outline draws out of the block, its far end leading at the tip pace over its own way (drawnShare).
    const on = a * ramp(t, said[i] - 0.15, 0.4),
      grow = drawnShare({ t, at: claims[i] - 0.1 }, STEP_CW - STEP_EW),
      w = mix(STEP_EW, STEP_CW, grow);
    if (on < 0.01) return;
    box(STEP_X0, y - STEP_H / 2, STEP_EW, STEP_H, { fill: P.ink, alpha: on, radius: 6 });
    // The claim's outline: solid over the evidence, and past it solid until the steps are said to prove only their
    // own part, then dashed.
    box(STEP_X0, y - STEP_H / 2, w, STEP_H, {
      stroke: P.ink,
      alpha: on * (1 - own * grow),
      radius: 8,
      width: 2.5,
    });
    box(STEP_X0, y - STEP_H / 2, w, STEP_H, {
      stroke: P.ink,
      alpha: on * own * grow * 0.85,
      radius: 8,
      width: 2.5,
      dash: [8, 8],
    });
    // Each block lights once, in turn, as the steps are said to prove only their own part.
    const flash = clamp((t - c.ownPart - 0.05 - 0.3 * i) / 0.5);
    if (flash > 0 && flash < 1)
      box(
        STEP_X0 - STEP_FLASH,
        y - STEP_H / 2 - STEP_FLASH,
        STEP_EW + 2 * STEP_FLASH,
        STEP_H + 2 * STEP_FLASH,
        {
          stroke: P.ink,
          alpha: on * Math.sin(Math.PI * flash) * 0.6,
          radius: 10,
          width: 3,
        },
      );
    // Each evidence name stands on its row's line, its qualifier, where it has one, under it.
    termRow(
      t,
      [evidenceNames[i]],
      [said[i]],
      evidenceQuals[i],
      [c.local],
      STEP_X0 - NAME_GAP,
      y - em / 2,
      {
        align: "right",
        alpha: a * listLevel(t, said, i),
        set: "evidence",
      },
    );
    nameText(claimNames[i], STEP_X0 + STEP_CW + NAME_GAP, y, {
      align: "left",
      alpha: a * listIn(t, claimAts, i),
      set: "claims",
    });
  });
  // The part each step proves is its solid block, so its name stands under the blocks' column, not under the claim.
  nameText(word("its-own-part"), STEP_X0 + STEP_EW / 2, ys[2] + STEP_H / 2 + OWN_GAP, {
    valign: "top",
    alpha: a * named(t, c.ownName),
  });
}
/* 02.4 Even "all tests pass" shows only that the tests someone wrote have passed: the opening sentence, linked down to
 * the requirement's cells, which stand with it from the cut as one mark; on its words a block of them fills with the
 * checks of the tests written, and the words that ask whether they are enough name the whole grid. The sentence and its
 * grid stand centred on the frame from the cut; the tests' name hangs one gap left of the grid, on the axis of the
 * block it names, so as it is said the whole stage glides as one to centre what then stands, from that name to the
 * sentence's datum. */
export function stageTests(t, a, c) {
  if (a <= 0) return;
  illustrative(a);
  const cols = 8,
    rows = 4,
    writtenName = word("the-tests-someone-wrote"),
    enoughName = word("whether-those-tests-are-enough"),
    reachLeft = (cols * CELL) / 2 + NAME_GAP + measure(writtenName),
    reachRight = Math.max(
      (cols * CELL) / 2,
      claimWidth() / 2 + CLAIM_DATUM,
      measure(enoughName) / 2,
    ),
    dx = glideSteps(t, 0, [[c.written, centring(FRAME_AXIS - reachLeft, FRAME_AXIS + reachRight)]]),
    PY = GRID_PANEL_Y,
    GX = FRAME_AXIS + dx,
    GY = GRID_Y,
    left = GX - (cols * CELL) / 2,
    top = GY - (rows * CELL) / 2;
  claimPanel(t, GX, PY, { alpha: a });
  const tests = a * ramp(t, c.written - 0.15, 0.4),
    q = flowClock(t);
  // The cells: the tests written are the first three of the first two rows, the rest of the requirement around them.
  const cells = (pick) => () => {
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++)
        if (pick(i, j))
          ctx.roundRect(
            left + i * CELL + CELL_PAD,
            top + j * CELL + CELL_PAD,
            CELL - 2 * CELL_PAD,
            CELL - 2 * CELL_PAD,
            6,
          );
  };
  const written = (i, j) => i < 3 && j < 2;
  stroke(cells(written), { color: P.ink, alpha: tests, width: 2.5 });
  stroke(
    () => {
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 2; j++) {
          const x = left + i * CELL + CELL / 2,
            y = top + j * CELL + CELL / 2;
          ctx.moveTo(x - 9, y);
          ctx.lineTo(x - 3, y + 7);
          ctx.lineTo(x + 10, y - 8);
        }
    },
    { color: P.ink, alpha: tests, width: 3 },
  );
  stroke(
    cells((i, j) => !written(i, j)),
    { color: P.line, alpha: a, width: 2 },
  );
  stroke(cells(written), { color: P.line, alpha: a * (1 - tests), width: 2 });
  link(GX, PY + CLAIM_H / 2, left + 1.5 * CELL, top + CELL_PAD, {
    route: "vhv",
    mid: (PY + CLAIM_H / 2 + top) / 2,
    alpha: a,
    flow: q,
  });
  nameText(writtenName, left - NAME_GAP, top + CELL, {
    align: "right",
    alpha: a * named(t, c.written),
  });
  nameText(enoughName, GX, top + rows * CELL + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, c.enough),
  });
}
