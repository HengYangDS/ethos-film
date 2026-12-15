/* 08.4 and 08.6 the requirement's life from proof to real use: the finished work is proved on its commit and leaves an
 * attestation, is reviewed and authorized into the protected development branch and published to each platform on
 * its own; once live, its actual benefit shows only in real use and needs four things; then the journey is seen
 * whole, with the stretches not yet accepted drawn dashed. */

import { FLOW_EVERY, flowClock, link } from "../../drawing/links.js";
import { ctx } from "../../canvas.js";
import { box, line, ring, stroke } from "../../drawing/strokes.js";
import { agent, check, clock, lock, person, seal } from "../../drawing/symbols.js";
import { askIcon, commitDot, tagIcon } from "../../drawing/workspace.js";
import { commitRow } from "../../drawing/history.js";
import { listIn, named } from "../../naming/lists.js";
import { NAME_GAP, nameText, termRow, termRowLayout } from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { nameWidth } from "../p07/example.js";
import { P } from "../../palette.js";
import { L, en } from "../../timeline.js";
import { cues } from "../../timing/cues.js";
import { mix, ramp } from "../../timing/easing.js";
import { DRAW_LEAD, drawShare, glideShare, glideSteps } from "../../timing/pauses.js";
import { RAIL_Y, docMark, journeyRail, platforms, railFlow, work } from "./rail.js";

/* The platforms' card, and how far left of the rail's centring the release stage stands. */
const PLATFORM = [140, 80],
  LEAN = L(30, 5),
  LATE = L(0, 42);

/* The proof: a check in its ring, the executed check of one commit. */
function proofMark(x, y, alpha) {
  ring(x, y, 26, { color: P.ink, alpha, width: 2.5 });
  check(x, y + 1, 26, { alpha, width: 3.5 });
}

/* 08.4. The finished work stands at the rail's start; on its words the commit it became is proved, the proof standing
 * over it and leaving its attestation beside; the maintainer reviews and authorizes it on the rail, and it joins the
 * protected development branch under its lock. It is then published: on the words that name each platform, the two
 * platforms arrive as one group with their name, a link drawing out to each, and each platform's result is ticked on
 * its own, one after the other. The names over the upper row, the
 * proof's, the attestation's and the maintainer's, end on one line clear of the tallest of their marks, the names
 * under the rail hang from one line clear of the commit's ring, and neighbouring names keep at least a word's space
 * between them; the branch's name stands on one line, and the links to the platforms turn just past its end, the
 * platforms a short run beyond. The platforms' name stands over the upper platform and their result's under the
 * lower, so the rail runs on between them to its far end: the journey goes on past publication. The finished work's
 * name leaves with the Agent it stands under. The rail is centred on the frame, its two ends mirrored about the axis,
 * so the picture's box holds the centre at every moment, and the stage stands LEAN px left of that, which keeps the
 * weight of the platforms' group within the frame's centre. In English the branch's name and the platforms' are
 * longer, so the picture weighs more on the left before the platforms' words and more on the right after them: the
 * stage stands less far left at first and steps LATE px further left by the film's structural glide as the links to
 * the platforms set off, 0.6 s before their words. */
