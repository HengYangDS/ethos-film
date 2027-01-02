/* Part 06 opening (06.1-06.2), back in the made-up example. A second Agent remembers the branch at yesterday's commit
 * and its dashboard is all green; between compiling a plan and writing, someone else may have changed things. At the
 * write, ETHOS checks again: the branch has moved on, so nothing is written and the plan is compiled again from fresh
 * facts. Checking and writing are one step and the result is read back; a version pushed to several platforms has each
 * platform's outcome recorded as it is, never one joint state. */

import { ctx } from "filmkit/canvas.js";
import { pipelineMark } from "../../drawing/examples.js";
import { commitRow } from "../../drawing/history.js";
import { flowClock, link, linkPoints } from "../../drawing/links.js";
import { writeGate } from "../../drawing/lanes.js";
import { dot, lengthOf, measure, stroke } from "filmkit/drawing/strokes.js";
import { drawnShare, ring } from "../../drawing/strokes.js";
import { documentIcon, stopSign } from "../../drawing/symbols.js";
import { commitDot, ledger, tagIcon } from "../../drawing/workspace.js";
import { L } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { beats, listIn } from "../../naming/lists.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameText, rejectedName, termRow } from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { FRAME_AXIS, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { cueFrom } from "../../timing/cues.js";
import { clamp, ease, mix, ramp } from "filmkit/timing/easing.js";
import { drawShare, drawStart, glideShare, glideYield, pacedWay } from "../../timing/pauses.js";
import { agents, card, linkSet } from "../p04/marks.js";
import { planeState } from "../p05/planes.js";
/* The example's places: the Agent at the left, its plan, the write gate and the repository's branch to the right. The
 * names under the row hang from one line under its tallest mark, the gate, which stands 75 px either side of the row. */
const AX = 440,
  Y = 530,
  PLAN_X = 860,
  GATE_X = 1080,
  BRANCH_X = 1200,
  STEP = 100,
  PLAN = [96, 120],
  GATE_H = 150,
  GATE_HALF = 30,
  MARK_R = 22,
  COMMIT_GAP = 9,
  HEAD = BRANCH_X + 3 * STEP,
  NEW = HEAD + STEP,
  ROW_NAMES = rowNameTop([Y + PLAN[1] / 2, Y + GATE_H / 2, Y + MARK_R]),
  COMMIT = 10.5;
/* Once the context settles at the top, the example stands this much lower, so its picture, from the context to the
 * dashboard under the row, is balanced on the content centre. */
const DROP = 60;
/* The context at the top of the frame: the pipeline's centre and its large and small widths, and its name over the
 * pipeline's top and to the left of its feed. */
const PIPE_TOP = 222,
  PIPE_LARGE = 700,
  PIPE_SMALL = 400,
  PIPE_NAME_UP = 15,
  PIPE_FEED_GAP = 46;
/* What the Agent remembers and its dashboard: two cards of one width at MEM_CARD_X, centred on MEM_CARD_MID, the
 * remembered commits running at one pitch to the ring at their last; a name set above or below its mark is nudged
 * 6 px. */
const MEM_CARD_X = 560,
  MEM_CARD_W = 210,
  MEM_CARD_MID = MEM_CARD_X + MEM_CARD_W / 2,
  MEM_H = 64,
  BOARD_H = 72,
  MEM_Y = Y - 118,
  BOARD_Y = Y + 122,
  MEM_X0 = 596,
  MEM_PITCH = 70,
  MEM_N = 3,
  MEM_END = MEM_X0 + (MEM_N - 1) * MEM_PITCH,
  BOARD_CHECK_PITCH = 55,
  BOARD_CHECK_X0 = MEM_CARD_MID - BOARD_CHECK_PITCH,
  NAME_NUDGE = 6;
/* The check at the write: the write's dot travels from the plan's edge to the gate's entry, the stop stands above the
 * gate's centre with its name under the row's line, and fresh facts turn above the row at FRESH_TURN_Y. */
const GATE_ENTRY = 36,
  STOP_UP = 6,
  STOP_NAME_DROP = 46,
  FRESH_TURN_Y = 340,
  CHANGED_OFFSET = 20;
