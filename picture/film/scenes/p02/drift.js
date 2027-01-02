/* 02.2-02.3 Meaning drifts: one person once carried the work from start to finish; now a request passes many hands,
 * each handoff replaces the words with a summary, constraints and benefits drop out, and a well-formed specification
 * can still aim at the wrong goal. Each stage stands under the index at the top of the frame. */

import { ctx } from "filmkit/canvas.js";
import { flowAlong, flowClock, link } from "../../drawing/links.js";
import { box, dashed, dot, line, stroke } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { agent, check, cross, person, token } from "../../drawing/symbols.js";
import { en, L } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { beats, listIn, listLevel } from "../../naming/lists.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameText, termRow } from "../../naming/names.js";
import { railNames, rowNameTop } from "../../naming/placement.js";
import { FRAME_AXIS, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { ramp } from "filmkit/timing/easing.js";
import { glideShare, glideSteps } from "../../timing/pauses.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";
/* The module's layout. The rail of a request's handoffs, shared by its two stages: the request at its start, three
 * handlers standing over it (a person, an Agent and a person, `heads` their tops and `ys` their anchors; at this size a
 * figure's head and shoulders read as one) and its end, the five stations at one pitch about the frame's axis. The
 * pitch leaves the English "What must not be done", which no line break can split, room on one line between its
 * neighbours' names, a gap of 1.7 times the names' size or more on each side: at a pitch of 280 px it stood 36 px from
 * "Any constraint", 1.24 times. Each handler lights inside a ring of BEAT_R px centred on its `beatYs` entry. */
const RAIL_PITCH = 295,
  RAIL_TICK = 10,
  BEAT_R = 46,
  RAIL = {
    y: 690,
    x0: 370,
    x1: 1550,
    xs: [FRAME_AXIS - RAIL_PITCH, FRAME_AXIS, FRAME_AXIS + RAIL_PITCH],
    ys: [640, 646, 640],
    beatYs: [634, 646, 634],
    heads: [604, 624, 604],
  };
/* The request: a document whose foot stands on the rail's start; the delivery: a sheet standing on the rail's end,
 * the thing the chain hands over. The two ends carry a document each so that the rail's mass stands on the centre at
 * every instant of the journey between them: with the request alone at the left and a target point at the right, the
 * picture gate read the rail's frame 167 px left of x 960 on 14 December. A sheet's foot stands SHEET_CLEARANCE px
 * above the rail, or above the handler whose summary it is.
 * The delivery stands 14 px wider, the one measure by which it differs: the seat check reads two sheets of one kind
 * and size that do not touch as a list, each owing a name while it stands, and English says "delivery" last. The two
 * names share one baseline because the two sheets share their height, and the width shows at 1100 px apart. */
const DOC_W = 72,
  DOC_H = 96,
  DEL_W = 86,
  SHEET_CLEARANCE = 4,
  DOC_TOP = RAIL.y - SHEET_CLEARANCE - DOC_H;
/* 02.2 The person and its work stand on the middle of the track, SPAN px either side of the frame's axis when the span
 * is whole, its ends ticked SPAN_TICK px up and down. The person stands still: walking the track carried the person,
 * its sheet, its two names and the story over its head to one side of the frame while the track's other half ran on,
 * which the picture gate read as the frame's mass standing 122 px left of centre on 14 December; a span drawn out
 * from the centre leaves the frame balanced at every instant of the walk. The work's sheet stands WORK_DX right of
 * the person with its top at WORK_TOP, where the story's pointer ends; the two names flank the person at
 * PERSON_NAME_DX and WORK_NAME_DX. The story is a STORY_W by STORY_H box at STORY_Y whose rows stand STORY_ROW apart
 * from STORY_ROW_DX inside it and run up to STORY_ROW_W long. */
const PERSON_Y = 700,
  SPAN = 440,
  SPAN_TICK = 12,
  FIGURE_Y = 662,
  WORK_DX = 30,
  WORK_TOP = 610,
  WORK_W = 44,
  WORK_H = 56,
  PERSON_NAME_DX = 40,
  PERSON_NAME_Y = 640,
  WORK_NAME_DX = 74,
  WORK_NAME_Y = 638,
  STORY_Y = 515,
  STORY_W = 200,
  STORY_H = 76,
  STORY_ROW_DX = 70,
  STORY_ROW_W = 140,
  STORY_ROW = 18;
/* 02.3 The summaries stand SUMMARY_W wide, each shorter than the one before, on its handler's head; what drops out
 * stands under the rail LOST_DY below it, LOST_HALF either side of its station, with its name one gap under it. The
 * point that runs along the rail sets off FLOW_FROM px in from its start and stops FLOW_TO px short of its end. */
const SUMMARY_W = [56, 48, 40],
  FLOW_FROM = 44,
  FLOW_TO = 20,
  LOST_DY = 34,
  LOST_HALF = 44;
/* 02.3 The aim and its two ends stand 30 px below the band's middle-and-a-half: with the docked index in the box from
 * y 120, the still panel read 53.4 px high for 2.37 s (16 December), and the names' second line is what reaches
 * lowest. The specification is a SPEC_W by SPEC_H sheet centred on SPEC_X and GOAL_Y with its check on the lower
 * corner; the aim stops AIM_STOP px short of the goal's rings at GOAL_X, and the cross stands GOAL_CROSS up and right
 * of them. Both names wrap at NAME_W. */
const SPEC_X = 750,
  SPEC_W = 140,
  SPEC_H = 180,
  GOAL_Y = 610,
  GOAL_X = 1280,
  SPEC_CHECK_R = 22,
  SPEC_SIDE_Y = 58,
  AIM_STOP = 58,
  GOAL_CROSS = 84,
  NAME_W = 400;
/* Documents drawn as one mark: their outlines and folds one stroke and their rows another, so a set of copies reads as
 * one thing and a sheet's rows as its own lines rather than a list of marks to name. Sheets are outlines without a
 * fill, as every panel of the film is. Each document is [x, y, w, h, rows], its top-left corner first. */
export function papers(list, alpha = 1) {
  if (alpha < 0.01 || !list.length) return;
  const sheet = ([x, y, w, h]) => {
    const c = Math.min(22, w * 0.2);
    ctx.moveTo(x, y);
    ctx.lineTo(x + w - c, y);
    ctx.lineTo(x + w, y + c);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
  };
  stroke(
    () =>
      list.forEach((v) => {
        sheet(v);
        const [x, y, w] = v,
          c = Math.min(22, w * 0.2);
        ctx.moveTo(x + w - c, y);
        ctx.lineTo(x + w - c, y + c);
        ctx.lineTo(x + w, y + c);
      }),
    { color: P.ink, alpha, width: 2 },
  );
  stroke(
    () =>
      list.forEach(([x, y, w, h, rows]) => {
        for (let i = 0; i < rows; i++) {
          const ry = y + h * (0.3 + (i * 0.55) / Math.max(1, rows));
          ctx.moveTo(x + w * 0.14, ry);
          ctx.lineTo(x + w * (i % 2 ? 0.62 : 0.82), ry);
        }
      }),
    { color: P.muted, alpha: alpha * 0.8, width: 2 },
  );
}
export const paper = (x, y, w, h, { alpha = 1, rows = 3 } = {}) =>
  papers([[x, y, w, h, rows]], alpha);
/* The rail of a request's handoffs with its end ticks, one stroke. Six pixels, as the index's spine: the smallest
 * stroke that lights a second row of the picture gate's cells, so the rail carries the weight across the frame that
 * the gate reads as the picture's mass. */
function railLine(alpha) {
  const { y, x0, x1 } = RAIL;
  stroke(
    () => {
      ctx.moveTo(x0, y);
      ctx.lineTo(x1, y);
      [x0, x1].forEach((x) => {
        ctx.moveTo(x, y - RAIL_TICK);
        ctx.lineTo(x, y + RAIL_TICK);
      });
    },
    { color: P.line, alpha, width: 6 },
  );
}
function handlers(seen) {
  const { xs, ys } = RAIL;
  person(xs[0], ys[0], { size: 1.1, alpha: seen[0] });
  agent(xs[1], ys[1], { alpha: seen[1] });
  person(xs[2], ys[2], { size: 1.1, alpha: seen[2] });
}
const requestDoc = (alpha) => paper(RAIL.x0 - DOC_W / 2, DOC_TOP, DOC_W, DOC_H, { alpha, rows: 4 });
const deliveredDoc = (alpha) =>
  paper(RAIL.x1 - DEL_W / 2, DOC_TOP, DEL_W, DOC_H, { alpha, rows: 4 });
function railEnd(alpha) {
  ring(RAIL.x1, RAIL.y, 14, { color: P.ink, alpha, width: 2.5 });
  dot(RAIL.x1, RAIL.y, 5, { color: P.ink, alpha });
}
/* 02.2 One person carried a piece of work from start to finish: the person and its work stand on the middle of the
 * track, and on the words that say so the track's ink reaches out to both ends, the span opening around the one who
 * covers it; the whole story stands over the person's head, in that one head. */
export function stagePerson(t, a, c) {
  if (a <= 0) return;
  const Y = PERSON_Y,
    X = FRAME_AXIS,
    reach = glideShare(t, c.span - 0.05, SPAN, 3),
    ends = [X - SPAN * reach, X + SPAN * reach],
    work = a * ramp(t, c.work - 0.15, 0.4),
    // The person stands on the stage's own cut as well as on its name: where the first word names the work (Chinese), the cut brings the whole figure, so the incoming stage clears the firm-ink share of a stage cut.
    who = a * ramp(t, Math.min(c.person, c.pCut) - 0.15, 0.4);
  // The track and its two end ticks are one stroke; its ink runs over it to each end as the span is drawn.
  stroke(
    () => {
      ctx.moveTo(X - SPAN, Y);
      ctx.lineTo(X + SPAN, Y);
      ends.forEach((x) => {
        ctx.moveTo(x, Y - SPAN_TICK);
        ctx.lineTo(x, Y + SPAN_TICK);
      });
    },
    { color: P.line, alpha: a, width: 2.5 },
  );
  line(ends[0], Y, ends[1], Y, { color: P.ink, alpha: a * ramp(t, c.span - 0.15, 0.4), width: 3 });
  person(X, FIGURE_Y, { size: 1.5, alpha: who });
  paper(X + WORK_DX, WORK_TOP, WORK_W, WORK_H, { alpha: work, rows: 3 });
  nameText(word("one-person"), X - PERSON_NAME_DX - NAME_GAP, PERSON_NAME_Y, {
    align: "right",
    alpha: a * named(t, c.person),
  });
  nameText(word("a-piece-of-work"), X + WORK_NAME_DX + NAME_GAP, WORK_NAME_Y, {
    align: "left",
    alpha: a * named(t, c.work),
  });
  nameText(word("start-to-finish"), X, Y + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, c.span),
  });
  // The whole story: a thought over the person's head, its rows the work's context.
  const story = a * ramp(t, c.story - 0.15, 0.4),
    BY = STORY_Y;
  if (story > 0.01) {
    box(X - STORY_W / 2, BY - STORY_H / 2, STORY_W, STORY_H, {
      stroke: P.ink,
      alpha: story,
      radius: 18,
      width: 2.5,
    });
    line(X, BY + STORY_H / 2, X, WORK_TOP, { color: P.ink, alpha: story, width: 2.5 });
    stroke(
      () =>
        [0.8, 0.55, 0.7].forEach((w, k) => {
          ctx.moveTo(X - STORY_ROW_DX, BY + (k - 1) * STORY_ROW);
          ctx.lineTo(X - STORY_ROW_DX + STORY_ROW_W * w, BY + (k - 1) * STORY_ROW);
        }),
      { color: P.muted, alpha: story * 0.8, width: 2 },
    );
  }
  nameText(word("the-whole-story"), X, BY - STORY_H / 2 - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.story),
  });
}
/* 02.2 Now a request passes through interpretation, retelling and handoffs on its way to delivery: the request at the
 * rail's start, each station's handler arriving on its words and the request's point moving on to it, the rail's end
 * named on its words; the people and the Agent among the handlers light as they are named. */