export function release(s, t, a) {
  if (a <= 0) return;
  const [doneAt, commitAt, proofAt, attestAt, reviewAt, branchAt, publishAt, eachAt, ownAt] = cues(
    s,
    [
      ["改完以后", "When the work is committed"],
      ["这次提交", "that exact commit"],
      ["完整的核验", "a full local proof"],
      ["留下存证", "leaves an attestation"],
      ["维护者审阅", "A maintainer reviews"],
      ["受保护的开发分支", "the protected development branch"],
      ["分别发布", "published to each platform"],
      ["每一个平台", "each platform"],
      ["单独确认", "confirmed on its own"],
    ],
  );
  const DONE = L("改完以后", "When the work is committed"),
    BRANCH = L("受保护的开发分支", "The protected development branch"),
    OWN = L("单独确认", "Confirmed on its own"),
    EACH = L("每一个平台", "Each platform"),
    // In English the finished work stands 60 px further along the rail: the stage comes in from the handover 64 px
    // left of its place (08.3 steps left for its longest note), and its first name, two lines under the Agent, keeps
    // inside the safe area there.
    WORK = L(260, 320),
    // The rail's far end: in English the branch's name is longer, so the platforms stand further along and the rail
    // reaches further too.
    REACH = L(1766, 1818),
    S = 960 - (220 - 2 + REACH) / 2 - LEAN - LATE * glideShare(t, eachAt - 0.6, LATE || 1);
  const WX = WORK + S,
    CX = 570 + S,
    AX = 820 + S,
    MX = 1070 + S,
    BX = 1270 + S,
    // The links leave the branch, run on the rail and turn a gap past the branch's name; the platforms stand one run
    // further on, each link reaching its platform's near edge.
    TURN = BX + nameWidth(BRANCH, 480) / 2 + 24,
    PX = TURN + 40 + PLATFORM[0] / 2 + 12,
    UP = 410,
    // The two platforms stand well clear of the rail, one above it and one below.
    PY = [345, 655],
    // The maintainer's head is the tallest of the upper row's marks; the commit's ring reaches lowest under the rail.
    above = Math.min(UP - 26, UP - 22, UP + 4 - 2.15 * 15 * 1.15) - NAME_GAP,
    below = rowNameTop([RAIL_Y + 23, RAIL_Y + 19]),
    c = a * named(t, commitAt),
    p = a * named(t, proofAt),
    at = a * named(t, attestAt),
    m = a * named(t, reviewAt),
    br = a * named(t, branchAt),
    each = a * named(t, eachAt);
  journeyRail(220 + S, REACH + S, { alpha: a });
  railFlow(t, 220 + S, REACH + S, { alpha: a, longest: REACH - 220 });
  // The finished work under the Agent that finished it, then the commit it became, proved and attested; the Agent
  // steps back as the proof begins and the work moves on, and the name of the finished work leaves with them.
  const finisher = a * (1 - ramp(t, proofAt + 0.3, 0.5));
  // Its diamond is sized apart from the rings of the commit, proof and seal, so it is not read as one of them.
  agent(WX, UP, { size: 1.45, alpha: finisher });
  link(WX, UP + 36, WX, RAIL_Y - 22, { alpha: finisher, end: false });
  nameText(DONE, WX, below, {
    valign: "top",
    width: 300,
    alpha: finisher * named(t, doneAt),
  });
  // The commit is larger than the work's point, so the two are never read as one list of points.
  commitDot(CX, RAIL_Y, { alpha: c, r: 14, picked: c });
  nameText(L("这次提交", "That exact commit"), CX, below, { valign: "top", alpha: c });
  proofMark(CX, UP, p);
  link(CX, UP + 30, CX, RAIL_Y - 24, { alpha: p, draw: { t, at: proofAt + 0.05 } });
  nameText(L("本地的完整核验", "A full local proof"), CX, above, { valign: "bottom", alpha: p });
  link(CX + 30, UP, AX - 34, UP, { alpha: at, draw: { t, at: attestAt + 0.05 } });
  seal(AX, UP, 22, { alpha: at, color: P.ink });
  nameText(L("存证", "Attestation"), AX, above, { valign: "bottom", alpha: at });
  // Review and authorization on the rail, then the protected branch.
  person(MX, UP + 4, { size: 1.15, alpha: m });
  link(MX, UP + 40, MX, RAIL_Y - 12, { alpha: m, draw: { t, at: reviewAt + 0.05 } });
  // English names the person and sets what the maintainer does as the name's qualifier, under it.
  if (en) {
    const term = ["A maintainer"],
      qual = ["reviews and authorizes"],
      { height } = termRowLayout(term, qual, 300, false);
    termRow(t, term, [reviewAt], qual, [reviewAt], MX, above - height, {
      width: 300,
      alpha: a,
      align: "center",
      inline: false,
    });
  } else nameText("维护者审阅、授权", MX, above, { valign: "bottom", width: 300, alpha: m });
  commitRow(BX - 60, 40, RAIL_Y, 4, { alpha: br, single: true });
  lock(BX, RAIL_Y - 52, { alpha: br, color: P.ink, size: 0.9 });
  nameText(BRANCH, BX, below, {
    valign: "top",
    width: 480,
    alpha: br,
  });
  // Published to each platform along its own link: the platforms stand from the stage's cut, the links draw out to them
  // on the words that name each platform, and their name, over the upper platform, 0.2 s later; each result is ticked
  // on its own.
  PY.forEach((y, i) =>
    link(BX + 102, RAIL_Y, PX - 82, y, {
      route: "hvh",
      mid: TURN,
      alpha: each,
      draw: { t, at: eachAt + 0.05 + 0.25 * i },
      flow: flowClock(t, 0.5 * i),
      flowEvery: FLOW_EVERY,
    }),
  );
  platforms(PX, PY, { alpha: a, w: PLATFORM[0], h: PLATFORM[1] });
  nameText(EACH, PX, PY[0] - PLATFORM[1] / 2 - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, eachAt + 0.2),
  });
  PY.forEach((y, i) =>
    check(PX + 34, y + 12, 26, { alpha: a * named(t, ownAt + 0.7 * i), width: 3.5 }),
  );
  nameText(OWN, PX, PY[1] + PLATFORM[1] / 2 + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, ownAt),
  });
  // The work travels on: proved, reviewed, onto the protected branch and out to publication, each leg by the film's
  // structural glide, so the work keeps one pace on the rail.
  const wx = glideSteps(
    t,
    WX,
    [
      [proofAt, CX + 36],
      [reviewAt, MX + 30],
      [branchAt, BX + 90],
      [publishAt, BX + 70],
    ],
    0.9,
  );
  // It leaves the rail as the links to the platforms draw out from where it stops.
  work(wx, RAIL_Y, a * (1 - ramp(t, Math.max(publishAt + 0.6, eachAt), 0.4)));
}