const agentName = () => word("a-second-agent"),
  movedName = () => word("moved-on");
/* The example stands centred on what it shows, as one group. Its left edge is the second Agent's name; its right edge
 * is the branch while the Agent's view builds, then the branch's real head and what is said of it once someone else
 * may have changed things, through the check at the write, which ends on the ring at that head and its name. The group
 * glides to its second place from just after "may have changed things". */
const exampleLeft = () => AX - MARK_R - NAME_GAP - measure(agentName()),
  buildingShift = () => FRAME_AXIS - (exampleLeft() + HEAD + COMMIT) / 2;
function exampleShift(t, c) {
  const building = buildingShift(),
    checked =
      FRAME_AXIS - (exampleLeft() + NEW + Math.max(18 + 1.25, measure(movedName()) / 2)) / 2;
  return mix(building, checked, glideShare(t, c.changed + 0.05, building - checked, 0.8));
}
/* The example's context, the pipeline of part 04: centred by itself while it is the whole picture, at `alone` in the
 * example's frame; large at MEET_X once the second Agent is introduced, the two standing as one group, gliding there
 * on the Agent's words; then small at the top as the Agent's view builds, named as part 04 names it. Its points run
 * the way that first glide
 * carries them, from the frame's centre to its place at the right, so their clock gives its pace up to that glide's
 * and none is seen faster than a glide (632 px/s); the clock keeps what it gave up through the stages that follow, so
 * the points never jump at a cut. */
const contextName = () => word("market-data-pipeline"),
  PIPE_X = 920,
  MEET_X = L(1000, 980),
  AGENT_IN = L(0, 80);
/* The pipeline at `settle` of its way to the top from `x`, drawn with `marks`, and where its name stands: above the
 * large pipeline, sliding to its left as it settles at the top, over the pipeline as it shrinks away under it. */
function contextAt(x, settle, marks = { alpha: 0 }) {
  const m = pipelineMark(
      mix(x, PIPE_X, settle),
      mix(Y, PIPE_TOP, settle),
      mix(PIPE_LARGE, PIPE_SMALL, settle),
      marks,
    ),
    w = measure(contextName());
  return [
    mix(m.runX, m.feedX - PIPE_FEED_GAP - w / 2, settle),
    mix(m.top - NAME_GAP - PIPE_NAME_UP, PIPE_TOP, settle),
  ];
}
/* The way that times the context's settling: its name travels furthest, and fastest early on, where it leaves the
 * pipeline's top while the pipeline still shrinks under it, so the glide is timed by that stretch (pacedWay). Read
 * every 1/60 s on the timelines derived before narration, its centre moves at up to 449 px/s in either edition. */
const contextWay = () =>
  pacedWay((settle) => {
    const [x, y] = contextAt(MEET_X, settle);
    return [x, y + DROP * settle];
  });
function exampleContext(t, c, g, { settle = 1, alone = MEET_X } = {}) {
  const [x, y] = contextAt(
    mix(alone, MEET_X, glideShare(t, c.agent + 0.05, MEET_X - alone, 0.8)),
    settle,
    {
      alpha: g,
      flow:
        flowClock(t) - glideYield(t, c.agent + 0.05, MEET_X - FRAME_AXIS + buildingShift(), 0.8),
    },
  );
  nameText(contextName(), x, y, { alpha: g * named(t, c.example) });
}
/* The Agent at x with its name at its left, arriving on its words. */
function secondAgent(t, c, g, x = AX) {
  const a = g * ramp(t, c.agent - 0.3, 0.4);
  agents([[x, Y]], { alpha: a });
  nameText(agentName(), x - MARK_R - NAME_GAP, Y, {
    align: "right",
    alpha: a,
  });
  return a;
}
/* The branch as the repository holds it: four commits, and a fifth once someone else has written: `moved` draws the
 * line to it and `landed` brings the commit in. Its name hangs from `nameTop`, the row's line by default. */
