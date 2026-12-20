import { ctx } from "filmkit/canvas.js";
import { flowAlong, flowClock, link } from "../../drawing/links.js";
import { box, dashed, dot, line, stroke } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { agent, check, cross, person, token } from "../../drawing/symbols.js";
import { named } from "filmkit/naming/lists.js";
import { beats, listIn, listLevel } from "../../naming/lists.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameText, termRow } from "../../naming/names.js";
import { railNames, rowNameTop } from "../../naming/placement.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { ramp } from "filmkit/timing/easing.js";
import { glideShare, glideSteps } from "../../timing/pauses.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";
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
function railLine(alpha) {
  const { y, x0, x1 } = RAIL;
  stroke(
    () => {
      ctx.moveTo(x0, y);
      ctx.lineTo(x1, y);
      [x0, x1].forEach((x) => {
        ctx.moveTo(x, y - 10);
        ctx.lineTo(x, y + 10);
      });
    },
    { color: P.line, alpha, width: 6 },
  );
}
const RAIL = { y: 690, x0: 370, x1: 1550, xs: [665, 960, 1255], heads: [604, 624, 604] };
function handlers(seen) {
  const { xs } = RAIL;
  person(xs[0], 640, { size: 1.1, alpha: seen[0] });
  agent(xs[1], 646, { alpha: seen[1] });
  person(xs[2], 640, { size: 1.1, alpha: seen[2] });
}
const DOC_W = 72,
  DOC_H = 96,
  DEL_W = 86,
  DOC_TOP = RAIL.y - 4 - DOC_H;
const requestDoc = (alpha) => paper(RAIL.x0 - DOC_W / 2, DOC_TOP, DOC_W, DOC_H, { alpha, rows: 4 });
const deliveredDoc = (alpha) =>
  paper(RAIL.x1 - DEL_W / 2, DOC_TOP, DEL_W, DOC_H, { alpha, rows: 4 });
