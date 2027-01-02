/* 03.3-03.5 The trust kernel: what it takes in and gives out, how long each of these lasts, and the attestation, the
 * one thing it keeps, with the scope outside which it does not count. */

import { en, L } from "../../edition.js";
import { paper, papers } from "../p02/drift.js";
import { ctx } from "filmkit/canvas.js";
import { writeGate } from "../../drawing/lanes.js";
import { flowAlong, flowClock, link, linkPoints } from "../../drawing/links.js";
import {
  box,
  dot,
  fill,
  labelSize,
  lengthOf,
  line,
  measure,
  stroke,
} from "filmkit/drawing/strokes.js";
import { drawnShare, path, ring } from "../../drawing/strokes.js";
import { check, cross, person, seal } from "../../drawing/symbols.js";
import { folderIcon, kernelIcon } from "../../drawing/workspace.js";
import { named } from "filmkit/naming/lists.js";
import { listIn, listLevel, saidShare, speaking } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import {
  LEADING,
  growName,
  growTexts,
  nameText,
  termRow,
  termRowLayout,
} from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { clamp, ease, mix, ramp, soon } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { drawShare, drawStart, drawTime, glideShare, glideSteps } from "../../timing/pauses.js";
/* 03.3 A small trust kernel supports the path: the path at the top, the kernel under it on its words. Its three inputs
 * stand at its left, each linked to it on its words: the accepted intent, the fresh facts, the attestations on record.
 * By fixed rules it compiles a plan; at the moment it writes, the write passes a gate that checks again; and what it
 * observed, decided and did becomes a new attestation, which returns to the inputs.
 *
 * Layout. The path and the picture's centring follow what stands from moment to moment, so every state of the build
 * keeps the ink it holds on the frame's centre (D-187): at the cut the kernel alone stands under a stretch of the path
 * centred on it, the inputs' names reaching in extend it left, and the plan, the gate and the record extend it right, each
 * just after the word that brings it. A path drawn over a half that holds nothing yet stands the mass of the frame
 * 300 px left of its centre; the finished extent alone is where every state used to stand (zh-R16-08).
 * The diagram hangs under the path far enough that the record's first line stands more than a gap
 * clear of the path that runs over it. The inputs' names end on one edge, the English intent's qualifier under its
 * term. The names under the kernel, the plan, the gate and the new attestation hang from one baseline, one gap under
 * the tallest of them, the kernel; the gate is named by the moment it stands for, 写入 / "The moment it writes", and
 * what it does then, checks again, joins under that name on its words. What the kernel records stands over the new
 * attestation, one clause to a line, each line centred on it, the last one gap over it: each line stands in its place
 * from its words, as a list written on a board grows, and the new attestation's ring draws on a third on each, its
 * stamp landing on the words that name it; the loop turns down clear of the new attestation's name and runs back under
 * the gate's. */
/* The kernel's diagram: its inputs' column at IX, the kernel at KX, the plan at PX, the gate at GX, the new attestation
 * at SX, and the path's stretch either side of the kernel at the cut (PATH_REACH). PY is the path's line, KY the
 * kernel's; the inputs stand at KY ± INPUT_PITCH, and the return loop runs at LOOP under the diagram. The half-extents
 * where a name or a link meets a mark: the input marks (INPUT_W, INPUT_H, INPUT_REACH), the plan's sheet (PLAN_W,
 * PLAN_H), the gate (GATE_W, GATE_LINK) and the new attestation's ring (RECORD_R). */
const KERNEL = { IX: 560, KX: 860, PX: 1180, GX: 1387, SX: 1627 },
  PATH_REACH = [280, 220],
  KERNEL_STAGE = { PY: 380, KY: 576, KR: 54, LOOP: 796, END_R: 7, PATH_GAP: 3 },
  INPUTS = { INPUT_PITCH: 120, INPUT_W: 64, INPUT_H: 80, INPUT_REACH: 34, INPUT_NAME_W: 360 },
  INPUT_MARKS = { INPUT_R: 28, ATTACH: 24, INPUT_MID: 120 },
  PLAN = { PLAN_W: 70, PLAN_H: 90 },
  GATE = { GATE_W: 100, GATE_LINK: 30, GATE_NAME_W: 200, GATE_OPEN: 60 },
  RECORD = { RECORD_R: 34, RECORD_SLACK: 1 },
  LOOP_RETURN = { LOOP_REACH: 120, LOOP_CLEAR: 24, LOOP_EDGE: 1.25 };