export function stageRail(t, a, c) {
  if (a <= 0) return;
  const { y, x0, x1, xs } = RAIL,
    stations = [c.st1, c.st2, c.st3];
  railLine(a);
  requestDoc(a);
  // The request and the delivery are named over their own sheets, as the summaries stage names the request it keeps:
  // hanging under the rail, a name stands nearer the rail than the document it names, and the seat check gave it to
  // the rail (16 December: the request waited 2.67 s for a name and the delivery 0.93). The delivery stands on its own
  // words, as every part of the picture does.
  nameText(word("a-request"), x0, DOC_TOP - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.rCut),
  });
  // English names delivery last, and with the sheet standing only on its word the request alone read 147 px left for
  // 2.5 s (16 December). The sheet stands from the cut, keeping the rail's mass on the centre while the request
  // travels, and takes its name on its own word.
  const came = a * ramp(t, c.delivery - 0.15, 0.4);
  deliveredDoc(a);
  nameText(word("delivery"), x1, DOC_TOP - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.delivery),
  });
  railEnd(came);
  // The stations, named in the order they are said.
  const order = [...stations].sort((p, q) => p - q);
  railNames([word("interpretation"), word("retelling"), word("handoffs")], xs, y, {
    gap: NAME_GAP,
    alpha: (i) => a * listIn(t, order, order.indexOf(stations[i])),
    set: "stations",
  });
  const seen = stations.map((at) => a * ramp(t, at - 0.15, 0.4));
  handlers(seen);
  beats(t, xs[0], RAIL.beatYs[0], BEAT_R, [c.people], { alpha: seen[0] });
  beats(t, xs[2], RAIL.beatYs[2], BEAT_R, [c.people], { alpha: seen[2] });
  beats(t, xs[1], RAIL.beatYs[1], BEAT_R, [c.agents], { alpha: seen[1] });
  // The request's point moves on to each station on its words, and to the end once it has passed them all, each step
  // by the film's structural glide.
  const stops = [...xs, x1],
    steps = [...stations, en ? c.delivery : c.people],
    px = glideSteps(
      t,
      x0,
      steps.map((at, i) => [at, stops[i]]),
      0.5,
    );
  token(px, y, { r: 9, alpha: a });
}
/* 02.3 At every handoff a summary takes the place of the words before it: on each handler a shorter copy than the
 * last, the original at the start. What drops out stands under the rail as it is named, in the order it is said: a
 * constraint never written down, which turns to an outline as its session ends, a constraint on what must not be done,
 * the benefit. English names the first by its noun, the constraint, with "never written down" joining under it on its
 * words. The names over the rail, the original's and the summaries', hang on one baseline one gap over the row's
 * tallest mark, the first summary. */