function railEnd(alpha) {
  ring(RAIL.x1, RAIL.y, 14, { color: P.ink, alpha, width: 2.5 });
  dot(RAIL.x1, RAIL.y, 5, { color: P.ink, alpha });
}
const SPAN = 440;
export function stagePerson(t, a, c) {
  if (a <= 0) return;
  const Y = 700,
    X = 960,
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
        ctx.moveTo(x, Y - 12);
        ctx.lineTo(x, Y + 12);
      });
    },
    { color: P.line, alpha: a, width: 2.5 },
  );
  line(ends[0], Y, ends[1], Y, { color: P.ink, alpha: a * ramp(t, c.span - 0.15, 0.4), width: 3 });
  person(X, 662, { size: 1.5, alpha: who });
  paper(X + 30, 610, 44, 56, { alpha: work, rows: 3 });
  nameText(L("一个人", "One person"), X - 40 - NAME_GAP, 640, {
    align: "right",
    alpha: a * named(t, c.person),
  });
  nameText(L("一件事", "A piece of work"), X + 74 + NAME_GAP, 638, {
    align: "left",
    alpha: a * named(t, c.work),
  });
  nameText(L("从头做到尾", "Start to finish"), X, Y + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, c.span),
  });
  // The whole story: a thought over the person's head, its rows the work's context.
  const story = a * ramp(t, c.story - 0.15, 0.4),
    BY = 515;
  if (story > 0.01) {
    box(X - 100, BY - 38, 200, 76, { stroke: P.ink, alpha: story, radius: 18, width: 2.5 });
    line(X, BY + 38, X, 610, { color: P.ink, alpha: story, width: 2.5 });
    stroke(
      () =>
        [0.8, 0.55, 0.7].forEach((w, k) => {
          ctx.moveTo(X - 70, BY - 18 + k * 18);
          ctx.lineTo(X - 70 + 140 * w, BY - 18 + k * 18);
        }),
      { color: P.muted, alpha: story * 0.8, width: 2 },
    );
  }
  nameText(L("来龙去脉", "The whole story"), X, BY - 38 - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.story),
  });
}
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
  nameText(L("一项需求", "A request"), x0, DOC_TOP - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.rCut),
  });
  // English names delivery last, and with the sheet standing only on its word the request alone read 147 px left for
  // 2.5 s (16 December). The sheet stands from the cut, keeping the rail's mass on the centre while the request
  // travels, and takes its name on its own word.
  const came = a * ramp(t, c.delivery - 0.15, 0.4);
  deliveredDoc(a);
  nameText(L("交付", "Delivery"), x1, DOC_TOP - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.delivery),
  });
  railEnd(came);
  // The stations, named in the order they are said.
  const order = [...stations].sort((p, q) => p - q);
  railNames(L(["理解", "转述", "交接"], ["Interpretation", "Retelling", "Handoffs"]), xs, y, {
    gap: NAME_GAP,
    alpha: (i) => a * listIn(t, order, order.indexOf(stations[i])),
    set: "stations",
  });
  const seen = stations.map((at) => a * ramp(t, at - 0.15, 0.4));
  handlers(seen);
  beats(t, xs[0], 634, 46, [c.people], { alpha: seen[0] });
  beats(t, xs[2], 634, 46, [c.people], { alpha: seen[2] });
  beats(t, xs[1], 646, 46, [c.agents], { alpha: seen[1] });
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
export function stageSummaries(t, a, c) {
  if (a <= 0) return;
  const { y, x0, x1, xs, heads } = RAIL;
  // The summaries: each shorter than the one before, standing on its handler's head, all one mark with what holds
  // them, named by the words that say a summary takes the place. The document the chain hands over stands whole at
  // the rail's end: the words shrink on the way through, and what comes out still reads as a complete document.
  const sheets = [
      [xs[0], 56, 3, heads[0] - 4],
      [xs[1], 48, 2, heads[1] - 4],
      [xs[2], 40, 1, heads[2] - 4],
    ].map(([x, w, rows, foot]) => [x - w / 2, foot - w * 1.27, w, w * 1.27, rows]),
    above = Math.min(DOC_TOP, ...sheets.map(([, top]) => top)) - NAME_GAP;
  // The original's name stands over the request's sheet: the request is what was said, and the name hangs over it.
  const original = L("原话", "The words before it");
  railLine(a);
  requestDoc(a);
  railEnd(a);
  deliveredDoc(a);
  handlers([a, a, a]);
  // One point at a time runs along the rail. The cut keeps the rail and brings the point, so its clock starts at the
  // cut: the first point sets off from the rail's start and grows in by its size, as a flow's points enter.
  flowAlong(
    [
      [x0 + 44, y],
      [x1 - 20, y],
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
  railNames(L(["理解", "转述", "交接"], ["Interpretation", "Retelling", "Handoffs"]), xs, y, {
    gap: NAME_GAP,
    alpha: () => gone,
    set: "stations",
  });
  nameText(L("交付", "Delivery"), x1, DOC_TOP - NAME_GAP, {
    valign: "bottom",
    alpha: gone,
  });
  papers(sheets, a * ramp(t, c.summary - 0.15, 0.4));
  nameText(L("原话被一份总结顶替", "A summary takes their place"), (xs[0] + x1) / 2, above, {
    valign: "bottom",
    alpha: a * named(t, c.summary),
  });
  // What drops out: rows under the rail, the first solid until its session ends and then an outline.
  const lost = [L(c.unwritten, c.anyConstraint), c.mustNot, c.benefit],
    LY = y + 34;
  xs.forEach((x, i) => {
    const on = a * ramp(t, lost[i] - 0.15, 0.4),
      gone = i ? 1 : ramp(t, c.gone - 0.15, 0.4);
    line(x - 44, LY, x + 44, LY, { color: P.ink, alpha: on * (1 - gone), width: 3 });
    dashed(x - 44, LY, x + 44, LY, { color: P.ink, alpha: on * gone * 0.85, width: 3 });
  });
  // The names hang one gap under the rows on one baseline, each centred on its row; the second English name stands on
  // one line, since each of its breaks would end a line on "What", "must" or "not".
  const terms = L(
      ["没写下来的约束", "不能做什么", "本来要带来的效益"],
      ["Any constraint", "What must not be done", "The benefit"],
    ),
    quals = L([[], [], []], [["never written down"], [], []]);
  xs.forEach((x, i) =>
    termRow(t, [terms[i]], [lost[i]], quals[i], [c.unwritten], x, LY + NAME_GAP, {
      alpha: a * listLevel(t, lost, i),
      align: "center",
      set: "lost",
    }),
  );
}
export function stageWrongGoal(t, a, c) {
  if (a <= 0) return;
  // The aim and its two ends stand 30 px below the band's middle-and-a-half: with the docked index in the box from
  // y 120, the still panel read 53.4 px high for 2.37 s (16 December), and the names' second line is what reaches
  // lowest.
  const DX = 750,
    DY = 610,
    TX = 1280,
    q = flowClock(t),
    aim = a * ramp(t, c.wrong - 0.15, 0.4);
  paper(DX - 70, DY - 90, 140, 180, { alpha: a, rows: 5 });
  dot(DX + 70, DY + 90, 22, { color: P.ground, alpha: a });
  ring(DX + 70, DY + 90, 22, { color: P.ink, alpha: a, width: 2.5 });
  check(DX + 70, DY + 91, 20, { color: P.ink, alpha: a, width: 3 });
  // The two ends of the aim are named on one baseline, under the deeper of the two: the document's check.
  const namesTop = rowNameTop([DY + 90 + 22, DY + 58]);
  // The specification is named by its words from the cut, and how well it is written joins under it on its own.
  termRow(
    t,
    [L("需求", "A specification")],
    [c.gCut],
    [L("格式齐全、结构无误", "complete and well formed")],
    [c.wellFormed],
    DX,
    namesTop,
    { width: 400, alpha: a, align: "center" },
  );
  // The aim draws on at the tip pace by its own length (drawnShare).
  link(DX + 70, DY, TX - 58, DY, {
    alpha: a,
    draw: { t, at: c.gCut + 0.3 },
    flow: q,
    width: 2.5,
  });
  [72, 46].forEach((r) => ring(TX, DY, r, { color: P.ink, alpha: a, width: 2.5 }));
  dot(TX, DY, 14, { color: P.ink, alpha: a });
  cross(TX + 84, DY - 84, 30, { color: P.ink, alpha: aim, width: 3.5 });
  termRow(t, [L("目标", "The wrong goal")], [c.goal], L(["是错的"], []), [c.wrong], TX, namesTop, {
    width: 400,
    alpha: a,
    align: "center",
  });
}
