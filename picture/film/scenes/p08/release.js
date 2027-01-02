/* 08.4 and 08.6 the requirement's life from proof to real use: the finished work is proved on its commit and leaves an
 * attestation, is reviewed and authorized into the protected development branch and published to each platform on
 * its own; once live, its actual benefit shows only in real use and needs four things; then the journey is seen
 * whole, with the stretches not yet accepted drawn dashed. */

import { FLOW_EVERY, flowClock, link } from "../../drawing/links.js";
import { ctx } from "filmkit/canvas.js";
import { box, line, stroke } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { agent, check, clock, lock, person, seal } from "../../drawing/symbols.js";
import { askIcon, commitDot, tagIcon } from "../../drawing/workspace.js";
import { commitRow } from "../../drawing/history.js";
import { en, L } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { listIn } from "../../naming/lists.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameText, termRow, termRowLayout } from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { nameWidth } from "../p07/example.js";
import { FRAME_AXIS, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { cues } from "../../timing/cues.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { DRAW_LEAD, glideSteps } from "../../timing/pauses.js";
import { RAIL_Y, docMark, journeyRail, platforms, railFlow, work } from "./rail.js";
import { HANDOFF_LONGEST, HANDOFF_RAIL } from "./lane.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";
/* The platforms' card, and the rail's ends: the journey runs from just inside the frame's left margin to just inside
 * its right, mirrored about the frame's axis so the picture's box holds the centre at every moment. */
const PLATFORM = [140, 80],
  RAIL = [158, L(1704, 1756)],
  BRANCH_W = 480,
  TURN_GAP = 24,
  TURN_CLEAR = 12,
  PLATFORM_DY = 155,
  COMMIT_DX = 60,
  COMMIT_STEP = 40,
  LOCK_DY = 52,
  BRANCH_LINK_OUT = 102,
  CHECK_DX = 34,
  CHECK_DY = 12,
  WORK_BRANCH = 90,
  WORK_SETTLE = 70;
/* The rail's flow continues the handoff's point across their cut, when the release stage cuts in: railFlow's
 * `continues` puts the point where the handoff's stood and carries it on from there. */
const CONTINUES = (doneAt) => ({
  at: doneAt + STAGE_CUT,
  x0: HANDOFF_RAIL[0],
  longest: HANDOFF_LONGEST,
});
/* The proof chain's places, set by its names in either edition: the commit a little left of the axis, its attestation
 * beyond the proof's name by a word's space (the picture gate's 1.5 em), the maintainer's name beyond the attestation's
 * in a 300-wide column, the Agent clear of the commit's name; the names over the upper row end on one line clear of the
 * tallest of their marks, and those under the rail hang from one line clear of the commit's ring. */
const PROOF = word("a-full-local-proof"),
  STORED = word("attestation"),
  MAINT = word("a-maintainer-reviews-and-authorizes"),
  BETWEEN = 44,
  CX = 800,
  AX_MIN = 220,
  MX_MIN = 200,
  COLUMN_W = 300,
  WORK_DX = L(170, 300),
  AX = CX + Math.max(AX_MIN, nameWidth(PROOF) / 2 + nameWidth(STORED) / 2 + BETWEEN),
  MX =
    AX +
    Math.max(MX_MIN, nameWidth(STORED) / 2 + (en ? COLUMN_W / 2 : nameWidth(MAINT) / 2) + BETWEEN),
  WORK = CX + WORK_DX,
  UP = 410,
  PERSON_DY = 4,
  PROOF_R = 26,
  SEAL_R = 22,
  COMMIT_TOP = 23,
  WORK_TOP = 19,
  above = Math.min(UP - PROOF_R, UP - SEAL_R, UP + PERSON_DY - 2.15 * 15 * 1.15) - NAME_GAP,
  below = rowNameTop([RAIL_Y + COMMIT_TOP, RAIL_Y + WORK_TOP]),
  PERSON_LINK_DY = 40,
  MAINTAINER_RAIL_GAP = 12,
  AGENT_LINK_DY = 36,
  AGENT_RAIL_GAP = 22,
  PROOF_LINK_DY = 30,
  PROOF_RAIL_GAP = 24,
  COMMIT_OUT = 30,
  SEAL_IN = 34,
  WORK_FROM = 36,
  WORK_TO_REVIEW = 30;
/* The maintainer of the work, reviewing and authorizing it on the rail: English names the person and sets what it does
 * as the name's qualifier, under it. */
function maintainer(t, at, a) {
  const m = a * named(t, at);
  person(MX, UP + PERSON_DY, { size: 1.15, alpha: m });
  link(MX, UP + PERSON_LINK_DY, MX, RAIL_Y - MAINTAINER_RAIL_GAP, {
    alpha: m,
    draw: { t, at: at + 0.05 },
  });
  if (en) {
    const term = ["A maintainer"],
      qual = ["reviews and authorizes"],
      { height } = termRowLayout(term, qual, COLUMN_W, false);
    termRow(t, term, [at], qual, [at], MX, above - height, {
      width: COLUMN_W,
      alpha: a,
      align: "center",
      inline: false,
    });
  } else nameText(MAINT, MX, above, { valign: "bottom", width: COLUMN_W, alpha: m });
}
/* The proof: a check in its ring, the executed check of one commit. */
function proofMark(x, y, alpha) {
  ring(x, y, PROOF_R, { color: P.ink, alpha, width: 2.5 });
  check(x, y + 1, 26, { alpha, width: 3.5 });
}
/* 08.4a, the proof. The commit stands a little left of the frame's axis, its proof over it and its attestation beside;
 * the Agent that finished the work stands right of the commit under its own name, and the maintainer reviews and
 * authorizes it beyond the attestation. The work's point becomes the commit on the words that name it and travels on to
 * the review. The proofs stand about the axis and the rail's ends are mirrored about it, so the picture holds the centre
 * while they build; the names over the upper row end on one line clear of the tallest of their marks, those under the
 * rail hang from one line clear of the commit's ring, and neighbouring names keep at least a word's space between them.
 * Publication is a stage of its own (below): the chain of proofs leaves the picture as the work joins the branch, so
 * each picture holds the centre with what it alone carries. */
export function release(s, t, a) {
  if (a <= 0) return;
  const [doneAt, commitAt, proofAt, attestAt, reviewAt] = cues(s, [
    ["改完以后", "When the work is committed"],
    ["这次提交", "that exact commit"],
    ["完整的核验", "a full local proof"],
    ["留下存证", "leaves an attestation"],
    ["维护者审阅", "A maintainer reviews"],
  ]);
  const DONE = word("when-the-work-is-committed"),
    COMMIT = word("that-exact-commit"),
    c = a * named(t, commitAt),
    p = a * named(t, proofAt),
    at = a * named(t, attestAt);
  journeyRail(RAIL[0], RAIL[1], { alpha: a });
  railFlow(t, RAIL[0], RAIL[1], {
    alpha: a,
    longest: RAIL[1] - RAIL[0],
    continues: CONTINUES(doneAt),
  });
  // The Agent that finished the work, its name under it, and the commit the work became on the words that name it,
  // proved and attested; the Agent stands by while the proves build, so the frame keeps ink on both sides of its axis.
  // Its diamond is sized apart from the rings of the commit, proof and seal, so it is not read as one of them.
  agent(WORK, UP, { size: 1.45, alpha: a });
  link(WORK, UP + AGENT_LINK_DY, WORK, RAIL_Y - AGENT_RAIL_GAP, { alpha: a, end: false });
  nameText(DONE, WORK, below, { valign: "top", width: COLUMN_W, alpha: a * named(t, doneAt) });
  // The commit is larger than the work's point, so the two are never read as one list of points.
  commitDot(CX, RAIL_Y, { alpha: c, r: 14, picked: c });
  nameText(COMMIT, CX, below, { valign: "top", alpha: c });
  proofMark(CX, UP, p);
  link(CX, UP + PROOF_LINK_DY, CX, RAIL_Y - PROOF_RAIL_GAP, {
    alpha: p,
    draw: { t, at: proofAt + 0.05 },
  });
  nameText(PROOF, CX, above, { valign: "bottom", alpha: p });
  link(CX + COMMIT_OUT, UP, AX - SEAL_IN, UP, { alpha: at, draw: { t, at: attestAt + 0.05 } });
  seal(AX, UP, SEAL_R, { alpha: at, color: P.ink });
  nameText(STORED, AX, above, { valign: "bottom", alpha: at });
  // Review and authorization on the rail; it stands on into publication (below) and leaves as the platforms arrive.
  maintainer(t, reviewAt, a);
  // The work travels on from its commit to the review by the film's structural glide, so it keeps one pace on the rail.
  work(glideSteps(t, CX + WORK_FROM, [[reviewAt, MX + WORK_TO_REVIEW]], 0.9), RAIL_Y, a);
}
/* 08.4b, publication. The work joins the protected development branch under its lock on the words that name the branch;
 * on the words that name each platform the two platforms arrive as one group with their name, a link drawing out to
 * each, and each platform's result is ticked on its own, one after the other. The branch stands a little left of the
 * axis under its name and the platforms one run beyond it, and the rail runs on past them to its far end, so the
 * journey goes on past publication and the picture holds the centre while the work arrives and goes out. */
export function publish(s, t, a) {
  if (a <= 0) return;
  const [doneAt, reviewAt, branchAt, publishAt, eachAt, ownAt] = cues(s, [
    ["改完以后", "When the work is committed"],
    ["维护者审阅", "A maintainer reviews"],
    ["受保护的开发分支", "the protected development branch"],
    ["分别发布", "published to each platform"],
    ["每一个平台", "each platform"],
    ["单独确认", "confirmed on its own"],
  ]);
  const BRANCH = word("the-protected-development-branch"),
    EACH = word("each-platform"),
    OWN = word("confirmed-on-its-own"),
    // The branch stands a little left of the axis; the links leave it, run on the rail and turn a gap past its name,
    // and the platforms stand one run further on, each link reaching its platform's near edge. The platforms' cards
    // end clear of the maintainer's name, which stands on from the review until they arrive.
    BX = 720,
    TURN = BX + nameWidth(BRANCH, BRANCH_W) / 2 + TURN_GAP,
    PX = TURN + TURN_CLEAR + PLATFORM[0] / 2 + TURN_CLEAR,
    // The two platforms stand well clear of the rail, one above it and one below.
    PY = [RAIL_Y - PLATFORM_DY, RAIL_Y + PLATFORM_DY],
    below = rowNameTop([RAIL_Y + COMMIT_TOP, RAIL_Y + WORK_TOP]),
    br = a * named(t, branchAt),
    each = a * named(t, eachAt);
  journeyRail(RAIL[0], RAIL[1], { alpha: a });
  railFlow(t, RAIL[0], RAIL[1], {
    alpha: a,
    longest: RAIL[1] - RAIL[0],
    continues: CONTINUES(doneAt),
  });
  commitRow(BX - COMMIT_DX, COMMIT_STEP, RAIL_Y, 4, { alpha: br, single: true });
  lock(BX, RAIL_Y - LOCK_DY, { alpha: br, color: P.ink, size: 0.9 });
  nameText(BRANCH, BX, below, {
    valign: "top",
    width: BRANCH_W,
    alpha: br,
  });
  // The maintainer stands on from the review, so the work's point and the work's author never leave the frame across
  // their cut, and leaves as the platforms arrive.
  maintainer(t, reviewAt, a * (1 - ramp(t, eachAt, 0.4)));
  // Published to each platform along its own link: the platforms arrive on the words that name each platform, the links
  // drawing out to them a moment before, and their name, over the upper platform, 0.2 s later; each result is ticked
  // on its own. A platform no one has named waits in its place, so they come no earlier than the reading.
  PY.forEach((y, i) =>
    link(BX + BRANCH_LINK_OUT, RAIL_Y, PX - PLATFORM[0] / 2 - TURN_CLEAR, y, {
      route: "hvh",
      mid: TURN,
      alpha: each,
      draw: { t, at: eachAt + 0.05 + 0.25 * i },
      flow: flowClock(t, 0.5 * i),
      flowEvery: FLOW_EVERY,
    }),
  );
  platforms(PX, PY, { alpha: a * named(t, eachAt), w: PLATFORM[0], h: PLATFORM[1] });
  nameText(EACH, PX, PY[0] - PLATFORM[1] / 2 - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, eachAt + 0.2),
  });
  PY.forEach((y, i) =>
    check(PX + CHECK_DX, y + CHECK_DY, 26, { alpha: a * named(t, ownAt + 0.7 * i), width: 3.5 }),
  );
  nameText(OWN, PX, PY[1] + PLATFORM[1] / 2 + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, ownAt),
  });
  // The work comes from the review to the branch as its name is read, then leaves the rail as the links draw out from
  // where it stops.
  work(
    glideSteps(
      t,
      MX + WORK_TO_REVIEW,
      [
        [publishAt, BX + WORK_BRANCH],
        [publishAt + 0.6, BX + WORK_SETTLE],
      ],
      0.9,
    ),
    RAIL_Y,
    a * (1 - ramp(t, Math.max(publishAt + 0.6, eachAt), 0.4)),
  );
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
  word("that-version"),
  word("the-environment"),
  word("how-things-were-done-before"),
  word("a-set-period"),
];
/* The rail's ends, mirrored about the frame's axis, and its three stations at one spacing about it: the version going
 * live, real use and the question. The needs stand in one row of equal cells about the axis, under their rule, at a
 * pitch that holds the longest need — the English "How things were done before" — on one line, so no need is a wrap
 * that leaves a short line above. */