function branch(t, g, { moved = 0, landed = moved, nameAlpha = g, nameTop = ROW_NAMES } = {}) {
  commitRow(BRANCH_X, STEP, Y, 4, { alpha: g, single: true });
  nameText(word("the-branch"), BRANCH_X + 1.5 * STEP, nameTop, {
    valign: "top",
    alpha: nameAlpha,
  });
  if (moved <= 0.01) return;
  stroke(
    () => {
      ctx.moveTo(HEAD + COMMIT_GAP, Y);
      ctx.lineTo(mix(HEAD + COMMIT_GAP, NEW - COMMIT_GAP, clamp(moved)), Y);
    },
    { color: P.ink, alpha: g, width: 2.5 },
  );
  commitDot(NEW, Y, { alpha: g * landed });
}
/* The plan: a document at its place between the Agent and the gate. */
const plan = (a) =>
  documentIcon(PLAN_X - PLAN[0] / 2, Y - PLAN[1] / 2, PLAN[0], PLAN[1], { alpha: a, rows: 3 });
/* 06.1 The second Agent's view: what it remembers, the branch at yesterday's commit, above it, and its dashboard, all
 * green, below it. To its right its plan, the write gate and the branch as it is, which moves on by one commit when
 * someone else may have changed things. The branch arrives before the plan and the gate, so its name hangs one gap
 * under its commits until the plan's words bring the row's taller members, and then joins the row's line. */
export function staleStage(s, t, c, g) {
  // The context settles at the top by the film's structural glide, timed by its name, which travels furthest.
  const shift = exampleShift(t, c),
    settle = glideShare(t, c.remembers + 0.05, contextWay(), 0.8);
  ctx.save();
  ctx.translate(shift, DROP * settle);
  exampleContext(t, c, g, { settle, alone: FRAME_AXIS - shift });
  const ax = mix(AX + AGENT_IN, AX, settle);
  secondAgent(t, c, g, ax);
  // What it remembers: the branch standing at yesterday's commit. Its name begins with its words rather than a beat
  // ahead, once the pipeline settling to the top has cleared the name's place.
  const mem = g * named(t, c.yesterday + 0.15);
  card(MEM_CARD_X, MEM_Y - MEM_H / 2, MEM_CARD_W, MEM_H, { alpha: mem });
  commitRow(MEM_X0, MEM_PITCH, MEM_Y, MEM_N, { alpha: mem, single: true });
  ring(MEM_END, MEM_Y, 17, { color: P.ink, alpha: mem, width: 2.5 });
  nameText(word("yesterday-s-commit"), MEM_CARD_MID, MEM_Y - MEM_H / 2 - NAME_GAP + NAME_NUDGE, {
    valign: "bottom",
    alpha: mem,
  });
  link(ax, Y - MARK_R, MEM_CARD_X, MEM_Y, { route: "vh", alpha: mem });
  // Its dashboard: three checks, all green.
  const board = g * named(t, c.dashboard);
  card(MEM_CARD_X, BOARD_Y - BOARD_H / 2, MEM_CARD_W, BOARD_H, { alpha: board });
  stroke(
    () => {
      for (let k = 0; k < 3; k++) {
        const x = BOARD_CHECK_X0 + k * BOARD_CHECK_PITCH;
        ctx.moveTo(x - 12, BOARD_Y);
        ctx.lineTo(x - 3, BOARD_Y + 10);
        ctx.lineTo(x + 14, BOARD_Y - 10);
      }
    },
    { color: P.ink, alpha: board, width: 3.5 },
  );
  // The Agent's tie to its dashboard joins on "all green", once the board and its name stand, so the link never
  // waits beside the board for a name of its own.
  link(ax, Y + MARK_R, MEM_CARD_X, BOARD_Y, { route: "vh", alpha: g * named(t, c.green) });
  termRow(
    t,
    [word("its-dashboard")],
    [c.dashboard],
    [word("all-green")],
    [c.green],
    MEM_CARD_MID,
    BOARD_Y + BOARD_H / 2 + NAME_GAP,
    { alpha: g, align: "center" },
  );
  // The plan, the write and the branch as it is, which someone else may have moved on.
  const planned = g * named(t, c.plan),
    write = g * named(t, c.write),
    real = g * named(t, c.branch),
    changed = g * named(t, c.changed);
  plan(planned);
  nameText(word("a-plan-3"), PLAN_X, ROW_NAMES, { valign: "top", alpha: planned });
  writeGate(GATE_X, Y, GATE_H, { alpha: write, color: P.ink, single: true });
  nameText(word("writing"), GATE_X, ROW_NAMES, { valign: "top", alpha: write });
  link(PLAN_X + PLAN[0] / 2, Y, GATE_X - GATE_HALF, Y, { alpha: write });
  link(GATE_X + GATE_HALF, Y, BRANCH_X - COMMIT_GAP, Y, { alpha: real });
  branch(t, real, {
    // The line to the new commit draws on at the tip pace by its own length (drawnShare).
    moved: drawnShare({ t, at: c.changed + 0.05 }, NEW - HEAD - 2 * COMMIT_GAP),
    // The new commit lands over 0.45 s as the line reaches it.
    landed: ramp(t, c.changed + 0.3, 0.45),
    nameTop: mix(
      Y + COMMIT + NAME_GAP,
      ROW_NAMES,
      glideShare(t, c.plan + 0.05, ROW_NAMES - Y - COMMIT - NAME_GAP, 0.6),
    ),
  });
  nameText(word("may-have-changed"), NEW + CHANGED_OFFSET, Y - MARK_R - NAME_GAP, {
    align: "right",
    valign: "bottom",
    alpha: changed,
  });
  ctx.restore();
}
/* 06.1 The moment of writing: the write is carried to the gate, ETHOS checks the branch again and finds it moved on,
 * so the gate stays shut and nothing is written; fresh facts run back over the gate to the plan, which is compiled
 * again. What ETHOS does is named over the middle of its look, and "moved on" under the ring it names. */