/* The four things a claim of actual benefit needs, each a mark and its words. */
function needMark(i, x, y, alpha) {
  if (i === 0) tagIcon(x - 26, y, 56, 30, { alpha, color: P.ink });
  else if (i === 1) {
    box(x - 28, y - 22, 56, 44, { stroke: P.ink, alpha, radius: 6, width: 2.5 });
    line(x - 28, y - 8, x + 28, y - 8, { color: P.ink, alpha, width: 2 });
  } else if (i === 2) {
    line(x - 24, y + 10, x + 6, y + 10, { color: P.ink, alpha, width: 5, cap: "butt" });
    line(x - 24, y - 6, x + 24, y - 6, { color: P.ink, alpha, width: 5, cap: "butt" });
  } else clock(x, y, 20, { hand: 0.3, alpha });
}
const NEEDS = () => [
  L("上线的那个版本", "That version"),
  L("真实运行的环境", "The environment"),
  L("原来的做法", "How things were done before"),
  L("约定的一段时间", "A set period"),
];
/* The rail's ends, mirrored about the frame's axis, and its three stations at one spacing about it: the version going
 * live, real use and the question. The needs stand in one row of equal cells about the axis, under their rule. */
const LIVE_RAIL = [240, 1680],
  STATIONS = [600, 960, 1320],
  CELL_X = [510, 810, 1110, 1410],
  CELL_W = 300,
  BUS_Y = 630,
  MARK_Y = 690;

/* 08.6, first: the version goes live on the full rail; whether it works stands as a question over its actual benefit,
 * and real use is where it shows. A claim of actual benefit then needs four things: a rule drops from the benefit's
 * name to one across a row of equal cells under the rail, and each need arrives in its cell on its words, its mark over
 * its name. The rail runs whole between ends mirrored about the frame's axis, its stations stand at one spacing about
 * the axis and the row is centred on it, so the picture holds the centre from the version's first words to the last
 * need. The stations' names under the rail share one line, and the question's bubble stands high enough on the rail
 * that its tail keeps clear of its name. */