export function stageSummaries(t, a, c) {
  if (a <= 0) return;
  const { y, x0, x1, xs, heads } = RAIL;
  // The summaries: each shorter than the one before, standing on its handler's head, all one mark with what holds
  // them, named by the words that say a summary takes the place. The document the chain hands over stands whole at
  // the rail's end: the words shrink on the way through, and what comes out still reads as a complete document.
  const sheets = xs
      .map((x, i) => [x, SUMMARY_W[i], SUMMARY_W.length - i, heads[i] - SHEET_CLEARANCE])
      .map(([x, w, rows, foot]) => [x - w / 2, foot - w * 1.27, w, w * 1.27, rows]),
    above = Math.min(DOC_TOP, ...sheets.map(([, top]) => top)) - NAME_GAP;
  // The original's name stands over the request's sheet: the request is what was said, and the name hangs over it.
  const original = word("the-words-before-it");
  railLine(a);
  requestDoc(a);
  railEnd(a);
  deliveredDoc(a);
  handlers([a, a, a]);
  // One point at a time runs along the rail. The cut keeps the rail and brings the point, so its clock starts at the
  // cut: the first point sets off from the rail's start and grows in by its size, as a flow's points enter.
  flowAlong(
    [
      [x0 + FLOW_FROM, y],
      [x1 - FLOW_TO, y],
    ],
    flowClock(t) - flowClock(c.sCut + STAGE_CUT),
    7,
    { single: true, color: P.ink, alpha: a },
  );
  nameText(original, x0, above, {
    valign: "bottom",
    alpha: a * named(t, c.orig - 0.1),
  });
  // The chain's names stay from 02.2 until the words that say a summary takes their place, and leave together as the
  // summaries arrive. The delivery's name stands over its sheet, where 02.3 puts it, so it never appears at a new place
  // at the cut.
  const gone = a * (1 - ramp(t, c.summary - 0.15, 0.4));
  railNames([word("interpretation"), word("retelling"), word("handoffs")], xs, y, {
    gap: NAME_GAP,
    alpha: () => gone,
    set: "stations",
  });
  nameText(word("delivery"), x1, DOC_TOP - NAME_GAP, {
    valign: "bottom",
    alpha: gone,
  });
  papers(sheets, a * ramp(t, c.summary - 0.15, 0.4));
  nameText(word("a-summary-takes-their-place"), (xs[0] + x1) / 2, above, {
    valign: "bottom",
    alpha: a * named(t, c.summary),
  });
  // What drops out: rows under the rail, the first solid until its session ends and then an outline.
  const lost = [L(c.unwritten, c.anyConstraint), c.mustNot, c.benefit],
    LY = y + LOST_DY;
  xs.forEach((x, i) => {
    const on = a * ramp(t, lost[i] - 0.15, 0.4),
      gone = i ? 1 : ramp(t, c.gone - 0.15, 0.4);
    line(x - LOST_HALF, LY, x + LOST_HALF, LY, { color: P.ink, alpha: on * (1 - gone), width: 3 });
    dashed(x - LOST_HALF, LY, x + LOST_HALF, LY, {
      color: P.ink,
      alpha: on * gone * 0.85,
      width: 3,
    });
  });
  // The names hang one gap under the rows on one baseline, each centred on its row; the second English name stands on
  // one line, since each of its breaks would end a line on "What", "must" or "not".
  const terms = [word("any-constraint"), word("what-must-not-be-done"), word("the-benefit")],
    quals = en ? [[word("never-written-down")], [], []] : [[], [], []];
  xs.forEach((x, i) =>
    termRow(t, [terms[i]], [lost[i]], quals[i], [c.unwritten], x, LY + NAME_GAP, {
      alpha: a * listLevel(t, lost, i),
      align: "center",
      set: "lost",
    }),
  );
}
/* 02.3 A specification can be complete and well formed and still aim at the wrong goal: a full document with its check,
 * its aim drawn to the goal it names, and that goal marked wrong. Each end is named by its noun on its words; Chinese
 * says the goal before what is wrong with it, which joins under it as its qualifier. */
