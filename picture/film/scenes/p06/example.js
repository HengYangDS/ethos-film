/* Part 06 opening (06.1-06.2), back in the made-up example. A second Agent remembers the branch at yesterday's commit
 * and its dashboard is all green; between compiling a plan and writing, someone else may have changed things. At the
 * write, ETHOS checks again: the branch has moved on, so nothing is written and the plan is compiled again from fresh
 * facts. Checking and writing are one step and the result is read back; a version pushed to several platforms has each
 * platform's outcome recorded as it is, never one joint state. */

import { ctx } from "../../canvas.js";
import { pipelineMark } from "../../drawing/examples.js";
import { commitRow } from "../../drawing/history.js";
import { flowClock, link, linkPoints } from "../../drawing/links.js";
import { writeGate } from "../../drawing/lanes.js";
import { dot, drawnShare, lengthOf, measure, ring, stroke } from "../../drawing/strokes.js";
import { documentIcon, stopSign } from "../../drawing/symbols.js";
import { commitDot, ledger, tagIcon } from "../../drawing/workspace.js";
import { beats, listIn, named } from "../../naming/lists.js";
import { NAME_GAP, nameText, rejectedName, termRow } from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { P } from "../../palette.js";
import { L } from "../../timeline.js";
import { cueFrom } from "../../timing/cues.js";
import { clamp, ease, mix, ramp } from "../../timing/easing.js";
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
  HEAD = BRANCH_X + 3 * STEP,
  NEW = HEAD + STEP,
  ROW_NAMES = rowNameTop([Y + 60, Y + 75, Y + 22]),
  // A commit's disc and rim reach this far either side of its point.
  COMMIT = 10.5;
/* Once the context settles at the top, the example stands this much lower, so its picture, from the context to the
 * dashboard under the row, is balanced on the content centre. */
const DROP = 60;
const agentName = () => L("另一个 Agent", "A second Agent"),
  movedName = () => L("向前推进", "Moved on");

/* The example stands centred on what it shows, as one group. Its left edge is the second Agent's name; its right edge
 * is the branch while the Agent's view builds, then the branch's real head and what is said of it once someone else
 * may have changed things, through the check at the write, which ends on the ring at that head and its name. The group
 * glides to its second place from just after "may have changed things". */
const exampleLeft = () => AX - 22 - NAME_GAP - measure(agentName()),
  buildingShift = () => 960 - (exampleLeft() + HEAD + COMMIT) / 2;
function exampleShift(t, c) {
  const building = buildingShift(),
    checked = 960 - (exampleLeft() + NEW + Math.max(18 + 1.25, measure(movedName()) / 2)) / 2;
  return mix(building, checked, glideShare(t, c.changed + 0.05, building - checked, 0.8));
}

/* The example's context, the pipeline of part 04: centred by itself while it is the whole picture, at `alone` in the
 * example's frame; large at MEET_X once the second Agent is introduced, the two standing as one group, gliding there
 * on the Agent's words; then small at the top as the Agent's view builds, named as part 04 names it. Its points run
 * the way that first glide
 * carries them, from the frame's centre to its place at the right, so their clock gives its pace up to that glide's
 * and none is seen faster than a glide (632 px/s); the clock keeps what it gave up through the stages that follow, so
 * the points never jump at a cut. */
const contextName = () => L("行情数据管线", "Market-data pipeline"),
  // Where the pipeline stands once it has settled: left of the gate, over the plan it feeds, so the picture's weight
  // stands on the frame's centre while the branch, which the Agent must meet, holds the right.
  PIPE_X = 920,
  // Where the large pipeline stands while it and the second Agent are the whole picture, and how much nearer it the
  // Agent stands then than in the row: the two stand as one group, its box and its weight both near the frame's
  // centre; the Agent glides out to its place in the row as the pipeline settles at the top. The English name of the
  // Agent is wider, so in English the two stand nearer; in Chinese they are near enough at the row's places.
  MEET_X = L(1000, 980),
  AGENT_IN = L(0, 80);
/* The pipeline at `settle` of its way to the top from `x`, drawn with `marks`, and where its name stands: above the
 * large pipeline, sliding to its left as it settles at the top, over the pipeline as it shrinks away under it. */
