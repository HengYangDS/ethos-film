/* 08.8-08.9 the feedback reaches the model: a failed implementation is told apart from a wrong model; the concept
 * "the same record" lacks a dimension, and a new Change revises the model at the smallest boundary, recompiling what
 * depends on it, with no exception, side path or second definition; dependent work waits while unrelated work
 * goes on; and the goal stays as it was, changed only by an authorized realignment of intent, never loosened. */

import { ctx } from "filmkit/canvas.js";
import { FLOW_EVERY, FLOW_PACE, flowAlong, flowClock, link } from "../../drawing/links.js";
import { box, dot, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { lock, person, seal } from "../../drawing/symbols.js";
import { writeGate } from "../../drawing/lanes.js";
import { modelGrid } from "../../drawing/models.js";
import { folderIcon, terminalIcon } from "../../drawing/workspace.js";
import { L } from "../../edition.js";
import { nameWidth, resultCard } from "../p07/example.js";
import { recordRows, valueCell } from "../p04/marks.js";
import { docMark, ordinal } from "./rail.js";
import { named } from "filmkit/naming/lists.js";
import { beats } from "../../naming/lists.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameText, rejectedName } from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { FRAME_AXIS, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { cues } from "../../timing/cues.js";
import { mix, ramp, soon } from "filmkit/timing/easing.js";
import { drawShare, drawTime, glideShare, glideTime, glideYield } from "../../timing/pauses.js";
/* The fault told apart: two boxes at one distance either side of the frame's axis, the code's and the model's. */
const FAULT_W = 280,
  FAULT_H = 160,
  FAULT_Y = 390,
  FAULT_GAP = 170,
  FAULT_CX = FRAME_AXIS - FAULT_GAP - FAULT_W / 2,
  FAULT_MX = FRAME_AXIS + FAULT_GAP + FAULT_W / 2,
  FAULT_ABOVE = 20;
/* The checks' frames, 52 wide and 44 tall. */
const CHECK_W = 52,
  CHECK_H = 44;
/* 08.9, first: the failed implementation and the model stand apart, a line between them as they are told apart, solid
 * since the film keeps dashes for what is unknown, missing or refused; this time the fault is in the model, which
 * takes the full ink while the code steps back. The two stand at one distance either side of the line on the frame's
 * axis; until the model is named the code stands alone on that axis, and it steps left into its place as the model
 * arrives on its words. The model leads its words by a third of a second, within a label's lead of them: English says
 * them just past two seconds into the thought, the reviewers' first instant, and the Chinese 模型 comes about 1.7 s
 * after 代码出错, so without the lead the code would stand alone over a sparse frame for longer than the picture
 * check allows. */
export function faultApart(s, t, a) {
  if (a <= 0) return;
  const [codeAt, modelAt, apartAt, faultAt] = cues(s, [
    ["代码出错", "A failed implementation"],
    ["模型", "the model"],
    ["要先分清", "told apart first"],
    ["问题出在模型上", "the fault is in the model"],
  ]);
  const shown = modelAt - 0.35,
    alone = (FRAME_AXIS - FAULT_CX) * (1 - glideShare(t, shown - 0.4, FRAME_AXIS - FAULT_CX, 0.8)),
    m = a * named(t, shown),
    d = a * named(t, apartAt),
    f = ramp(t, faultAt - 0.15, 0.6);
  terminalIcon(FAULT_CX + alone - FAULT_W / 2, FAULT_Y, FAULT_W, FAULT_H, {
    alpha: a * mix(1, 0.55, f),
  });
  nameText(word("a-failed-implementation"), FAULT_CX + alone, FAULT_Y + FAULT_H + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, codeAt),
  });
  modelGrid(FAULT_MX - FAULT_W / 2, FAULT_Y, FAULT_W, FAULT_H, {
    alpha: m,
    cell: [3, 1],
    lit: f,
  });
  nameText(word("the-model"), FAULT_MX, FAULT_Y + FAULT_H + NAME_GAP, {
    valign: "top",
    alpha: m,
  });
  line(FRAME_AXIS, FAULT_Y, FRAME_AXIS, FAULT_Y + FAULT_H, { color: P.line, alpha: d });
  nameText(word("told-apart-first"), FRAME_AXIS, FAULT_Y - FAULT_ABOVE, {
    valign: "bottom",
    alpha: d,
  });
  nameText(word("the-fault"), FAULT_MX, FAULT_Y - FAULT_ABOVE, {
    valign: "bottom",
    width: FAULT_W,
    alpha: a * named(t, faultAt),
  });
}
/* Three checks drawn as one mark, their frames one stroke and their ticks another, so one name names them; `at`
 * compiles them again, a ring passing over each in turn. */