export function liveUse(s, t, a) {
  if (a <= 0) return;
  const [liveAt, worksAt, benefitAt, useAt, versionAt, envAt, baseAt, periodAt] = cues(s, [
    ["版本上线", "the version is live"],
    ["是否有效", "whether it works"],
    ["实际效益", "actual benefit"],
    ["实际使用", "real use"],
    ["上线的那个版本", "the version that went live"],
    ["真实运行的环境", "the environment"],
    ["原来的做法", "how things were done before"],
    ["约定的一段时间", "a set period"],
  ]);
  const [X0, X1] = LIVE_RAIL,
    [TX, UX, QX] = STATIONS,
    QY = RAIL_Y - 11,
    NAMES = RAIL_Y + 50,
    ats = [versionAt, envAt, baseAt, periodAt],
    v = a * named(t, liveAt),
    q = a * named(t, worksAt),
    u = a * named(t, useAt),
    hung = a * named(t, versionAt);
  // The rail leaves room for the question and runs on past it to its end.
  journeyRail(X0, QX - 40, { alpha: a });
  journeyRail(QX + 40, X1, { alpha: a });
  railFlow(t, X0, QX - 40, { alpha: a });
  tagIcon(TX - 30, RAIL_Y, 64, 34, { alpha: v, color: P.ink });
  nameText(L("版本上线", "The version is live"), TX, NAMES, { alpha: v });
  person(UX, RAIL_Y - 66, { size: 1.15, alpha: u });
  link(UX, RAIL_Y - 30, UX, RAIL_Y - 10, { alpha: u, draw: { t, at: useAt + 0.05 } });
  nameText(L("实际使用", "Real use"), UX, NAMES, { alpha: u });
  askIcon(QX, QY, 30, { alpha: q, color: P.ink });
  nameText(L("是否有效", "Whether it works"), QX, QY - 30 - NAME_GAP, {
    valign: "bottom",
    alpha: q,
  });
  const benefit = nameText(L("实际效益", "Actual benefit"), QX, NAMES, {
    alpha: a * named(t, benefitAt),
  });
  // What a claim of actual benefit needs hangs from its name: the rule drops and spans the row as the first need is
  // named, and each need's stub, mark and name arrive on its own words.
  link(QX, benefit.bottom + 12, QX, BUS_Y, {
    alpha: hung,
    draw: { t, at: versionAt + 0.05 },
    end: false,
  });
  line(CELL_X[0], BUS_Y, CELL_X.at(-1), BUS_Y, { color: P.line, alpha: hung, width: 2 });
  NEEDS().forEach((need, i) => {
    const x = CELL_X[i],
      n = a * named(t, ats[i]);
    line(x, BUS_Y, x, MARK_Y - 34, { color: P.line, alpha: n, width: 2 });
    needMark(i, x, MARK_Y, n);
    nameText(need, x, MARK_Y + 40, {
      valign: "top",
      width: CELL_W,
      alpha: a * listIn(t, ats, i),
      set: "08.6:needs",
    });
  });
}

/* The journey seen whole: its rail's ends mirrored about the frame's axis, and the path ETHOS is designed for running
 * from the work's point beside the axis to the rail's end. The walked stretches share the rail's left half, placed by
 * the names under them: the path's name begins just past the work's point, the dropped push's and the handover's names
 * stand leftward from it one gap apart, each stretch centred under its name, and the stretches between fill the rail.
 * A long name wraps at NAME_WRAP into two lines. The documents stand at DOCS_X, where the stage's weight holds within
 * the picture gate both while they stand alone with the path and while the walked stretches are named before what the
 * documents say has joined them. */
const RAIL_ENDS = [240, 1680],
  PATH_START = 880,
  NAMES_APART = 56,
  NAME_WRAP = 280,
  DOCS_X = 1400;
const HANDOVER = L("换 Agent 接手那一段", "Handover to another Agent"),
  DROPPED = L("断线再推送那一段", "The dropped push"),
  PATH = L("设计要走通的一段路", "The path ETHOS is designed for");
/* The five stretches and the centres of the three named ones, from the names' widths. */
function stretches() {
  const here = PATH_START + 40,
    pathLeft = here + 20,
    [wB, wE, wP] = [HANDOVER, DROPPED, PATH].map((v) => nameWidth(v, NAME_WRAP)),
    PX = pathLeft + wP / 2,
    EX = pathLeft - NAMES_APART - wE / 2,
    BX = EX - wE / 2 - NAMES_APART - wB / 2,
    E = [2 * EX - (PATH_START - 40), PATH_START - 40],
    B = [BX - 50, BX + 50];
  return {
    here,
    centres: [BX, EX, PX],
    parts: [[RAIL_ENDS[0], B[0] - 40], B, [B[1] + 40, E[0] - 40], E, [PATH_START, RAIL_ENDS[1]]],
  };
}

/* 08.6, second: the whole journey on one rail, the work at the start of its last stretch, named "from here on" over
 * it; from here on the path is the one ETHOS is designed for, drawn dashed and named under its start, beside the work,
 * so the work and the path's name stand about the frame's axis while they are all the picture holds. The handover
 * between Agents and the dropped push each turn dashed on their words. Its own documents, on their words, stand right
 * of the axis under the path, and one rule from them rises to the name of each stretch, so the names on the left and
 * the documents on the right stand balanced once all have arrived; what the documents say, that none has yet completed
 * acceptance, hangs under them on its words. */