const RAIL_HALF = 720,
  RAIL_ENDS = [FRAME_AXIS - RAIL_HALF, FRAME_AXIS + RAIL_HALF],
  STATION_PITCH = 360,
  STATIONS = [FRAME_AXIS - STATION_PITCH, FRAME_AXIS, FRAME_AXIS + STATION_PITCH],
  CELL_PITCH = 430,
  CELL_X = [-1.5, -0.5, 0.5, 1.5].map((k) => FRAME_AXIS + k * CELL_PITCH),
  CELL_W = 400,
  BUS_Y = 630,
  MARK_Y = 690,
  ASK_R = 30,
  ASK_ABOVE = 11,
  ASK_CLEAR = 40,
  STATION_NAMES = RAIL_Y + 50,
  TAG_DX = 30,
  PERSON_ABOVE = 66,
  PERSON_LINK = [30, 10],
  NAME_LINK_GAP = 12,
  STUB = 34,
  NEED_NAME_DY = 40;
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
  const [X0, X1] = RAIL_ENDS,
    [TX, UX, QX] = STATIONS,
    QY = RAIL_Y - ASK_ABOVE,
    NAMES = STATION_NAMES,
    ats = [versionAt, envAt, baseAt, periodAt],
    v = a * named(t, liveAt),
    q = a * named(t, worksAt),
    u = a * named(t, useAt),
    hung = a * named(t, versionAt);
  // The rail leaves room for the question and runs on past it to its end.
  journeyRail(X0, QX - ASK_CLEAR, { alpha: a });
  journeyRail(QX + ASK_CLEAR, X1, { alpha: a });
  railFlow(t, X0, QX - ASK_CLEAR, { alpha: a });
  tagIcon(TX - TAG_DX, RAIL_Y, 64, 34, { alpha: v, color: P.ink });
  nameText(word("the-version-is-live"), TX, NAMES, { alpha: v });
  person(UX, RAIL_Y - PERSON_ABOVE, { size: 1.15, alpha: u });
  link(UX, RAIL_Y - PERSON_LINK[0], UX, RAIL_Y - PERSON_LINK[1], {
    alpha: u,
    draw: { t, at: useAt + 0.05 },
  });
  nameText(word("real-use"), UX, NAMES, { alpha: u });
  askIcon(QX, QY, ASK_R, { alpha: q, color: P.ink });
  nameText(word("whether-it-works"), QX, QY - ASK_R - NAME_GAP, {
    valign: "bottom",
    alpha: q,
  });
  const benefit = nameText(word("actual-benefit"), QX, NAMES, {
    alpha: a * named(t, benefitAt),
  });
  // What a claim of actual benefit needs hangs from its name: the rule drops and spans the row as the first need is
  // named, and each need's stub, mark and name arrive on its own words.
  link(QX, benefit.bottom + NAME_LINK_GAP, QX, BUS_Y, {
    alpha: hung,
    draw: { t, at: versionAt + 0.05 },
    end: false,
  });
  line(CELL_X[0], BUS_Y, CELL_X.at(-1), BUS_Y, { color: P.line, alpha: hung, width: 2 });
  NEEDS().forEach((need, i) => {
    const x = CELL_X[i],
      n = a * named(t, ats[i]);
    line(x, BUS_Y, x, MARK_Y - STUB, { color: P.line, alpha: n, width: 2 });
    needMark(i, x, MARK_Y, n);
    nameText(need, x, MARK_Y + NEED_NAME_DY, {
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
const PATH_START = 880,
  NAMES_APART = 56,
  NAME_WRAP = 280,
  HANDOVER_WRAP = 360,
  DOCS_X = 1400,
  HERE_DX = 40,
  PATH_GAP = 20,
  STRETCH_GAP = 40,
  STRETCH_HALF = 50,
  NAME_DY = 30,
  LINK_GAP = 10,
  NAME_LINK_DY = 18,
  NY = 700,
  DOC = [40, 52];
const HANDOVER = word("handover-to-another-agent"),
  DROPPED = word("the-dropped-push"),
  PATH = word("the-path-ethos-is-designed-for");
/* The five stretches and the centres of the three named ones, from the names' widths. */
function stretches() {
  const here = PATH_START + HERE_DX,
    pathLeft = here + PATH_GAP,
    wB = nameWidth(HANDOVER, HANDOVER_WRAP),
    [wE, wP] = [DROPPED, PATH].map((v) => nameWidth(v, NAME_WRAP)),
    PX = pathLeft + wP / 2,
    EX = pathLeft - NAMES_APART - wE / 2,
    BX = EX - wE / 2 - NAMES_APART - wB / 2,
    E = [2 * EX - (PATH_START - STRETCH_GAP), PATH_START - STRETCH_GAP],
    B = [BX - STRETCH_HALF, BX + STRETCH_HALF];
  return {
    here,
    centres: [BX, EX, PX],
    parts: [
      [RAIL_ENDS[0], B[0] - STRETCH_GAP],
      B,
      [B[1] + STRETCH_GAP, E[0] - STRETCH_GAP],
      E,
      [PATH_START, RAIL_ENDS[1]],
    ],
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
  nameText(word("from-here-on"), HERE, RAIL_Y - NAME_DY, {
    valign: "bottom",
    alpha: a * named(t, hereAt),
  });
  // English names the path as its clause begins, within its words' lead, so the overview is full by 70% of 08.5.
  const db = nameText(PATH, PX, RAIL_Y + NAME_DY, {
    valign: "top",
    width: NAME_WRAP,
    alpha: a * ramp(t, pathAt - (en ? 1.15 : 0.15), 0.4),
  });
  const hb = nameText(HANDOVER, BX, RAIL_Y + NAME_DY, {
    valign: "top",
    width: HANDOVER_WRAP,
    alpha: h,
  });
  const eb = nameText(DROPPED, EX, RAIL_Y + NAME_DY, {
    valign: "top",
    width: NAME_WRAP,
    alpha: dp,
  });
  // No stretch has completed acceptance, as its own documents say. One rule leaves the documents leftwards under the
  // names and rises to each: to the path ETHOS is designed for, already named, as they arrive, and to the handover and
  // the dropped push as each is named, so they never stand alone; the rule leaves them as the rail's links leave their
  // marks, so all are one mark. What they say hangs one gap under them on its words. The first rise is long, and at the
  // tip pace it would reach its name about 0.9 s after the documents stand, so it sets off DRAW_LEAD before their words,
  // unseen until their ink rises, and reaches the name within half a second.
  const docs = a * named(t, docsAt),
    from = DOCS_X - DOC[0] / 2 - LINK_GAP;
  docMark(DOCS_X - DOC[0] / 2, NY - DOC[1] / 2, DOC[0], DOC[1], { alpha: docs, rows: 3 });
  [
    [PX, db, docs, docsAt - DRAW_LEAD],
    [BX, hb, h, handoverAt + 0.05],
    [EX, eb, dp, droppedAt + 0.05],
  ].forEach(([x, name, alpha, at]) =>
    link(from, NY, x, name.bottom + NAME_LINK_DY, { route: "hv", alpha, draw: { t, at } }),
  );
  nameText(word("acceptance-not-yet-complete"), DOCS_X, NY + DOC[1] / 2 + NAME_GAP, {
    valign: "top",
    alpha: acc,
  });
}