function checkGroup(t, x, ys, { alpha = 1, at = Infinity } = {}) {
  if (alpha < 0.01) return;
  stroke(
    () => ys.forEach((y) => ctx.roundRect(x - CHECK_W / 2, y - CHECK_H / 2, CHECK_W, CHECK_H, 8)),
    {
      color: P.ink,
      alpha,
      width: 2.5,
    },
  );
  stroke(
    () =>
      ys.forEach((y) => {
        ctx.moveTo(x - 13, y + 1);
        ctx.lineTo(x - 3, y + 11);
        ctx.lineTo(x + 14, y - 10);
      }),
    { color: P.ink, alpha, width: 3.5 },
  );
  ys.forEach((y, i) => beats(t, x, y, 34, [at + 0.45 * i], { alpha }));
}
/* 08.8, second: the model with its concept of the same record, a cell that lacks a dimension and grows one on its
 * words, filling as it grows with what the new dimension separates: two revisions of one record, the same code and
 * date with two values, numbered in the cell's new part; a new Change revises the model at the smallest boundary drawn
 * around that cell, and the checks that depend
 * on the model are compiled again, re-lighting one after another. The Change and the checks are drawn as tall as the
 * model, so the names over the row end on one line and the names under it hang from one line, one gap under each of
 * their marks whichever has arrived, and neighbouring names keep a word's space between them. The model stands from the
 * cut where both its states before the Change stand near the centre, and the stage steps left twice, as the Change and
 * then the checks arrive, so each later state stands centred on the frame by its outer names. */
/* The revision stage in its own coordinates, the model's left edge at 0: the model, its Change and the checks, the
 * checks 44 tall, the stage's steps and edition shifts, and the labels' wrap widths and gaps. */
const REV_Y = 390,
  REV_W = 400,
  REV_H = 225,
  REV_DOC = [150, REV_H],
  REV_DOC_X = L(734, 758),
  REV_CHK = L(1023, 1047),
  REV_SHIFT = L(0, 12),
  SEAT = 40,
  LABEL_W = 280,
  BOUND_W = 365,
  DIM_DX = 22,
  DEP_DX = 46,
  CHECK_INSET = 6,
  ROW_INSET = 14,
  ROW_STEP = 48,
  ORDINAL_DX = 34,
  DOC_LINK_GAP = 12,
  BOUND_LINK_GAP = 10;