export function checkStage(s, t, c, g) {
  ctx.save();
  ctx.translate(exampleShift(t, c), DROP);
  exampleContext(t, c, g);
  secondAgent(t, c, g);
  plan(g);
  beats(t, PLAN_X, Y, 70, [c.expected, c.again], { alpha: g });
  // The plan's name gives way to "compiled again" on those words, the one leaving before the other arrives. It leaves
  // over 0.4 s, as a name arrives: over 0.25 s its ink fell from 61 levels to under 25, where a mark is no longer seen,
  // within one frame of the Chinese picture at 30 frames a second, a pop (filmkit 0.22).
  nameText(word("a-plan-3"), PLAN_X, ROW_NAMES, {
    valign: "top",
    alpha: g * (1 - ramp(t, c.again - 0.55, 0.4)),
  });
  nameText(word("compiled-again"), PLAN_X, ROW_NAMES, {
    valign: "top",
    alpha: g * named(t, c.again),
  });
  writeGate(GATE_X, Y, GATE_H, { alpha: g, color: P.ink, single: true });
  nameText(word("writing"), GATE_X, ROW_NAMES, { valign: "top", alpha: g });
  link(AX + MARK_R, Y, PLAN_X - PLAN[0] / 2, Y, { alpha: g });
  link(PLAN_X + PLAN[0] / 2, Y, GATE_X - GATE_HALF, Y, { alpha: g });
  link(GATE_X + GATE_HALF, Y, BRANCH_X - COMMIT_GAP, Y, { alpha: g });
  // The write is carried to the gate, which takes it in: it travels by the film's structural glide and enters and
  // leaves by its size.
  const p = glideShare(t, c.first1b + 0.1, GATE_X - GATE_ENTRY - PLAN_X - PLAN[0] / 2, 0.5);
  if (p > 0 && p < 1)
    dot(
      mix(PLAN_X + PLAN[0] / 2, GATE_X - GATE_ENTRY, p),
      Y,
      9 * ease(p / 0.2) * ease((1 - p) / 0.2),
      {
        color: P.ink,
        alpha: g,
      },
    );
  branch(t, g, { moved: 1 });
  // ETHOS checks again: a solid look from the gate along the branch to where the plan expected its head, since the check
  // is real and a dash marks only what is unknown, refused or stale; it draws on as every stroke's tip does, at most
  // 820 px/s.
  const look = g * named(t, c.checks);
  link(GATE_X, Y - GATE_H / 2, HEAD, Y - MARK_R, {
    route: "hv",
    alpha: look,
    upto: drawShare(t, c.checks + 0.05, Math.abs(HEAD - GATE_X) + GATE_H / 2 - MARK_R, 0.6),
  });
  nameText(word("ethos-checks-again"), (GATE_X + HEAD) / 2, Y - GATE_H / 2 - NAME_GAP, {
    valign: "bottom",
    alpha: look,
  });
  // The branch has moved on: the ring on the expected head moves to the real one as the clause begins, and reaches it
  // as the words that name the move are said, with its name.
  const moving = glideShare(t, c.movedOn + 0.05, NEW - HEAD, 0.6);
  ring(mix(HEAD, NEW, moving), Y, 18, { color: P.ink, alpha: look, width: 2.5 });
  nameText(movedName(), NEW, ROW_NAMES, {
    valign: "top",
    alpha: g * named(t, cueFrom(s, "向前推进", "moved on", c.movedOn)),
  });
  // Nothing is written: a stop at the gate.
  const stop = g * named(t, c.nothing);
  stopSign(GATE_X, Y - STOP_UP, 22, { color: P.ink, alpha: stop });
  nameText(word("nothing-is-written"), GATE_X, ROW_NAMES + STOP_NAME_DROP, {
    valign: "top",
    alpha: stop,
  });
  // Fresh facts run from the branch's real head back over the gate to the plan, drawn on at the tip pace by their own
  // length. English names them as its thought ends, too late for a way this long, so there the way sets off on the
  // clause that compiles the plan again from them, as late as lets it be whole by the quiet, its ink rising as it sets
  // off; their name keeps to its words.
  const fresh = g * named(t, c.fresh),
    freshWay = lengthOf(
      linkPoints(NEW, Y - MARK_R, PLAN_X, Y - PLAN[1] / 2, { route: "vhv", mid: FRESH_TURN_Y }),
    ),
    freshFrom = drawStart(c.fresh + 0.05, freshWay, 0.4, c.fresh + 0.05 - (c.recompile - 0.3));
  link(NEW, Y - MARK_R, PLAN_X, Y - PLAN[1] / 2, {
    route: "vhv",
    mid: FRESH_TURN_Y,
    alpha: g * ramp(t, Math.min(c.fresh, freshFrom + 0.15) - 0.15, 0.4),
    upto: drawShare(t, freshFrom, freshWay),
    flow: flowClock(t),
  });
  nameText(word("fresh-facts"), (PLAN_X + NEW) / 2, FRESH_TURN_Y - NAME_GAP + NAME_NUDGE, {
    valign: "bottom",
    alpha: fresh,
  });
  ctx.restore();
}
/* The gate and the branch of 06.2, set further left so a written commit has room: checking and writing are one step,
 * the written commit is read back to confirm what happened. */