export function stageWrongGoal(t, a, c) {
  if (a <= 0) return;
  const DX = SPEC_X,
    DY = GOAL_Y,
    TX = GOAL_X,
    q = flowClock(t),
    aim = a * ramp(t, c.wrong - 0.15, 0.4);
  paper(DX - SPEC_W / 2, DY - SPEC_H / 2, SPEC_W, SPEC_H, { alpha: a, rows: 5 });
  dot(DX + SPEC_W / 2, DY + SPEC_H / 2, SPEC_CHECK_R, { color: P.ground, alpha: a });
  ring(DX + SPEC_W / 2, DY + SPEC_H / 2, SPEC_CHECK_R, { color: P.ink, alpha: a, width: 2.5 });
  check(DX + SPEC_W / 2, DY + SPEC_H / 2 + 1, 20, { color: P.ink, alpha: a, width: 3 });
  // The two ends of the aim are named on one baseline, under the deeper of the two: the document's check.
  const namesTop = rowNameTop([DY + SPEC_H / 2 + SPEC_CHECK_R, DY + SPEC_SIDE_Y]);
  // The specification is named by its words from the cut, and how well it is written joins under it on its own.
  termRow(
    t,
    [word("a-specification")],
    [c.gCut],
    [word("complete-and-well-formed")],
    [c.wellFormed],
    DX,
    namesTop,
    { width: NAME_W, alpha: a, align: "center" },
  );
  // The aim draws on at the tip pace by its own length (drawnShare).
  link(DX + SPEC_W / 2, DY, TX - AIM_STOP, DY, {
    alpha: a,
    draw: { t, at: c.gCut + 0.3 },
    flow: q,
    width: 2.5,
  });
  [72, 46].forEach((r) => ring(TX, DY, r, { color: P.ink, alpha: a, width: 2.5 }));
  dot(TX, DY, 14, { color: P.ink, alpha: a });
  cross(TX + GOAL_CROSS, DY - GOAL_CROSS, 30, { color: P.ink, alpha: aim, width: 3.5 });
  termRow(
    t,
    [word("the-wrong-goal")],
    [c.goal],
    en ? [] : [word("is-wrong")],
    [c.wrong],
    TX,
    namesTop,
    {
      width: NAME_W,
      alpha: a,
      align: "center",
    },
  );
}