export function modelRevision(s, t, a) {
  if (a <= 0) return;
  const [recordAt, dimAt, changeAt, boundAt, revisesAt, checksAt, compileAt] = cues(s, [
    ["同一条记录", "the same record"],
    ["少了一个维度", "missing a dimension"],
    ["新的正式变更", "a new official Change"],
    ["受影响的最小范围", "the smallest boundary"],
    ["修订模型", "revises the model"],
    ["依赖它的计划和视图", "every plan and view that depends on it"],
    ["重新编译", "compiled again"],
  ]);
  // The row in the stage's own coordinates, the model's left edge at 0.
  // In English the Change and the checks stand 24 px further right, so the boundary's name, two lines of up to
  // 334 px, keeps a word's space from the Change's on the line they share.
  // The concept's cell, the last of the middle row, and its axis once it has grown a dimension.
  const CELL0 = 3.5 * (REV_W / 4),
    CELL = CELL0 + 0.45 * (REV_W / 4),
    MID = REV_Y + REV_H / 2,
    RECORD = word("the-same-record"),
    DIM = word("missing-a-dimension"),
    BOUND = word("the-smallest-boundary-the-problem-touches"),
    CHANGE = word("a-new-official-change"),
    // The boundary's English name takes two lines, "The smallest boundary / the problem touches": on one line, 576 px,
    // it would run into the Change's name on the line they share.
    // The link is named by the contract's rendering of what it does; the checks by what they are.
    REVISES = word("revising-the-model"),
    DEP = word("plans-and-views"),
    COMPILE = word("compiled-again");
  const left = -DIM_DX - nameWidth(DIM, LABEL_W),
    right1 = Math.max(REV_W + 0.9 * (REV_W / 4) + CHECK_INSET, CELL + nameWidth(RECORD) / 2),
    right2 = Math.max(
      right1,
      CELL + nameWidth(BOUND, BOUND_W) / 2,
      REV_DOC_X + REV_DOC[0] / 2,
      REV_DOC_X + nameWidth(CHANGE) / 2,
      REV_DOC_X + nameWidth(REVISES) / 2,
    ),
    right3 = Math.max(
      right2,
      REV_CHK + DEP_DX + nameWidth(DEP, LABEL_W),
      REV_CHK + nameWidth(COMPILE) / 2,
    ),
    at = (right) => FRAME_AXIS - (left + right) / 2,
    // The model is seated from the cut, before its missing dimension is named: midway between where the model with
    // its concept's name and the model with the dimension's name and its grown cell are centred, and at most SEAT px
    // off the second, so neither state of the forming model stands far off centre (zh-R16-08).
    grownAt = at(right1),
    formingAt = FRAME_AXIS - Math.max(REV_W, CELL0 + nameWidth(RECORD) / 2) / 2,
    seat = grownAt + Math.max(-SEAT, Math.min(SEAT, (formingAt - grownAt) / 2)),
    // Each step left by the film's structural glide over its own way, setting off 0.65 s before the words of the part
    // it makes room for, so it has gone most of its way when that part's name appears. The English Change stands
    // 24 px further right, which would lengthen the first step by 12 px; there the stage stands 12 px right of centred
    // from the Change on, so the names make no longer a glide than they did with the Change at 734 px.
    shift = REV_SHIFT,
    steps = [
      [changeAt - 0.65, seat - at(right2) - shift],
      [checksAt - 0.65, at(right2) - at(right3)],
    ],
    GX = steps.reduce((x, [from, way]) => x - way * glideShare(t, from, way, 0.8), seat);
  ctx.save();
  ctx.translate(GX, 0);
  const grow = soon(t, dimAt + 0.05, 0.8),
    c = a * named(t, changeAt),
    bd = a * named(t, boundAt),
    k = a * named(t, checksAt),
    // The points on the Change's link run left, the way the stage steps: they give their pace up to the steps', so
    // none is seen faster than a glide as the stage makes room for the checks (620 px/s).
    flow = flowClock(t) - steps.reduce((v, [from, way]) => v + glideYield(t, from, way, 0.8), 0),
    above = REV_Y - NAME_GAP,
    // The checks' frames, 44 px tall, span the model's height from its top to its bottom.
    ys = [REV_Y + CHECK_H / 2, MID, REV_Y + REV_H - CHECK_H / 2],
    below = rowNameTop([REV_Y + REV_H, ys.at(-1) + CHECK_H / 2]);
  modelGrid(0, REV_Y, REV_W, REV_H, { alpha: a, cell: [3, 1], lit: 1, grow });
  // The concept's name stands over its cell on the cell's axis, moving with it as it grows, so it ends on the axis of
  // the smallest boundary drawn round it.
  nameText(RECORD, mix(CELL0, CELL, grow), above, {
    valign: "bottom",
    alpha: a * named(t, recordAt),
  });
  nameText(DIM, -DIM_DX, MID, {
    align: "right",
    width: LABEL_W,
    alpha: a * named(t, dimAt),
  });
  // What the new dimension separates, on its words: two revisions of one record, its rows in the cell's first part and
  // their numbers in the part it grows, each once the cell has grown room for it.
  const RX = CELL0 - 0.5 * (REV_W / 4) + ROW_INSET,
    RW = 110,
    revisions = a * ramp(t, dimAt + 0.3, 0.4),
    numbered = a * ramp(t, dimAt + 0.5, 0.4);
  recordRows(RX, MID - ROW_STEP / 2, RW, [0, 1], { step: ROW_STEP, alpha: revisions });
  const [v0, v1] = valueCell(RX, RW);
  line(v0, MID + ROW_STEP / 2, v1, MID + ROW_STEP / 2, {
    color: P.ink,
    alpha: revisions,
    width: 4,
  });
  [1, 2].forEach((n, i) =>
    ordinal(n, CELL0 + 0.5 * (REV_W / 4) + ORDINAL_DX, MID - ROW_STEP / 2 + ROW_STEP * i, numbered),
  );
  // The smallest boundary the problem touches: a thin solid outline around the grown cell, since it is a valid scope
  // and the film keeps dashes for what is unknown, missing or refused.
  const cx0 = 3 * (REV_W / 4) - CHECK_INSET,
    cx1 = REV_W + 0.9 * (REV_W / 4) * grow + CHECK_INSET,
    cy0 = REV_Y + REV_H / 3 - (REV_H / 3) * 0.5 * grow - CHECK_INSET,
    cy1 = REV_Y + (2 * REV_H) / 3 + (REV_H / 3) * 0.5 * grow + CHECK_INSET;
  box(cx0, cy0, cx1 - cx0, cy1 - cy0, { stroke: P.line, alpha: bd, radius: 10, width: 2 });
  nameText(BOUND, CELL, below, {
    valign: "top",
    width: BOUND_W,
    alpha: bd,
  });
  // The new Change, linked to the cell it revises.
  docMark(REV_DOC_X - REV_DOC[0] / 2, REV_Y, REV_DOC[0], REV_DOC[1], { alpha: c, rows: 4 });
  link(REV_DOC_X - REV_DOC[0] / 2 - DOC_LINK_GAP, MID, cx1 + BOUND_LINK_GAP, MID, {
    alpha: a * named(t, revisesAt),
    draw: { t, at: revisesAt + 0.05 },
    flow,
  });
  nameText(CHANGE, REV_DOC_X, below, {
    valign: "top",
    alpha: c,
  });
  nameText(REVISES, REV_DOC_X, above, {
    valign: "bottom",
    alpha: a * named(t, revisesAt),
  });
  // The checks that depend on the model, compiled again one after another.
  ys.forEach((y, i) =>
    link(REV_DOC_X + REV_DOC[0] / 2 + DOC_LINK_GAP, MID, REV_CHK - CHECK_W / 2 - DOC_LINK_GAP, y, {
      route: "hvh",
      mid: (REV_DOC_X + REV_DOC[0] / 2 + REV_CHK) / 2,
      alpha: k,
      draw: { t, at: checksAt + 0.05 + 0.15 * i },
      flow: flowClock(t, i / 3),
      flowEvery: FLOW_EVERY,
    }),
  );
  checkGroup(t, REV_CHK, ys, { alpha: k, at: compileAt });
  nameText(DEP, REV_CHK + DEP_DX, MID, {
    align: "left",
    width: LABEL_W,
    alpha: k,
  });
  nameText(COMPILE, REV_CHK, below, {
    valign: "top",
    alpha: a * named(t, compileAt),
  });
  ctx.restore();
}
/* 08.8, third: the one model, and beside it the ways around it, each refused on its words. The refusals are one
 * left-aligned list, each name carrying its cross one fixed gap after it, as every refused name of the film does. The
 * picture stands centred on the model and the first two refusals, which hold most of the thought, and glides as one to
 * centre on all three as the third, the widest, is said. */