/* The shift that centres the extent from x0 to x1 on the frame. */
export const centring = (x0, x1) => FRAME_AXIS - (x0 + x1) / 2;
export function stageKernel(t, a, c) {
  if (a <= 0) return;
  const { PY, KY, KR, LOOP, END_R, PATH_GAP } = KERNEL_STAGE,
    { INPUT_PITCH, INPUT_W, INPUT_H, INPUT_REACH, INPUT_NAME_W } = INPUTS,
    { INPUT_R, ATTACH, INPUT_MID } = INPUT_MARKS,
    { PLAN_W, PLAN_H } = PLAN,
    { GATE_W, GATE_LINK, GATE_NAME_W, GATE_OPEN } = GATE,
    { RECORD_R, RECORD_SLACK } = RECORD,
    { LOOP_REACH, LOOP_CLEAR, LOOP_EDGE } = LOOP_RETURN,
    ys = [-1, 0, 1].map((k) => KY + k * INPUT_PITCH),
    q = flowClock(t);
  const inputNames = [word("intent"), word("fresh-facts"), word("attestations")],
    intentQual = ["that has been accepted"],
    // The attestation is first shown here, before 03.5 explains it. Each edition names it in the voice's words, its
    // term qualified by the record it is: the Chinese 存证 by 以前的记录, the English Attestations by already on record.
    // Chinese says the record before the term it is called by, so the qualifier stands from its words under the term's
    // place and the term joins over it on its own.
    attQual = [word("already-on-record")],
    inputsWide = Math.max(
      ...inputNames.map((v) => measure(v)),
      en ? measure(intentQual.join(""), NOTE) : 0,
      measure(attQual.join(""), NOTE),
    );
  // What the kernel records: each clause on its own line, a part carrying the space before it. The Chinese clauses stand
  // as a list, one to a line, so the line breaks part them and no enumeration mark stands at a line's end: the words of
  // every line centre on one axis.
  const parts = [word("what-it-observed"), word("what-it-decided"), word("and-what-it-did")],
    recordWidth = Math.max(...parts.map((v) => measure(v.trim()))) + RECORD_SLACK,
    recordWide = Math.max(
      ...growTexts(parts, recordWidth).map((r) => measure(r.map(([, v]) => v).join(""))),
    );
  const gateName = en ? [word("the-moment"), word("it-writes")] : [word("the-moment-it-writes")],
    newName = word("new-attestations"),
    loopX = KERNEL.SX + Math.max(LOOP_REACH, measure(newName) / 2 + LOOP_CLEAR),
    left = KERNEL.IX - INPUT_REACH - NAME_GAP - inputsWide,
    right = Math.max(loopX + LOOP_EDGE, KERNEL.SX + recordWide / 2),
    // The extent the picture holds now: at the cut the path runs PATH_REACH either side of the kernel, so the kernel
    // alone stands near the centre under a stretch of the path wide enough to read as one; then the inputs' names'
    // left edge once they reach in, and each mark's outer edge just after the word that brings it. The English
    // record's first line reaches the frame's right edge, so in English the picture makes room for it before its
    // words, settled as they begin.
    pathFrom = glideSteps(t, KERNEL.KX - PATH_REACH[0], [[c.in1 - 0.1, left]]),
    pathTo = glideSteps(t, KERNEL.KX + PATH_REACH[1], [
      [c.rules - 0.1, KERNEL.PX + PLAN_W / 2],
      [c.writeAt - 0.1, KERNEL.GX + GATE_W / 2],
      [c.rec1 - L(0.1, 0.9), right - END_R],
    ]),
    dx = centring(pathFrom, pathTo + END_R);
  const IX = KERNEL.IX + dx,
    KX = KERNEL.KX + dx,
    PX = KERNEL.PX + dx,
    GX = KERNEL.GX + dx,
    SX = KERNEL.SX + dx,
    RX = loopX + dx,
    NX = IX - INPUT_REACH - NAME_GAP,
    namesTop = rowNameTop([KY + KR, KY + PLAN_H / 2, KY + GATE_W / 2, KY + RECORD_R]);
  // The path that 03.2 drew, drawing on over the diagram as the diagram builds, and the kernel under it from the
  // cut; its clause names it soon after. The kernel beats while it is said to take its inputs, and again while it
  // compiles its plan.
  line(pathFrom + dx, PY, pathTo + dx, PY, { color: P.ink, alpha: a, width: 3 });
  dot(pathTo + dx, PY, END_R, { color: P.ink, alpha: a });
  kernelIcon(KX, KY, KR, {
    alpha: a,
    color: P.ink,
    beat: Math.max(speaking(t, [c.takes], 0), speaking(t, [c.plan], 0)),
    turn: 0.1 * voiceTime(t),
  });
  link(KX, KY - KR, KX, PY + PATH_GAP, { alpha: a, end: false });
  nameText(word("a-small-trust-kernel"), KX, namesTop, {
    valign: "top",
    alpha: a * named(t, L(c.kernel - 0.55, c.kCut)),
  });
  // The inputs, each with its mark, named at its left and linked to the kernel round its name. Each input draws on its
  // own words with its name; no place stands open for it before, since an empty place would wait for its name.
  const ats = [c.in1, c.in2, c.in3];
  ats.forEach((at, i) => {
    const on = a * ramp(t, at - 0.15, 0.4),
      y = ys[i];
    if (on < 0.01) return;
    if (i === 0) paper(IX - INPUT_W / 2, y - INPUT_H / 2, INPUT_W, INPUT_H, { alpha: on, rows: 3 });
    if (i === 1)
      fill(
        () =>
          [
            [-16, -12],
            [14, -16],
            [-8, 12],
            [16, 12],
          ].forEach(([ox, oy]) => {
            ctx.moveTo(IX + ox + 7, y + oy);
            ctx.arc(IX + ox, y + oy, 7, 0, Math.PI * 2);
          }),
        { color: P.ink, alpha: on },
      );
    if (i === 2) seal(IX, y, INPUT_R, { color: P.ink, alpha: on });
    link(IX + INPUT_REACH, y, KX - KR * 0.87, KY + (i - 1) * ATTACH, {
      route: "hvh",
      mid: KX - KR - INPUT_MID,
      alpha: on,
      draw: { t, at: at + 0.05 },
      flow: q,
    });
  });
  // An input with a qualifier sets its term on its mark's line, as every input's name stands, and the qualifier under
  // it, so no term leaves the inputs' lines for the baseline of the names under the kernel.
  const qualified = (i, term, termAt, qual, qualAt) =>
    termRow(t, [term], [termAt], qual, [qualAt], NX, ys[i] - labelSize(LABEL) / 2, {
      width: INPUT_NAME_W,
      inline: false,
      align: "right",
      alpha: a * listLevel(t, ats, i),
      set: "inputs",
    });
  if (en) qualified(0, inputNames[0], c.in1, intentQual, c.in1q);
  else
    nameText(inputNames[0], NX, ys[0], {
      align: "right",
      alpha: a * listIn(t, ats, 0),
      set: "inputs",
    });
  nameText(inputNames[1], NX, ys[1], {
    align: "right",
    alpha: a * listIn(t, ats, 1),
    set: "inputs",
  });
  qualified(2, inputNames[2], c.in3t, attQual, c.in3);
  // By fixed rules, a plan; the gate that checks again at the moment of writing; the new attestation, which returns to
  // the inputs round the names under the diagram. Every link draws on at the tip pace by its own length (drawnShare).
  const rules = a * ramp(t, c.rules - 0.15, 0.4),
    plan = a * ramp(t, c.plan - 0.15, 0.4),
    gate = a * ramp(t, c.writeAt - 0.15, 0.4),
    rec = a * ramp(t, c.rec1 - 0.15, 0.4),
    stamped = a * ramp(t, c.newAtt - 0.15, 0.4);
  link(KX + KR * 0.87, KY, PX, KY, { alpha: rules, draw: { t, at: c.rules + 0.05 }, flow: q });
  nameText(word("by-fixed-rules"), (KX + KR * 0.87 + PX) / 2, KY - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.rules),
  });
  paper(PX, KY - PLAN_H / 2, PLAN_W, PLAN_H, { alpha: plan, rows: 4 });
  nameText(word("a-plan"), PX + PLAN_W / 2, namesTop, {
    valign: "top",
    alpha: a * named(t, c.plan),
  });
  link(PX + PLAN_W, KY, GX - GATE_LINK, KY, { alpha: gate, draw: { t, at: c.writeAt + 0.05 } });
  writeGate(GX, KY, GATE_W, {
    alpha: gate,
    color: P.ink,
    single: true,
    open: glideShare(t, c.check + 0.3, GATE_OPEN, 0.6),
  });
  termRow(t, gateName, [c.gateName], [word("checks-again")], [c.check], GX, namesTop, {
    width: GATE_NAME_W,
    alpha: a,
    align: "center",
  });
  link(GX + GATE_LINK, KY, SX - RECORD_R, KY, { alpha: rec, draw: { t, at: c.rec1 + 0.05 } });
  // The new attestation fills in as what it records is said: its ring draws on a third on each part's words, from where
  // the link reaches it, each third at the tip pace, and its inner ring and stamp land on the words that name it, so no
  // empty circle waits.
  const recordAts = [c.rec1, c.rec2, c.rec3];
  ring(SX, KY, RECORD_R, {
    color: P.ink,
    // The ring's ink rises as its first third draws on, so its first arc never stands at full ink at once.
    alpha: a * ramp(t, c.rec1 + 0.05, 0.3),
    width: 3,
    upto: saidShare(t, recordAts, 2 * Math.PI * RECORD_R),
    start: Math.PI,
  });
  ring(SX, KY, RECORD_R * 0.74, { color: P.ink, alpha: stamped * 0.6, width: 1.5 });
  check(SX, KY + RECORD_R * 0.05, RECORD_R * 0.8, { color: P.ink, alpha: stamped });
  // The record stands over the new attestation, its last line one gap over it; each line stands in its place from its
  // words, so no line moves as the next one joins.
  growName(t, parts, recordAts, SX, KY - RECORD_R - NAME_GAP, {
    width: recordWidth,
    valign: "bottom",
    align: "center",
    alpha: a,
    build: true,
  });
  nameText(newName, SX, namesTop, {
    valign: "top",
    alpha: a * named(t, c.newAtt),
  });
  // The loop returns the new attestation to the inputs, round the names under the diagram: one stroke, both legs one
  // polyline, the second from where the first ends, drawn on at the tip pace by its whole length, its ink rising as it
  // sets off, so no part of it stands at full ink at once and no second stroke appears where the first leg turns. At
  // that pace it takes far longer than the words that name the new attestation, which end the thought, so it sets off
  // with the record it returns, as late as lets it arrive by the thought's quiet (drawStart), and never before the
  // record is announced. Its quiet end point lands as a link's does, over the last tenth of the drawing, and the flow
  // runs along the second leg once the loop is whole.
  const first = linkPoints(SX + RECORD_R, KY, RX, LOOP, { route: "hv" }),
    second = linkPoints(RX, LOOP, IX, ys[2] + INPUT_R, { route: "hv" }),
    points = [...first, ...second.slice(1)],
    loop = lengthOf(points),
    loopFrom = drawStart(c.newAtt + 0.05, loop, 0.4, c.newAtt + 0.05 - c.recCut),
    looped = drawShare(t, loopFrom, loop),
    loopInk = a * ramp(t, loopFrom, 0.25);
  path(points, { upto: looped, color: P.line, alpha: loopInk, width: 2 });
  const end = 4.5 * ease((looped - 0.9) / 0.1);
  if (end > 0.3) dot(IX, ys[2] + INPUT_R, end, { color: P.line, alpha: loopInk });
  flowAlong(second, q, 4, {
    upto: clamp((looped * loop - lengthOf(first)) / lengthOf(second)),
    color: P.line,
    alpha: loopInk,
  });
}
/* The facts row of 03.4: its ticks, the pace of the lit run along them in ticks per second of voice time (156 px/s),
 * and the run's full core and soft edge either side of its middle, in ticks. */