function contextAt(x, settle, marks = { alpha: 0 }) {
  const m = pipelineMark(mix(x, PIPE_X, settle), mix(Y, 222, settle), mix(700, 400, settle), marks),
    w = measure(contextName());
  return [mix(m.runX, m.feedX - 46 - w / 2, settle), mix(m.top - NAME_GAP - 15, 222, settle)];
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
      flow: flowClock(t) - glideYield(t, c.agent + 0.05, MEET_X - 960 + buildingShift(), 0.8),
    },
  );
  nameText(contextName(), x, y, { alpha: g * named(t, c.example) });
}
/* The Agent at x with its name at its left, arriving on its words. */
function secondAgent(t, c, g, x = AX) {
  const a = g * ramp(t, c.agent - 0.3, 0.4);
  agents([[x, Y]], { alpha: a });
  nameText(agentName(), x - 22 - NAME_GAP, Y, {
    align: "right",
    alpha: a,
  });
  return a;
}
/* The branch as the repository holds it: four commits, and a fifth once someone else has written: `moved` draws the
 * line to it and `landed` brings the commit in. Its name hangs from `nameTop`, the row's line by default. */
function branch(t, g, { moved = 0, landed = moved, nameAlpha = g, nameTop = ROW_NAMES } = {}) {
  commitRow(BRANCH_X, STEP, Y, 4, { alpha: g, single: true });
  nameText(L("分支", "The branch"), BRANCH_X + 1.5 * STEP, nameTop, {
    valign: "top",
    alpha: nameAlpha,
  });
  if (moved <= 0.01) return;
  stroke(
    () => {
      ctx.moveTo(HEAD + 9, Y);
      ctx.lineTo(mix(HEAD + 9, NEW - 9, clamp(moved)), Y);
    },
    { color: P.ink, alpha: g, width: 2.5 },
  );
  commitDot(NEW, Y, { alpha: g * landed });
}
/* The plan: a document at its place between the Agent and the gate. */
const plan = (a) => documentIcon(PLAN_X - 48, Y - 60, 96, 120, { alpha: a, rows: 3 });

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
  exampleContext(t, c, g, { settle, alone: 960 - shift });
  const ax = mix(AX + AGENT_IN, AX, settle);
  secondAgent(t, c, g, ax);
  // What it remembers: the branch standing at yesterday's commit. Its name begins with its words rather than a beat
  // ahead, once the pipeline settling to the top has cleared the name's place.
  const mem = g * named(t, c.yesterday + 0.15);
  const MY = Y - 118;
  card(560, MY - 32, 210, 64, { alpha: mem });
  commitRow(596, 70, MY, 3, { alpha: mem, single: true });
  ring(736, MY, 17, { color: P.ink, alpha: mem, width: 2.5 });
  nameText(L("昨天那次提交", "Yesterday's commit"), 665, MY - 32 - NAME_GAP + 6, {
    valign: "bottom",
    alpha: mem,
  });
  link(ax, Y - 22, 560, MY, { route: "vh", alpha: mem });
  // Its dashboard: three checks, all green.
  const board = g * named(t, c.dashboard);
  const DY = Y + 122;
  card(560, DY - 36, 210, 72, { alpha: board });
  stroke(
    () => {
      for (let k = 0; k < 3; k++) {
        const x = 610 + k * 55;
        ctx.moveTo(x - 12, DY);
        ctx.lineTo(x - 3, DY + 10);
        ctx.lineTo(x + 14, DY - 10);
      }
    },
    { color: P.ink, alpha: board, width: 3.5 },
  );
  // The Agent's tie to its dashboard joins on "all green", once the board and its name stand, so the link never
  // waits beside the board for a name of its own.
  link(ax, Y + 22, 560, DY, { route: "vh", alpha: g * named(t, c.green) });
  termRow(
    t,
    L(["看板"], ["Its dashboard"]),
    [c.dashboard],
    L(["一片绿灯"], ["all green"]),
    [c.green],
    665,
    DY + 36 + NAME_GAP,
    { alpha: g, align: "center" },
  );
  // The plan, the write and the branch as it is, which someone else may have moved on.
  const planned = g * named(t, c.plan),
    write = g * named(t, c.write),
    real = g * named(t, c.branch),
    changed = g * named(t, c.changed);
  plan(planned);
  nameText(L("编译计划", "A plan"), PLAN_X, ROW_NAMES, { valign: "top", alpha: planned });
  writeGate(GATE_X, Y, 150, { alpha: write, color: P.ink, single: true });
  nameText(L("写入", "Writing"), GATE_X, ROW_NAMES, { valign: "top", alpha: write });
  link(PLAN_X + 48, Y, GATE_X - 30, Y, { alpha: write });
  link(GATE_X + 30, Y, BRANCH_X - 9, Y, { alpha: real });
  branch(t, real, {
    // The line to the new commit draws on at the tip pace by its own length (drawnShare).
    moved: drawnShare({ t, at: c.changed + 0.05 }, NEW - HEAD - 18),
    // The new commit lands over 0.45 s as the line reaches it.
    landed: ramp(t, c.changed + 0.3, 0.45),
    nameTop: mix(
      Y + COMMIT + NAME_GAP,
      ROW_NAMES,
      glideShare(t, c.plan + 0.05, ROW_NAMES - Y - COMMIT - NAME_GAP, 0.6),
    ),
  });
  nameText(L("别人可能已经改过了", "May have changed"), NEW + 20, Y - 22 - NAME_GAP, {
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
  nameText(L("编译计划", "A plan"), PLAN_X, ROW_NAMES, {
    valign: "top",
    alpha: g * (1 - ramp(t, c.again - 0.55, 0.4)),
  });
  nameText(L("重新编译", "Compiled again"), PLAN_X, ROW_NAMES, {
    valign: "top",
    alpha: g * named(t, c.again),
  });
  writeGate(GATE_X, Y, 150, { alpha: g, color: P.ink, single: true });
  nameText(L("写入", "Writing"), GATE_X, ROW_NAMES, { valign: "top", alpha: g });
  link(AX + 22, Y, PLAN_X - 48, Y, { alpha: g });
  link(PLAN_X + 48, Y, GATE_X - 30, Y, { alpha: g });
  link(GATE_X + 30, Y, BRANCH_X - 9, Y, { alpha: g });
  // The write is carried to the gate, which takes it in: it travels by the film's structural glide and enters and
  // leaves by its size.
  const p = glideShare(t, c.first1b + 0.1, GATE_X - 36 - PLAN_X - 48, 0.5);
  if (p > 0 && p < 1)
    dot(mix(PLAN_X + 48, GATE_X - 36, p), Y, 9 * ease(p / 0.2) * ease((1 - p) / 0.2), {
      color: P.ink,
      alpha: g,
    });
  branch(t, g, { moved: 1 });
  // ETHOS checks again: a solid look from the gate along the branch to where the plan expected its head, since the check
  // is real and a dash marks only what is unknown, refused or stale; it draws on as every stroke's tip does, at most
  // 820 px/s.
  const look = g * named(t, c.checks);
  link(GATE_X, Y - 75, HEAD, Y - 22, {
    route: "hv",
    alpha: look,
    upto: drawShare(t, c.checks + 0.05, Math.abs(HEAD - GATE_X) + 53, 0.6),
  });
  nameText(L("ETHOS 又核对了一遍", "ETHOS checks again"), (GATE_X + HEAD) / 2, Y - 75 - NAME_GAP, {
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
  stopSign(GATE_X, Y - 6, 22, { color: P.ink, alpha: stop });
  nameText(L("什么都不写", "Nothing is written"), GATE_X, ROW_NAMES + 46, {
    valign: "top",
    alpha: stop,
  });
  // Fresh facts run from the branch's real head back over the gate to the plan, drawn on at the tip pace by their own
  // length. English names them as its thought ends, too late for a way this long, so there the way sets off on the
  // clause that compiles the plan again from them, as late as lets it be whole by the quiet, its ink rising as it sets
  // off; their name keeps to its words.
  const fresh = g * named(t, c.fresh),
    freshWay = lengthOf(linkPoints(NEW, Y - 22, PLAN_X, Y - 60, { route: "vhv", mid: 340 })),
    freshFrom = drawStart(c.fresh + 0.05, freshWay, 0.4, c.fresh + 0.05 - (c.recompile - 0.3));
  link(NEW, Y - 22, PLAN_X, Y - 60, {
    route: "vhv",
    mid: 340,
    alpha: g * ramp(t, Math.min(c.fresh, freshFrom + 0.15) - 0.15, 0.4),
    upto: drawShare(t, freshFrom, freshWay),
    flow: flowClock(t),
  });
  nameText(L("刚观察到的事实", "Fresh facts"), (PLAN_X + NEW) / 2, 340 - NAME_GAP + 6, {
    valign: "bottom",
    alpha: fresh,
  });
  ctx.restore();
}

/* The gate and the branch of 06.2, set further left so a written commit has room: checking and writing are one step,
 * the written commit is read back to confirm what happened. */
const GX = 700,
  // The outline holds the gate narrow, so its ink does not outweigh the branch the step is read back from, and tall,
  // 55 px clear of the gate above and below, so the step and the branch together cover a tenth of the content band.
  CARD_W = 112,
  CARD_H = 260,
  BX = 860,
  // The commits stand 60 px apart: the branch is thin ink, and further apart it ran so far right that the stage's
  // weight followed its tail rather than the step the stage is about.
  BSTEP = 60;
/* 06.2 One step, then read back: the check and the write stand in one outline, so the outline is the one step; the gate
 * lifts, a commit is written at the branch's head and its result runs back to a check. The outline is named by what it
 * holds, checking and writing, centred on it from its first word, and what the voice says of them, one step, joins
 * under that name on its own words; the branch's name shares its line under the outline, the row's tallest mark. The
 * step and the branch stand centred together, and glide left by half the written commit's reach as the gate lifts for
 * it, so they stay centred. */
export function oneStepStage(s, t, c, g) {
  const names = rowNameTop([Y + CARD_H / 2, Y + 22]),
    step = L(["核对和写入"], ["Checking and writing"]),
    end = BX + 5 * BSTEP,
    left = Math.min(GX - CARD_W / 2 - 1.25, GX - measure(step[0]) / 2),
    // The written commit is ringed: its ring reaches 18 px and half its stroke from its point.
    unwritten = 960 - (left + BX + 4 * BSTEP + COMMIT) / 2,
    written = 960 - (left + end + 18 + 1.25) / 2;
  ctx.save();
  ctx.translate(
    mix(unwritten, written, glideShare(t, c.afterwards + 0.05, unwritten - written, 0.6)),
    0,
  );
  card(GX - CARD_W / 2, Y - CARD_H / 2, CARD_W, CARD_H, { alpha: g, color: P.ink });
  writeGate(GX, Y, 150, {
    alpha: g,
    color: P.ink,
    single: true,
    open: glideShare(t, c.afterwards + 0.05, 110, 0.6),
  });
  termRow(t, step, [c.first2], L(["一步完成"], ["as one step"]), [c.oneStep], GX, names, {
    alpha: g,
    align: "center",
  });
  commitRow(BX, BSTEP, Y, 5, { alpha: g, single: true });
  link(GX + 70, Y, BX - 9, Y, { alpha: g });
  nameText(L("分支", "The branch"), BX + 2 * BSTEP, names, { valign: "top", alpha: g });
  // The write lands as a new commit; its result is read back to a check above the step.
  const wrote = drawnShare({ t, at: c.afterwards + 0.3, least: 0.6 }, BSTEP - 18);
  stroke(
    () => {
      ctx.moveTo(BX + 4 * BSTEP + 9, Y);
      ctx.lineTo(mix(BX + 4 * BSTEP + 9, end - 9, wrote), Y);
    },
    { color: P.ink, alpha: g * ramp(wrote, 0, 0.1), width: 2.5 },
  );
  // The written commit lands over 0.45 s as the line reaches it.
  const landed = g * ramp(t, c.afterwards + 0.6, 0.45);
  commitDot(end, Y, { alpha: landed, picked: landed });
  const back = g * named(t, c.readBack);
  link(end, Y - 30, GX, Y - CARD_H / 2, {
    route: "vhv",
    mid: 330,
    alpha: back,
    draw: { t, at: c.readBack + 0.05 },
    flow: flowClock(t),
  });
  planeState("pass", GX, 330, back * ramp(t, c.confirm - 0.15, 0.4));
  nameText(L("读回来确认", "Read back to confirm"), (GX + end) / 2, 330 - NAME_GAP, {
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
export function platformsStage(s, t, c, g) {
  // The platforms centre on the middle of the fan, between the version and the record.
  const VX = 540,
    LX = 1420,
    PW = 330,
    PX = (VX + LX) / 2 - PW / 2,
    // The four platforms fan out evenly about the example's axis.
    ys = [Y - 165, Y - 55, Y + 55, Y + 165],
    states = ["pass", "block", "unknown", "none"],
    names = L(
      ["成功", "失败", "结果未知", "还没推送"],
      ["Succeeded", "Failed", "Result is unknown", "Still pending"],
    ),
    ats = [c.succeeded, c.failed, c.unknown, c.pending],
    ends = rowNameTop([Y + 26, Y + 65]),
    versionName = L("一个版本", "A version"),
    recordName = L("照实记下", "All recorded"),
    left = Math.min(VX - 60 - 1.25, VX - measure(versionName) / 2),
    // The tag stands alone from the cut, so it stands on the frame's centre; as the platforms arrive the fan takes
    // over, and the tag glides into its place in it while the picture's weight passes to the fan.
    centred = 960 - VX,
    fanned = 960 - (left + PX + PW + 1.25) / 2,
    whole = 960 - (left + Math.max(LX + 50 + 1.25, LX + measure(recordName) / 2)) / 2,
    opened = glideShare(t, c.several, centred - fanned),
    joined = glideShare(t, c.recorded - 0.15, fanned - whole, 0.8);
  ctx.save();
  ctx.translate(mix(mix(centred, fanned, opened), whole, joined), 0);
  const version = g * named(t, c.version);
  tagIcon(VX - 60, Y, 120, 52, { alpha: version, color: P.ink });
  nameText(versionName, VX, mix(Y + 26 + NAME_GAP, ends, joined), {
    valign: "top",
    alpha: version,
  });
  // The platforms arrive together, one mark of cards and links named "several platforms"; each one's outcome then
  // stands in its card on its own words.
  const several = g * named(t, c.several);
  nameText(L("几个平台", "Several platforms"), PX + PW / 2, ys[0] - 30 - NAME_GAP, {
    valign: "bottom",
    alpha: several,
  });
  linkSet(
    ys.map((y) => [VX + 60, Y, PX, y, "hvh"]),
    { alpha: several, draw: { t, at: c.several + 0.05 } },
  );
  stroke(() => ys.forEach((y) => ctx.roundRect(PX, y - 30, PW, 60, 12)), {
    color: P.line,
    alpha: several,
    width: 2.5,
  });
  ats.forEach((at, i) => {
    const on = g * ramp(t, at - 0.15, 0.4);
    if (states[i] === "block") stopSign(PX + PW - 36, ys[i], 15, { color: P.ink, alpha: on });
    else planeState(states[i], PX + PW - 36, ys[i], on);
    nameText(names[i], PX + 24, ys[i], {
      align: "left",
      alpha: g * listIn(t, ats, i),
      set: "platforms",
    });
  });
  // All recorded as they are: each platform's outcome runs into the record.
  const kept = g * named(t, c.recorded);
  linkSet(
    ys.map((y) => [PX + PW, y, LX - 56, Y, "hvh"]),
    { alpha: kept, draw: { t, at: c.recorded + 0.05 }, flow: flowClock(t) },
  );
  ledger(LX, Y, 100, 130, { alpha: kept });
  nameText(recordName, LX, ends, { valign: "top", alpha: kept });
  rejectedName(
    L("要么都成功，要么都失败", "All succeed or fail together"),
    PX + PW / 2,
    ys[3] + 30 + 70,
    {
      alpha: g * named(t, c.together),
      mark: ramp(t, c.together + 0.35, 0.35),
    },
  );
  ctx.restore();
}