/* The ways around the model: its box at MX, the refusals' names at NX, one column of rows and the links' reach from
 * the model's edge. */
const NX = 1130,
  MX = 540,
  MY = 375,
  MW = 420,
  MH = 250,
  BOX_INSET = 40,
  CROSS_GAP = 16,
  CROSS_W = 26,
  LINK_FROM = 8,
  GROWN_FROM = 14;
export function noWayAround(s, t, a) {
  if (a <= 0) return;
  const ats = cues(s, [
    ["不加例外", "No exception"],
    ["旁路", "side path"],
    ["第二套定义", "second definition"],
  ]);
  const refused = [word("exception"), word("side-path"), word("second-definition")];
  // Each refusal is linked straight across from the model's edge to its name.
  const reach = (n) =>
      NX + Math.max(...refused.slice(0, n).map((v) => measure(v))) + CROSS_GAP + CROSS_W,
    S2 = FRAME_AXIS - (MX + reach(2)) / 2,
    S3 = FRAME_AXIS - (MX + reach(3)) / 2,
    S = mix(S2, S3, glideShare(t, ats[2] + 0.05, Math.abs(S3 - S2), 0.7)),
    rows = [MY + BOX_INSET, MY + MH / 2, MY + MH - BOX_INSET],
    edge = [MX + MW + LINK_FROM, MX + MW + 0.9 * (MW / 4) + GROWN_FROM, MX + MW + LINK_FROM];
  ctx.save();
  ctx.translate(S, 0);
  modelGrid(MX, MY, MW, MH, { alpha: a, cell: [3, 1], lit: 1, grow: 1 });
  // The third, said as the column glides, is struck once its way is whole and the column has settled, so its name
  // stands at full ink while its way draws on.
  const settled =
    ats[2] +
    0.05 +
    Math.max(glideTime(Math.abs(S3 - S2), 0.7), drawTime(NX - CROSS_GAP - edge[2], 0.5));
  refused.forEach((v, i) =>
    rejectedName(v, NX, rows[i], {
      align: "left",
      alpha: a * named(t, ats[i]),
      mark: ramp(t, i === 2 ? Math.max(ats[2] + 0.3, settled) : ats[i] + 0.3, 0.4),
      set: "08.8:refused",
    }),
  );
  // Each dashed way draws on as every stroke's tip does, at most 820 px/s, once its name is read there: a way that
  // inks in with the words would stand before its name is legible, a mark waiting in its place.
  rows.forEach((y, i) =>
    link(edge[i], y, NX - CROSS_GAP, y, {
      alpha: a * named(t, ats[i]) * 0.9,
      upto: drawShare(t, ats[i] + 0.5, NX - CROSS_GAP - edge[i], 0.5),
      dash: [6, 6],
      end: false,
    }),
  );
  ctx.restore();
}
/* A lane of work: its folder, its track, and the points of work on it: a point held at `held`, or points flowing on
 * the flow clock `flow` (flowClock), from the flow clock `since`. */