const FACT_TICKS = 13,
  FACT_PACE = 3,
  FACT_CORE = 1.2,
  FACT_EDGE = 1;
/* 03.4 These things last for different lengths of time: three rows over one stroke of lines, named by the heading from
 * the cut. Intent stays, one bar from its Change, which copies drop from each time the kernel compiles it; facts are
 * marks seen afresh, a lit run of them passing that never stays; plans end, one carried out and one discarded, and are
 * not kept, and a new one is compiled again. Each row's marks touch its line, so the rows are one mark with the
 * lines; a point runs along each row once its term is said. The lines stand centred on the frame; the heading shares
 * their left edge with the rows' terms, one line height above the first term, so it heads the rows rather than the
 * intent's folder under the frame's centre; the qualifiers stand in one column one em after the widest term. The
 * lines run a little left of the first term, a lead-in before the rows begin, and the terms and the heading stand
 * where the ink they carry sits near the frame's centre (D-187). */
const LIFE = { ROW_Y0: 440, ROW_PITCH: 150, L0: 290, X0: 420, X1: 1690, M0: 1030 },
  LIFE_TERM = { TERM_W: 640, TERM_LIFT: 16, FLOW_INSET: 20 },
  LIFE_FOLDER = { FOLDER_W: 56, FOLDER_H: 44, FOLDER_DX: 4 },
  LIFE_COPY = { COPY_XS: [1230, 1440, 1640], COPY_W: 24, COPY_H: 30, COPY_DY: 6 },
  LIFE_TICK = { TICK_X0: 30, TICK_PITCH: 52, TICK_H: 18 },
  LIFE_PLAN = { PLAN_X1: 40, PLAN_X2: 300, PLAN_X3: 560, PLAN_LEN: 180, PLAN_MARK: 20 },
  LIFE_AGAIN = { PLAN_AGAIN_LEN: 100, CHECK_LIFT: 4 },
  LIFE_YS = [0, 1, 2].map((i) => LIFE.ROW_Y0 + i * LIFE.ROW_PITCH);