const GX = 700,
  CARD_W = 112,
  CARD_H = 260,
  BX = 860,
  BSTEP = 60,
  GATE_OPEN = 110,
  STEP_LINK_OUT = 70,
  READBACK_UP = 30,
  READBACK_MID_Y = 330;
/* 06.2 One step, then read back: the check and the write stand in one outline, so the outline is the one step; the gate
 * lifts, a commit is written at the branch's head and its result runs back to a check. The outline is named by what it
 * holds, checking and writing, centred on it from its first word, and what the voice says of them, one step, joins
 * under that name on its own words; the branch's name shares its line under the outline, the row's tallest mark. The
 * step and the branch stand centred together, and glide left by half the written commit's reach as the gate lifts for
 * it, so they stay centred. */
export function oneStepStage(s, t, c, g) {
  const names = rowNameTop([Y + CARD_H / 2, Y + MARK_R]),
    step = [word("checking-and-writing")],
    end = BX + 5 * BSTEP,
    left = Math.min(GX - CARD_W / 2 - 1.25, GX - measure(step[0]) / 2),
    // The written commit is ringed: its ring reaches 18 px and half its stroke from its point.
    unwritten = FRAME_AXIS - (left + BX + 4 * BSTEP + COMMIT) / 2,
    written = FRAME_AXIS - (left + end + 18 + 1.25) / 2;
  ctx.save();
  ctx.translate(
    mix(unwritten, written, glideShare(t, c.afterwards + 0.05, unwritten - written, 0.6)),
    0,
  );
  card(GX - CARD_W / 2, Y - CARD_H / 2, CARD_W, CARD_H, { alpha: g, color: P.ink });
  writeGate(GX, Y, GATE_H, {
    alpha: g,
    color: P.ink,
    single: true,
    open: glideShare(t, c.afterwards + 0.05, GATE_OPEN, 0.6),
  });
  termRow(t, step, [c.first2], [word("as-one-step")], [c.oneStep], GX, names, {
    alpha: g,
    align: "center",
  });
  commitRow(BX, BSTEP, Y, 5, { alpha: g, single: true });
  link(GX + STEP_LINK_OUT, Y, BX - COMMIT_GAP, Y, { alpha: g });
  nameText(word("the-branch"), BX + 2 * BSTEP, names, { valign: "top", alpha: g });
  // The write lands as a new commit; its result is read back to a check above the step.
  const wrote = drawnShare({ t, at: c.afterwards + 0.3, least: 0.6 }, BSTEP - 2 * COMMIT_GAP);
  stroke(
    () => {
      ctx.moveTo(BX + 4 * BSTEP + COMMIT_GAP, Y);
      ctx.lineTo(mix(BX + 4 * BSTEP + COMMIT_GAP, end - COMMIT_GAP, wrote), Y);
    },
    { color: P.ink, alpha: g * ramp(wrote, 0, 0.1), width: 2.5 },
  );
  // The written commit lands over 0.45 s as the line reaches it.
  const landed = g * ramp(t, c.afterwards + 0.6, 0.45);
  commitDot(end, Y, { alpha: landed, picked: landed });
  const back = g * named(t, c.readBack);
  link(end, Y - READBACK_UP, GX, Y - CARD_H / 2, {
    route: "vhv",
    mid: READBACK_MID_Y,
    alpha: back,
    draw: { t, at: c.readBack + 0.05 },
    flow: flowClock(t),
  });
  planeState("pass", GX, READBACK_MID_Y, back * ramp(t, c.confirm - 0.15, 0.4));
  nameText(word("read-back-to-confirm"), (GX + end) / 2, READBACK_MID_Y - NAME_GAP, {
    valign: "bottom",
    alpha: back,
  });
  ctx.restore();
}
/* 06.2 Several platforms, each recorded as it is: a version is pushed to four platforms, which succeed, fail, have an
 * unknown result or are still pending, each named on its words; all four are recorded, and one joint outcome is
 * refused under the platforms. The names at the two ends of the fan share one line under the deeper end, the record;
 * until the record arrives, the version's name hangs one gap under its tag. The version and the platforms stand
 * centred together, and glide left as the record joins them, from its first frame, so the fan stands centred whole. */