/* The lane's folder and its track: the folder's extent, the track leaving it, the points' start and the gate. */
const FOLDER_W = 62,
  FOLDER_H = 52,
  TRACK_FROM = FOLDER_W + 8,
  POINTS_FROM = TRACK_FROM + 10,
  LANE_GATE_W = 92;
function workLane(
  x0,
  x1,
  y,
  { alpha = 1, flow = null, since = -Infinity, held = null, gate = null } = {},
) {
  if (alpha < 0.01) return;
  folderIcon(x0, y - FOLDER_H / 2, FOLDER_W, FOLDER_H, { alpha });
  link(x0 + TRACK_FROM, y, x1, y, { alpha, end: false });
  if (gate !== null) writeGate(gate, y, LANE_GATE_W, { alpha, open: 0, single: true });
  if (held !== null) dot(held, y, 10, { color: P.ink, alpha });
  // Three points of work stand on the track at a time, evenly spaced, each at the film's flow pace.
  if (flow !== null)
    flowAlong(
      [
        [x0 + POINTS_FROM, y],
        [x1, y],
      ],
      flow,
      10,
      { every: (x1 - x0 - POINTS_FROM) / FLOW_PACE / 3, since, color: P.ink, alpha },
    );
}
/* 08.8, last: meanwhile two lanes: the changes that depend on the concept wait at a closed gate under the model being
 * revised, linked to it, and the work unrelated to it keeps flowing below. Each lane's outcome is named on the lane's
 * own axis, one gap after its track. Until the second lane comes, the first stands alone, centred on the frame from its
 * folder to its outcome; the whole picture glides as the second arrives, so the finished picture, from the lanes'
 * folders to the name of the work going on, is centred on the frame. */
/* The two lanes: the waiting one over the flowing one, each with its gate or track end, its outcome's gap and its
 * name, the model over the gate, the held point's travel and the English waiting lane's lean. */
const LANE_START = 520,
  LANE_Y = [520, 670],
  GATE_X = 1200,
  LANE_END = [1260, 1420],
  OUT_GAP = 20,
  LANE_NAME_X = 600,
  LANE_NAME_DY = 40,
  DEPEND_W = 460,
  GATE_REACH = 70,
  LEAN = L(0, 48),
  HELD = [700, 1140],
  MODEL_W = 200,
  MODEL_H = 112,
  MODEL_Y = 300,
  MODEL_DX = 30,
  MODEL_LINK_GAP = 6,
  LANE_LINK_END = 50;