export function stageLifetimes(t, a, c) {
  if (a <= 0) return;
  const { L0, X0, X1, M0 } = LIFE,
    { TERM_W, TERM_LIFT, FLOW_INSET } = LIFE_TERM,
    { FOLDER_W, FOLDER_H, FOLDER_DX } = LIFE_FOLDER,
    { COPY_XS, COPY_W, COPY_H, COPY_DY } = LIFE_COPY,
    { TICK_X0, TICK_PITCH, TICK_H } = LIFE_TICK,
    { PLAN_X1, PLAN_X2, PLAN_X3, PLAN_LEN, PLAN_MARK } = LIFE_PLAN,
    { PLAN_AGAIN_LEN, CHECK_LIFT } = LIFE_AGAIN,
    ys = LIFE_YS,
    starts = [c.intent, c.facts, c.planRow];
  // The rows' time lines, one ink stroke from the cut, named by the heading over them.
  stroke(
    () =>
      ys.forEach((y) => {
        ctx.moveTo(L0, y);
        ctx.lineTo(X1, y);
      }),
    { color: P.ink, alpha: a * 0.7, width: 2.5 },
  );
  // Each row's term over the left of its line, its qualifier joining it on its words.
  const rows = [
      [[word("intent-2")], [c.intent], [word("one-official-change")], [c.change]],
      [
        [word("fresh-facts")],
        [c.facts],
        // A part that waits for the next one holds no trailing mark: the mark comes with the words after it.
        [word("observed-again-every-time"), word("never-stored")],
        [c.again, c.never],
      ],
      [
        [word("a-plan-2")],
        [c.planRow],
        [word("carried-out"), word("or-discarded")],
        [c.carried, c.discarded],
      ],
    ],
    termTops = rows.map(
      ([term, , qual], i) => ys[i] - TERM_LIFT - termRowLayout(term, qual, TERM_W).height,
    );
  nameText(word("a-different-lifetime"), X0, termTops[0] - labelSize(LABEL) * LEADING, {
    align: "left",
    valign: "bottom",
    alpha: a * named(t, L(c.lifetimes - 0.25, c.lifetimes)),
  });
  // A point runs along each row from the cut, while the voice speaks: the rows' time passing.
  ys.forEach((y, i) =>
    flowAlong(
      [
        [L0 + FLOW_INSET, y],
        [X1 - FLOW_INSET, y],
      ],
      flowClock(t, i * 0.33),
      6,
      { single: true, color: P.ink, alpha: a },
    ),
  );
  // Intent: kept in one Change, a bar that runs the rest of the row; a copy compiled from it each time it is needed.
  const kept = a * ramp(t, c.change - 0.15, 0.4);
  folderIcon(M0 - FOLDER_DX, ys[0] - FOLDER_H, FOLDER_W, FOLDER_H, {
    alpha: a * ramp(t, c.intent - 0.15, 0.4),
  });
  line(M0 - FOLDER_DX + FOLDER_W, ys[0], X1, ys[0], { color: P.ink, alpha: kept, width: 6 });
  papers(
    COPY_XS.map((x) => [x - COPY_W / 2, ys[0] + COPY_DY, COPY_W, COPY_H, 2]),
    a * ramp(t, c.afresh - 0.15, 0.4),
  );
  // Facts: a passing run of fresh marks, none of which stays. The run travels the row from before its first tick to past
  // its last at FACT_PACE ticks per second of voice time, so it rests in the quiet between thoughts, and enters again
  // only once it has left, so it never stands at both ends at once. Each tick's ink follows its distance from the run's
  // edge: it rises from the row's line to full height within FACT_CORE ticks of the run's middle and sinks back FACT_EDGE
  // ticks further, so it rises and falls over a third of a second. The ticks are one stroke, one mark with the line.
  const facts = a * ramp(t, c.facts - 0.15, 0.4);
  if (facts > 0.01) {
    const reach = FACT_CORE + FACT_EDGE,
      middle = -reach + ((FACT_PACE * voiceTime(t)) % (FACT_TICKS - 1 + 2 * reach));
    stroke(
      () => {
        for (let k = 0; k < FACT_TICKS; k++) {
          const h = TICK_H * ease((reach - Math.abs(k - middle)) / FACT_EDGE);
          if (h < 0.5) continue;
          ctx.moveTo(M0 + TICK_X0 + k * TICK_PITCH, ys[1] - h);
          ctx.lineTo(M0 + TICK_X0 + k * TICK_PITCH, ys[1]);
        }
      },
      { color: P.ink, alpha: facts, width: 3 },
    );
  }
  // Plans: two that end, carried out and discarded, then not kept; another compiled again. Each plan's line draws on at
  // the tip pace by its own length (drawnShare).
  const p1 = a * ramp(t, c.carried - 0.15, 0.4),
    p2 = a * ramp(t, c.discarded - 0.15, 0.4),
    gone = 1 - 0.6 * ramp(t, c.notKept - 0.15, 0.4),
    p3 = a * ramp(t, c.again2 - 0.15, 0.4);
  stroke(
    () => {
      if (p1 > 0.01) {
        ctx.moveTo(M0 + PLAN_X1, ys[2]);
        ctx.lineTo(M0 + PLAN_X1 + PLAN_LEN * drawnShare({ t, at: c.carried }, PLAN_LEN), ys[2]);
      }
      if (p2 > 0.01) {
        ctx.moveTo(M0 + PLAN_X2, ys[2]);
        ctx.lineTo(M0 + PLAN_X2 + PLAN_LEN * drawnShare({ t, at: c.discarded }, PLAN_LEN), ys[2]);
      }
    },
    { color: P.ink, alpha: Math.max(p1, p2) * gone, width: 6 },
  );
  check(M0 + PLAN_X1 + PLAN_LEN + PLAN_MARK, ys[2] - CHECK_LIFT, 26, {
    color: P.ink,
    alpha: p1 * gone * ramp(t, c.carried + 0.35, 0.4),
    width: 3.5,
  });
  cross(M0 + PLAN_X2 + PLAN_LEN + PLAN_MARK, ys[2], 22, {
    color: P.ink,
    alpha: p2 * gone * ramp(t, c.discarded + 0.35, 0.4),
    width: 3.5,
  });
  line(
    M0 + PLAN_X3,
    ys[2],
    M0 + PLAN_X3 + PLAN_AGAIN_LEN * drawnShare({ t, at: c.again2 }, PLAN_AGAIN_LEN),
    ys[2],
    {
      color: P.ink,
      alpha: p3,
      width: 6,
    },
  );
  // The qualifiers on the terms' lines stand in one column, one em after the widest term, so no qualifier runs on
  // from its term.
  const qualLeft =
    X0 + Math.max(...rows.map(([term]) => measure(term.join("")))) + labelSize(LABEL);
  rows.forEach(([term, termAts, qual, qualAts], i) => {
    termRow(t, term, termAts, qual, qualAts, X0, termTops[i], {
      width: TERM_W,
      alpha: a * listLevel(t, starts, i),
      set: "lifetimes",
      build: true,
      qualLeft,
    });
  });
}
/* 03.5 The kernel keeps one thing for the long term: from the cut the kernel at the left, and over the place of what
 * it keeps, "for the long term" on its words; what it keeps, a card with its seal, the attestation, arrives whole with
 * its name, linked from the kernel, so no empty card or hollow seal waits for it. Its two fields fill in on their
 * words, who verified it and where it holds, and its scope is drawn around it, a thin solid outline, since the film
 * keeps dashes for what is unknown, missing or refused; someone later checks it from below; a copy outside the scope,
 * named by where it stands, fades and is struck as its verdict joins that name. The kernel and the heading stand
 * centred until the card comes; the picture then glides to centre the kernel and its card with the scope, and as the
 * copy is said it glides as one to centre the whole; the copy stands 100 px outside the scope. The heading stands one
 * gap above the card, then above the scope, which it lifts clear of in the half second before the scope arrives:
 * Chinese sets it on one line, 长期留下的存证, the attestation's name joining it on its words; English sets "For the
 * long term" over "The attestation", and a first line that would stand alone 1.5 s or more takes the second line's
 * place until that line's name joins it. The kernel's and the copy's names stand on one baseline; the reader and its
 * check are named from one left edge. English says the attestation's name 2.3 s into the thought, so its card comes
 * 0.45 s ahead of the name, keeping the kernel and the heading alone under 2 s. */