export function overview(s, t, a) {
  if (a <= 0) return;
  const [hereAt, pathAt, docsAt, handoverAt, droppedAt, acceptAt] = cues(s, [
    ["从这里往后", "From here on"],
    ["设计要走通的一段路", "ETHOS is designed for"],
    ["它的文档也写明", "its own documents"],
    ["换 Agent 接手", "handover to another Agent"],
    ["断线再推", "the dropped push"],
    ["都还没有完成验收", "has not yet passed acceptance"],
  ]);
  const h = a * named(t, handoverAt),
    dp = a * named(t, droppedAt),
    acc = a * named(t, acceptAt),
    {
      here: HERE,
      centres: [BX, EX, PX],
      parts: [A, B, C, E, D],
    } = stretches();
  // The stretches already walked are one stroke, so the name at its end names them all; the handover and the dropped
  // push leave that stroke on their words and stand dashed under their own names. Each draws back from its far end
  // over 0.4 s while its dashed stretch inks in, so neither leaves the walked stroke in one frame.
  const back = (at, [x0, x1]) => [x0, mix(x1, x0, ramp(t, at - 0.15, 0.4))];
  const solid = [A, C, back(handoverAt, B), back(droppedAt, E)];
  stroke(
    () =>
      solid.forEach(([x0, x1]) => {
        if (x1 - x0 < 0.5) return;
        ctx.moveTo(x0, RAIL_Y);
        ctx.lineTo(x1, RAIL_Y);
      }),
    { color: P.line, alpha: a, width: 4 },
  );
  journeyRail(B[0], B[1], { alpha: h, dash: [12, 10] });
  journeyRail(E[0], E[1], { alpha: dp, dash: [12, 10] });
  journeyRail(D[0], D[1], { alpha: a, dash: [12, 10] });
  railFlow(t, D[0], D[1], { alpha: a });
  // "From here on" names the work's point, where the dashed stretch begins, so it stands over that point.
  work(HERE, RAIL_Y, a);
  nameText(L("从这里往后", "From here on"), HERE, RAIL_Y - 30, {
    valign: "bottom",
    alpha: a * named(t, hereAt),
  });
  // English names the path as its clause begins, within its words' lead, so the overview is full by 70% of 08.5.
  const db = nameText(PATH, PX, RAIL_Y + 30, {
    valign: "top",
    width: NAME_WRAP,
    alpha: a * ramp(t, pathAt - (en ? 1.35 : 0.15), 0.4),
  });
  const hb = nameText(HANDOVER, BX, RAIL_Y + 30, { valign: "top", width: NAME_WRAP, alpha: h });
  const eb = nameText(DROPPED, EX, RAIL_Y + 30, { valign: "top", width: NAME_WRAP, alpha: dp });
  // No stretch has completed acceptance, as its own documents say. One rule leaves the documents leftwards under the
  // names and rises to each: to the path ETHOS is designed for, already named, as they arrive, and to the handover and
  // the dropped push as each is named, so they never stand alone; the rule leaves them as the rail's links leave their
  // marks, so all are one mark. What they say hangs one gap under them on its words. The first rise is long, and at the
  // tip pace it would reach its name about 0.9 s after the documents stand, so it sets off DRAW_LEAD before their words,
  // unseen until their ink rises, and reaches the name within half a second.
  const NY = 700,
    DOC = [40, 52],
    docs = a * named(t, docsAt),
    from = DOCS_X - DOC[0] / 2 - 10;
  docMark(DOCS_X - DOC[0] / 2, NY - DOC[1] / 2, DOC[0], DOC[1], { alpha: docs, rows: 3 });
  [
    [PX, db, docs, docsAt - DRAW_LEAD],
    [BX, hb, h, handoverAt + 0.05],
    [EX, eb, dp, droppedAt + 0.05],
  ].forEach(([x, name, alpha, at]) =>
    link(from, NY, x, name.bottom + 12, { route: "hv", alpha, draw: { t, at } }),
  );
  nameText(L("还没有完成验收", "Acceptance not yet complete"), DOCS_X, NY + DOC[1] / 2 + NAME_GAP, {
    valign: "top",
    alpha: acc,
  });
}