export function meanwhile(s, t, a) {
  if (a <= 0) return;
  const [dependAt, waitAt, otherAt, onAt] = cues(s, [
    ["依赖这个概念的改动", "changes that depend on that idea"],
    ["先停下", "wait"],
    ["和它无关的工作", "work unrelated to it"],
    ["照常进行", "goes on as usual"],
  ]);
  // The lanes are named by what they carry, the outcomes by what happens to them.
  const DEPEND = word("changes-that-depend-on-that-idea"),
    WAIT = word("wait"),
    OTHER = word("unrelated-work"),
    ON = word("goes-on-as-usual"),
    // The waiting lane's name stands on one line over its track, from the track's start to short of the model's
    // frame (1070): the English, "Changes that depend on that idea", needs 439 px and breaks at no place the wrapping
    // rule accepts.
    first = Math.max(
      GATE_X + GATE_REACH,
      LANE_END[0] + OUT_GAP + measure(WAIT),
      LANE_NAME_X + nameWidth(DEPEND, DEPEND_W),
    ),
    right = Math.max(first, LANE_END[1] + OUT_GAP + measure(ON), LANE_NAME_X + measure(OTHER)),
    // The English waiting lane alone, its model and gate at its right, leans right (its mass stood 101 to 124 px right
    // of x 960 on 14 December 2026), so it stands LEAN px left of centred and glides that much less as the other lane
    // comes.
    S = mix(
      FRAME_AXIS - (LANE_START + first) / 2 - LEAN,
      FRAME_AXIS - (LANE_START + right) / 2,
      glideShare(t, otherAt + 0.05, (right - first) / 2 - LEAN, 0.7),
    ),
    d = a * named(t, dependAt),
    o = a * named(t, otherAt);
  ctx.save();
  ctx.translate(S, 0);
  // The two tracks differ in length, so they are read as two lanes rather than two items of one list.
  workLane(LANE_START, LANE_END[0], LANE_Y[0], {
    alpha: d,
    gate: GATE_X,
    held: mix(HELD[0], HELD[1], glideShare(t, dependAt + 0.1, HELD[1] - HELD[0], 1.4)),
  });
  // The model the changes wait on stands over the gate's near post, linked down to it, so gate and model are one mark.
  modelGrid(GATE_X - MODEL_DX - MODEL_W / 2, MODEL_Y, MODEL_W, MODEL_H, {
    alpha: d,
    cell: [3, 1],
    lit: 1,
    grow: 1,
  });
  link(
    GATE_X - MODEL_DX,
    MODEL_Y + MODEL_H + MODEL_LINK_GAP,
    GATE_X - MODEL_DX,
    LANE_Y[0] - LANE_LINK_END,
    {
      alpha: d,
      draw: { t, at: dependAt + 0.05 },
      end: false,
    },
  );
  nameText(DEPEND, LANE_NAME_X, LANE_Y[0] - LANE_NAME_DY, {
    align: "left",
    valign: "bottom",
    width: DEPEND_W,
    alpha: d,
  });
  nameText(WAIT, LANE_END[0] + OUT_GAP, LANE_Y[0], {
    align: "left",
    alpha: a * named(t, waitAt),
  });
  // The work on the second lane sets off from its folder as the lane arrives, so it flows in under the lane's name.
  workLane(LANE_START, LANE_END[1], LANE_Y[1], {
    alpha: o,
    flow: flowClock(t),
    since: flowClock(otherAt - 0.15),
  });
  nameText(OTHER, LANE_NAME_X, LANE_Y[1] + LANE_NAME_DY, {
    align: "left",
    valign: "top",
    alpha: o,
  });
  nameText(ON, LANE_END[1] + OUT_GAP, LANE_Y[1], {
    align: "left",
    alpha: a * named(t, onAt),
  });
  ctx.restore();
}
/* 08.9. The goal stands as a level over the records it keeps free of duplicates, under its words, and is not
 * relaxed: a lock at its end holds it. It can change only by an explicit, authorized realignment of intent, drawn as the
 * link from the authority's seal up to the lock; lowering the level quietly so a result passes is refused, the quiet
 * lower level dashed and crossed. The goal's words, the stem and the records stand on the level's axis; each name
 * under the level is centred on what it names: the refusal on its dashed level, "not relaxed" between the stem and
 * the authority's link, and the realignment under the person and the seal that make it. */
/* The goal kept: its level's ends and lock, the record card under it, the person and seal that may move it, and the
 * quiet lowering refused below. */