const SCOPE = { K0: 480, GAP: L(480, 340), LEAN: L(-40, 0), CY: 520, H: 150, KERNEL_R: 44 },
  SCOPE_CARD = { CARD_PAD: 24, SEAL_R: 36, FIELD_PITCH: 56, SCOPE_PAD: 40 },
  SCOPE_COPY = { COPY_GAP: 100, COPY_W: 180, COPY_H: 100, COPY_SEAL_DX: 40 },
  SCOPE_COPY_MARK = { COPY_CROSS_DX: 130, COPY_NAME_W: 400 },
  SCOPE_READER = { READER_DY: 260, READER_DX: 30, PERSON_TOP: 34, PERSON_NAME_DY: 6 };
export function stageScope(t, a, c) {
  if (a <= 0) return;
  // The card pads its content equally on both sides: 24 px, the seal, 24 px, the fields, 24 px. The kernel stands
  // GAP left of the card's centre, near enough that the link reads as joining one pair. In English the heading's two
  // lines give the pair its height, and 340 px keeps the mass on the content's centre; the Chinese heading is one
  // line, so the pair stands 480 px apart to cover a tenth of the content band, and leans LEAN from the centre its box
  // would take, so the card's side does not carry the mass past 90 px.
  const { K0, GAP, LEAN, CY, H, KERNEL_R } = SCOPE,
    { CARD_PAD, SEAL_R, FIELD_PITCH, SCOPE_PAD } = SCOPE_CARD,
    { COPY_GAP, COPY_W, COPY_H, COPY_SEAL_DX } = SCOPE_COPY,
    { COPY_CROSS_DX, COPY_NAME_W } = SCOPE_COPY_MARK,
    { READER_DY, READER_DX, PERSON_TOP, PERSON_NAME_DY } = SCOPE_READER,
    kernelName = word("the-kernel"),
    outsideName = word("outside-that-scope"),
    voidName = word("does-not-count"),
    fieldNames = [word("who-verified-it"), word("where-it-holds")],
    head = [word("for-the-long-term"), word("the-attestation")],
    W =
      CARD_PAD + 2 * SEAL_R + CARD_PAD + Math.max(...fieldNames.map((v) => measure(v))) + CARD_PAD,
    scopeEnd = K0 + GAP + W / 2 + SCOPE_PAD,
    copyAt = scopeEnd + COPY_GAP,
    left = Math.min(K0 - KERNEL_R, K0 - measure(kernelName) / 2),
    right = Math.max(
      copyAt + COPY_W,
      copyAt + COPY_W / 2 + Math.max(measure(outsideName), measure(voidName, NOTE)) / 2,
    ),
    cardAt = c.att - L(0.15, 0.45),
    // The card's link draws on at the tip pace by its own length (drawShare).
    cardLink = GAP - W / 2 - KERNEL_R * 0.87,
    cardFrom = drawStart(cardAt + 0.05, cardLink),
    linked = cardFrom + drawTime(cardLink),
    // Before the attestation's name joins it, the heading reaches as far as its first part does.
    headRight = K0 + GAP + L(measure(head.join("")) / 2 - measure(head[1]), measure(head[0]) / 2),
    // The picture glides to take the scope in once the card's link has drawn on, so the link never grows while its
    // ends slide.
    dx =
      LEAN +
      glideSteps(t, centring(left, headRight), [
        [linked - 0.05, centring(left, scopeEnd)],
        [c.outside, centring(left, right)],
      ]);
  const CX = K0 + GAP + dx,
    KX = K0 + dx,
    namesTop = rowNameTop([CY + KERNEL_R, CY + COPY_H / 2]),
    headBottom = CY - H / 2 - NAME_GAP - SCOPE_PAD * soon(t, c.scope - 0.5, 0.5),
    joins = c.att - c.longTerm >= 1.5 ? soon(t, c.att - 0.5, 0.5) : 1,
    card = a * ramp(t, cardAt, 0.4),
    q = flowClock(t);
  kernelIcon(KX, CY, KERNEL_R, { alpha: a, color: P.ink, turn: 0.1 * voiceTime(t) });
  nameText(kernelName, KX, namesTop, {
    valign: "top",
    alpha: a * named(t, c.aCut + 0.1),
  });
  link(KX + KERNEL_R * 0.87, CY, CX - W / 2, CY, {
    alpha: card,
    upto: drawShare(t, cardFrom, cardLink),
    flow: q,
  });
  box(CX - W / 2, CY - H / 2, W, H, { stroke: P.ink, alpha: card, radius: 14, width: 2.5 });
  // The card is a form filled and stamped: its fields run from its left edge and the seal presses on its right.
  seal(CX + W / 2 - CARD_PAD - SEAL_R, CY, SEAL_R, { color: P.ink, alpha: card, stamp: card });
  // The card is named over its scope, outside the boundary drawn round it, each part of the heading on its words.
  if (en) {
    nameText(head[0], CX, headBottom - labelSize(LABEL) * LEADING * joins, {
      valign: "bottom",
      alpha: a * named(t, c.longTerm),
    });
    nameText(head[1], CX, headBottom, { valign: "bottom", alpha: a * named(t, c.att) });
  } else
    growName(t, head, [c.longTerm, c.att], CX, headBottom, {
      valign: "bottom",
      align: "center",
      alpha: a,
      build: true,
    });
  // Each field is named on its own words: the Chinese field 范围 on that word, inside its clause.
  const fields = [c.who, c.scopeName];
  fieldNames.forEach((v, i) =>
    nameText(v, CX - W / 2 + CARD_PAD, CY + FIELD_PITCH * (i - 0.5), {
      align: "left",
      alpha: a * listIn(t, fields, i),
      set: "fields",
    }),
  );
  const scope = a * ramp(t, c.scope - 0.15, 0.4),
    bottom = CY + H / 2 + SCOPE_PAD;
  box(CX - W / 2 - SCOPE_PAD, CY - H / 2 - SCOPE_PAD, W + 2 * SCOPE_PAD, H + 2 * SCOPE_PAD, {
    stroke: P.line,
    alpha: scope,
    radius: 26,
    width: 2,
  });
  // Someone later checks it, from below its scope.
  const later = a * ramp(t, c.reader - 0.15, 0.4),
    RY = CY + READER_DY,
    RX = CX + READER_DX + NAME_GAP;
  person(CX, RY, { size: 1.0, alpha: later });
  link(CX, RY - PERSON_TOP, CX, bottom + 2, {
    alpha: later,
    draw: { t, at: c.reader + 0.05 },
    flow: q,
    end: false,
  });
  nameText(word("someone"), RX, RY - PERSON_NAME_DY, {
    align: "left",
    alpha: a * named(t, c.reader),
  });
  nameText(word("check-it-later"), RX, (RY - PERSON_TOP + bottom) / 2, {
    align: "left",
    alpha: a * named(t, c.later),
  });
  // A copy outside the scope does not count; its seal is smaller than every ring here, so it is read as the copy's.
  // It is named by where it stands, and its verdict joins under that name on its words, with its cross.
  const copy = a * ramp(t, c.outside - 0.15, 0.4),
    void_ = ramp(t, c.notCount - 0.15, 0.4);
  box(copyAt + dx, CY - COPY_H / 2, COPY_W, COPY_H, {
    stroke: P.ink,
    alpha: copy * mix(1, 0.6, void_),
    radius: 12,
    width: 2.5,
  });
  seal(copyAt + COPY_SEAL_DX + dx, CY, 18, { color: P.ink, alpha: copy * mix(1, 0.6, void_) });
  cross(copyAt + COPY_CROSS_DX + dx, CY, 26, { color: P.ink, alpha: copy * void_, width: 3.5 });
  termRow(
    t,
    [outsideName],
    [c.outside],
    [voidName],
    [c.notCount],
    copyAt + COPY_W / 2 + dx,
    namesTop,
    {
      width: COPY_NAME_W,
      alpha: a,
      align: "center",
    },
  );
}