/* The platforms' fan: the version's axis and the ledger's, the card's width, the four rows either side of the example's
 * row at one pitch, the tag's half width and height, the ledger's size and the gaps the links keep from its edges. */
const VX = 540,
  LX = 1420,
  PW = 330,
  PX = (VX + LX) / 2 - PW / 2,
  PLATFORM_NEAR = 55,
  PLATFORM_STEP = 110,
  PLATFORM_H = 60,
  PLATFORM_STATE_INSET = 36,
  PLATFORM_NAME_INSET = 24,
  TAG_H = 52,
  TAG_HALF_W = 60,
  FAN_NAME_BOTTOM = 65,
  LEDGER_W = 100,
  LEDGER_H = 130,
  LEDGER_LEAD = 6,
  REFUSAL_DROP = 70;
export function platformsStage(s, t, c, g) {
  // The platforms centre on the middle of the fan, between the version and the record.
  const ys = [
      Y - PLATFORM_NEAR - PLATFORM_STEP,
      Y - PLATFORM_NEAR,
      Y + PLATFORM_NEAR,
      Y + PLATFORM_NEAR + PLATFORM_STEP,
    ],
    states = ["pass", "block", "unknown", "none"],
    names = [word("succeeded"), word("failed"), word("result-is-unknown"), word("still-pending")],
    ats = [c.succeeded, c.failed, c.unknown, c.pending],
    ends = rowNameTop([Y + TAG_H / 2, Y + FAN_NAME_BOTTOM]),
    versionName = word("a-version"),
    recordName = word("all-recorded"),
    left = Math.min(VX - TAG_HALF_W - 1.25, VX - measure(versionName) / 2),
    // The tag stands alone from the cut, so it stands on the frame's centre; as the platforms arrive the fan takes
    // over, and the tag glides into its place in it while the picture's weight passes to the fan.
    centred = FRAME_AXIS - VX,
    fanned = FRAME_AXIS - (left + PX + PW + 1.25) / 2,
    whole =
      FRAME_AXIS - (left + Math.max(LX + LEDGER_W / 2 + 1.25, LX + measure(recordName) / 2)) / 2,
    opened = glideShare(t, c.several, centred - fanned),
    joined = glideShare(t, c.recorded - 0.15, fanned - whole, 0.8);
  ctx.save();
  ctx.translate(mix(mix(centred, fanned, opened), whole, joined), 0);
  const version = g * named(t, c.version);
  tagIcon(VX - TAG_HALF_W, Y, 2 * TAG_HALF_W, TAG_H, { alpha: version, color: P.ink });
  nameText(versionName, VX, mix(Y + TAG_H / 2 + NAME_GAP, ends, joined), {
    valign: "top",
    alpha: version,
  });
  // The platforms arrive together, one mark of cards and links named "several platforms"; each one's outcome then
  // stands in its card on its own words.
  const several = g * named(t, c.several);
  nameText(word("several-platforms"), PX + PW / 2, ys[0] - PLATFORM_H / 2 - NAME_GAP, {
    valign: "bottom",
    alpha: several,
  });
  linkSet(
    ys.map((y) => [VX + TAG_HALF_W, Y, PX, y, "hvh"]),
    { alpha: several, draw: { t, at: c.several + 0.05 } },
  );
  stroke(() => ys.forEach((y) => ctx.roundRect(PX, y - PLATFORM_H / 2, PW, PLATFORM_H, 12)), {
    color: P.line,
    alpha: several,
    width: 2.5,
  });
  ats.forEach((at, i) => {
    const on = g * ramp(t, at - 0.15, 0.4);
    if (states[i] === "block")
      stopSign(PX + PW - PLATFORM_STATE_INSET, ys[i], 15, { color: P.ink, alpha: on });
    else planeState(states[i], PX + PW - PLATFORM_STATE_INSET, ys[i], on);
    nameText(names[i], PX + PLATFORM_NAME_INSET, ys[i], {
      align: "left",
      alpha: g * listIn(t, ats, i),
      set: "platforms",
    });
  });
  // All recorded as they are: each platform's outcome runs into the record.
  const kept = g * named(t, c.recorded);
  linkSet(
    ys.map((y) => [PX + PW, y, LX - LEDGER_W / 2 - LEDGER_LEAD, Y, "hvh"]),
    { alpha: kept, draw: { t, at: c.recorded + 0.05 }, flow: flowClock(t) },
  );
  ledger(LX, Y, LEDGER_W, LEDGER_H, { alpha: kept });
  nameText(recordName, LX, ends, { valign: "top", alpha: kept });
  rejectedName(
    word("all-succeed-or-fail-together"),
    PX + PW / 2,
    ys[3] + PLATFORM_H / 2 + REFUSAL_DROP,
    {
      alpha: g * named(t, c.together),
      mark: ramp(t, c.together + 0.35, 0.35),
    },
  );
  ctx.restore();
}