const LEVEL_Y = 380,
  LEVEL_X = [560, 1372],
  LOCK_DX = 20,
  LOCK_R = 17,
  LEVEL_AXIS = (LEVEL_X[0] + LEVEL_X[1] + LOCK_DX + LOCK_R) / 2,
  CARD_Y = 545,
  CARD = [170, 120],
  STEM_TOP = 482,
  STEM_GAP = 12,
  REFUSED_DY = 28,
  REFUSED_W = 300,
  PERSON_X = 1322,
  PERSON_Y = 624,
  PERSON_W = 28,
  SEAL_Y = 620,
  SEAL_R = 22,
  SEAL_GAP = 4,
  LEVEL_LINK_GAP = 22,
  ALIGN_W = 380,
  LOW = [50, 110],
  LOW_START = 20,
  LOW_END = 800,
  LOW_NAME_DY = 36;
export function goalKept(s, t, a) {
  if (a <= 0) return;
  const [goalAt, keptAt, notAt, alignAt, explicitAt, quietAt] = cues(s, [
    ["不能多出重复记录", "no duplicate records"],
    ["这个目标", "The goal"],
    ["一个字也没有放宽", "not relaxed in the slightest"],
    ["经授权重新对齐意图", "authorized intent alignment"],
    ["明确地改", "explicit decision"],
    ["悄悄放宽", "silently loosened"],
  ]);
  const x0 = LEVEL_X[0],
    x1 = LEVEL_X[1],
    LOCK = x1 + LOCK_DX,
    // The level and its lock, whose outline reaches 17 px either side of it.
    AXIS = LEVEL_AXIS,
    PX = PERSON_X,
    PY = PERSON_Y,
    al = a * named(t, alignAt),
    // The realignment is made explicitly: its seal is set and drawn up to the lock on the words that say so, so the
    // picture changes inside the sentence that names both ways a goal could move.
    ex = a * named(t, explicitAt),
    q = a * named(t, quietAt),
    sink = glideShare(t, quietAt + 0.05, 60, 1.0),
    flow = flowClock(t);
  line(x0, LEVEL_Y, x1, LEVEL_Y, { color: P.ink, alpha: a, width: 5 });
  lock(LOCK, LEVEL_Y, { alpha: a, color: P.ink });
  nameText(word("no-duplicate-records"), AXIS, LEVEL_Y - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, goalAt),
  });
  // The level's own name stands over its left end, on the same line as its words, so the picture's ink runs from
  // the bar's start to the authority that may move it.
  nameText(word("the-goal"), x0, LEVEL_Y - NAME_GAP, {
    align: "left",
    valign: "bottom",
    alpha: a * named(t, keptAt),
  });
  // The records the goal keeps free of duplicates, under the level.
  link(AXIS, STEM_TOP, AXIS, LEVEL_Y + STEM_GAP, { alpha: a, flow });
  resultCard(AXIS, CARD_Y, 4, { alpha: a, w: CARD[0], h: CARD[1] });
  nameText(word("not-relaxed"), (AXIS + LOCK) / 2, LEVEL_Y + REFUSED_DY, {
    valign: "top",
    width: REFUSED_W,
    alpha: a * named(t, notAt),
  });
  // The only way the goal changes: an explicit, authorized realignment, from the authority's seal up to the lock.
  person(PX, PY, { size: 1.2, alpha: al });
  seal(LOCK, SEAL_Y, SEAL_R, { alpha: ex, color: P.ink });
  link(LOCK, SEAL_Y - SEAL_R - SEAL_GAP, LOCK, LEVEL_Y + LEVEL_LINK_GAP, {
    alpha: ex,
    draw: { t, at: explicitAt + 0.05 },
    flow,
  });
  nameText(
    word("authorized-intent-alignment"),
    (PX - PERSON_W + LOCK + SEAL_R) / 2,
    rowNameTop([PY + 22.7 * 1.2, SEAL_Y + SEAL_R]),
    {
      valign: "top",
      width: ALIGN_W,
      alpha: al,
    },
  );
  // A quiet lowering of the level's start, refused.
  const low = LEVEL_Y + mix(LOW[0], LOW[1], sink);
  line(x0 + LOW_START, low, LOW_END, low, { color: P.line, alpha: q, width: 4, dash: [10, 9] });
  rejectedName(word("silently-loosened"), (x0 + LOW_START + LOW_END) / 2, low + LOW_NAME_DY, {
    alpha: q,
    mark: ramp(t, quietAt + 0.5, 0.4),
  });
}
