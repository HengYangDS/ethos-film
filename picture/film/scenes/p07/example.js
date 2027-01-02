/* 07.1-07.2 rule four in the example: the first Agent's script and sheet hand their obligations to the owners that
 * carry them and are retired; a script kept anyway returns months later and disagrees with the declared check. */

import { ctx } from "filmkit/canvas.js";
import { pipelineMark } from "../../drawing/examples.js";
import { FLOW_EVERY, flowClock, link } from "../../drawing/links.js";
import { box, dot, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { agent, check, clock, documentIcon, person } from "../../drawing/symbols.js";
import { askIcon, ledger, repoIcon, terminalIcon } from "../../drawing/workspace.js";
import { en, L } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import {
  growName,
  nameText,
  rejectedName,
  termRow,
  termRowLayout,
  wrapName,
} from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { cues } from "../../timing/cues.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { glideShare, glideStart, glideYield } from "../../timing/pauses.js";
/* The rows of the example's two makings and two owners, and the sizes of their marks. */
const R1 = 370,
  R2 = 620,
  SCRIPT = [200, 120],
  SHEET = [120, 160],
  OWNER = [170, 120],
  LIST = [140, 170];
export { SCRIPT };
/* The example's columns in its two pictures: the Agent, its makings and the owners, each at its place while the
 * makings show and while the owners carry the picture; a centred group stands FRAME_AXIS less half its reach. The
 * Agent's ring reaches AGENT_REACH either side; links turn LINK_MID right of the Agent and stop LINK_GAP short of the
 * marks they join, and the links between a making and its owner stop LINK_END_GAP short of each and draw back to
 * leads LEAD_IN inside the owners' edges. */
const AGENT_MAKINGS_X = 640,
  AGENT_OWNERS_X = 400,
  MAKING_MAKINGS_X = 1040,
  MAKING_OWNERS_X = 760,
  OWNER_MAKINGS_X = 1330,
  OWNER_OWNERS_X = 1150,
  AGENT_Y = 495,
  AGENT_RING = 52,
  AGENT_REACH = AGENT_RING + 1,
  LINK_MID = 125,
  LINK_GAP = 10,
  LINK_END_GAP = 12,
  LEAD_IN = 150,
  DUTY_INSET = 20,
  DUTY_ABOVE = 26,
  REFUSAL_X = 700,
  REFUSAL_SHIFT = 60;
/* The ghost stage's picture before its centring offset: the script at SCRIPT_X, the finder at FINDER_X and the
 * question at QUESTION_X, the declared check at CHECK_X, rising from the owners' place at 07.1's row R1 to GHOST_Y;
 * the results stand at RESULT_Y. The finder's name reaches at least FINDER_REACH either side of its axis, its link
 * leaves FINDER_LINK right of it, and names under the stage's marks hang GHOST_NAME_DROP below them. */
const SCRIPT_X = 640,
  FINDER_X = 390,
  FINDER_REACH = 30,
  FINDER_LINK = 40,
  FINDER_DROP = 8,
  QUESTION_X = 975,
  CHECK_X = 1310,
  GHOST_Y = 380,
  RESULT_Y = 625,
  GHOST_NAME_DROP = 60,
  MONTHS_RIGHT = 38,
  ASK_UP = 6;
/* A Change's task list: a document whose rows are tick boxes and lines, drawn as one stroke; its first `done` rows
 * are ticked at the ink `tick`, the last of them at `last`, so a list ticked one row at a time fades each tick in. Its
 * rows run from `first` of its height over `span` of it, and their lines end `reach` of its width right of its axis; a
 * list as large as a panel spreads its rows further, so they fill it. */
export const listRows = (y, h, rows = 4, first = 0.3, span = 0.55) =>
  Array.from({ length: rows }, (_, i) => y - h / 2 + h * (first + (span * i) / (rows - 1)));
export function taskList(
  x,
  y,
  w,
  h,
  {
    alpha = 1,
    rows = 4,
    done = 0,
    tick = 1,
    last = tick,
    first = 0.3,
    span = 0.55,
    reach = 0.3,
  } = {},
) {
  if (alpha < 0.01) return;
  documentIcon(x - w / 2, y - h / 2, w, h, { alpha, rows: 0 });
  const ys = listRows(y, h, rows, first, span);
  stroke(
    () =>
      ys.forEach((ry) => {
        ctx.roundRect(x - w * 0.32, ry - 7, 14, 14, 3);
        ctx.moveTo(x - w * 0.32 + 26, ry);
        ctx.lineTo(x + w * reach, ry);
      }),
    { color: P.muted, alpha, width: 2 },
  );
  ys.slice(0, done).forEach((ry, i) =>
    check(x - w * 0.32 + 7, ry, 18, { alpha: alpha * (i === done - 1 ? last : tick), width: 3 }),
  );
}
/* A result: a small table whose rows are bars, drawn as one stroke inside its outline. */
export function resultCard(x, y, rows, { alpha = 1, w = 170, h = 120 } = {}) {
  if (alpha < 0.01) return;
  box(x - w / 2, y - h / 2, w, h, { fill: P.row, stroke: P.ink, alpha, radius: 8, width: 2.5 });
  stroke(
    () => {
      for (let i = 0; i < rows; i++) {
        const ry = y - h / 2 + (h * (i + 1)) / (rows + 1);
        ctx.moveTo(x - w * 0.34, ry);
        ctx.lineTo(x + w * (i % 2 ? 0.16 : 0.32), ry);
      }
    },
    { color: P.muted, alpha, width: 2.5 },
  );
}
/* The declared check: the repository with its check inside, the owner of the obligation to deduplicate. */
function declaredCheck(x, y, alpha) {
  repoIcon(x, y, OWNER[0], OWNER[1], { alpha });
  check(x + 24, y + 10, 46, { alpha, width: 4 });
}
const CHECK_NAME = () => word("the-repository-s-own-declared-check");
/* The width within which the script's and the task list's names stand on one line in both editions. */
const NAME_WRAP = 420;
/* The example's context, its market-data pipeline, small at the top of the frame as 06.1 shows it once the second
 * Agent's view builds, and named as the example on the same side as there, one gap before its feed in the feed's row;
 * the two are centred together on the frame. It stands while the first Agent and its makings are told and leaves as
 * the owners arrive, before the obligations' names take the band under it. Its height keeps the opening, the context
 * over the first Agent, about 9% above the content centre two seconds into the thought, inside the reviewers' 12%, and
 * its records about 30 px clear of the script that arrives under them. */
const CONTEXT_W = 400,
  CONTEXT_Y = 250;
function exampleContext(alpha, flow) {
  const name = word("the-example"),
    // The pipeline spans its width about its centre.
    x = FRAME_AXIS + (NAME_GAP + measure(name)) / 2;
  pipelineMark(x, CONTEXT_Y, CONTEXT_W, { alpha, flow });
  nameText(name, x - CONTEXT_W / 2 - NAME_GAP, CONTEXT_Y, { align: "right", alpha });
}
/* 07.1. In the example, whose pipeline stands named at the top from the scene's first words until the owners arrive,
 * the first Agent stands centred on the frame, and each of its makings arrives on its own words at the end of a link that draws out from the
 * Agent with it, so no link stands without its making; the picture steps left as the owners arrive. Each obligation
 * passes from its making to its owner along a link on its words, a point flowing along it under the obligation's name. The makings and the Agent step back together on their word and leave
 * as keeping them just in case is refused where they stood; with the refusal each link draws back to a short lead into
 * its owner and the owners settle to the centre. Each of the three pictures, the Agent with its makings, the same with the owners, and the
 * owners with the refusal, is centred on the frame by its outer names; the Agent's picture glides left, as one unit,
 * from its centre alone on the words that bring the script. */
export function makings(s, t, a) {
  if (a <= 0) return;
  const [
    moveAt,
    exampleAt,
    agentAt,
    scriptAt,
    sheetAt,
    checkAt,
    dedupAt,
    listAt,
    progressAt,
    retireAt,
    caseAt,
  ] = cues(s, [
    ["仓库自己", "the repository's own"],
    ["在例子里", "In the example"],
    ["最早那个 Agent", "the first Agent"],
    ["临时的去重脚本", "temporary deduplication script"],
    ["进度表", "progress sheet"],
    ["仓库自己声明的检查", "declared check"],
    ["去重这项义务", "the obligation to deduplicate"],
    ["正式变更里的任务清单", "the official Change's task list"],
    ["接管了进度", "carries the progress"],
    ["撤除", "are retired"],
    ["以防万一", "just in case"],
  ]);
  // The makings step left as the words that bring the owners begin, so the declared check arrives clear of the script's
  // name, which stands on one line. On the words that retire them the makings and their Agent step back to the second
  // level, and they leave as keeping them just in case is refused where they stood, while the owners settle: the picture
  // changes once, from the makings to the refusal, and stays balanced through it.
  // The owners settle with the refusal and are settled by the thought's quiet (glideStart): the refusal comes on the
  // thought's last words, and a settle begun then would rest part-way through the quiet until 07.2 cuts in, the finished
  // picture standing over 50 px off centre (zh-R16-08). The makings leave over the settle's first 0.4 s, so the
  // obligations' names, which follow their owners, never pass over a making still shown.
  const owners = ownersShift(),
    settleWay = OWNER_MAKINGS_X + owners - OWNER_OWNERS_X,
    settleFrom = glideStart(caseAt + 0.05, settleWay, 0.6);
  const gone = a * mix(1, 0.58, ramp(t, retireAt + 0.05, 0.4)) * (1 - ramp(t, settleFrom, 0.4));
  // How far each column's marks and names reach either side of its axis.
  const agentHalf = Math.max(AGENT_REACH, measure(word("the-first-agent")) / 2),
    makingHalf = Math.max(
      SCRIPT[0] / 2,
      nameWidth(word("temporary-deduplication-script"), NAME_WRAP) / 2,
      measure(word("progress-sheet")) / 2,
    ),
    first = FRAME_AXIS - (AGENT_MAKINGS_X - agentHalf + MAKING_MAKINGS_X + makingHalf) / 2,
    owned = owners,
    // Before its makings arrive, the Agent stands alone at the frame's centre.
    alone = FRAME_AXIS - AGENT_MAKINGS_X,
    start = mix(alone, first, glideShare(t, scriptAt + 0.05, first - alone, 0.9)),
    // The makings step left by the film's structural glide over the making's way, the longer of the two; the owners
    // settle and the obligations' links draw back to their leads over the owners' way.
    lift = glideShare(t, moveAt + 0.05, MAKING_MAKINGS_X + first - MAKING_OWNERS_X - owned, 0.9),
    settle = glideShare(t, settleFrom, settleWay, 0.6);
  const AX = mix(AGENT_MAKINGS_X + start, AGENT_OWNERS_X + owned, lift),
    MX = mix(MAKING_MAKINGS_X + start, MAKING_OWNERS_X + owned, lift),
    OX = mix(OWNER_MAKINGS_X + owned, OWNER_OWNERS_X, settle),
    AY = AGENT_Y,
    flow = flowClock(t);
  // The example sets the scene for the Agent and its makings, and leaves with its name as the owners arrive.
  exampleContext(a * named(t, exampleAt) * (1 - ramp(t, checkAt + 0.05, 0.4)), flow);
  // The Agent and its place stand from the cut; its name may lead its clause by a fifth of a second, so the thought
  // is named within its first second.
  agent(AX, AY, { size: 1.5, alpha: gone });
  ring(AX, AY, AGENT_RING, { color: P.line, alpha: gone, width: 2 });
  nameText(word("the-first-agent"), AX, AY + AGENT_RING + NAME_GAP, {
    valign: "top",
    alpha: gone * ramp(t, agentAt - 0.35, 0.4),
    set: "07.1:makings",
  });
  // Its two makings, each at the end of a link that draws out from the Agent on the making's own words, its end point
  // and flow arriving with it.
  const sIn = gone * named(t, scriptAt),
    hIn = gone * named(t, sheetAt),
    // The links turn clear of the Agent's name at their left and of the script's name at their right.
    mid = AX + LINK_MID;
  link(AX + AGENT_RING, AY, MX - SCRIPT[0] / 2 - LINK_GAP, R1, {
    route: "hvh",
    mid,
    alpha: sIn,
    draw: { t, at: scriptAt + 0.05 },
    flow,
    flowEvery: FLOW_EVERY,
  });
  link(AX + AGENT_RING, AY, MX - SHEET[0] / 2 - LINK_GAP, R2, {
    route: "hvh",
    mid,
    alpha: hIn,
    draw: { t, at: sheetAt + 0.05 },
    flow: flowClock(t, 0.5),
    flowEvery: FLOW_EVERY,
  });
  // Each row of marks, a making and its owner, hangs its names from one baseline under the row's lower mark.
  const top1 = rowNameTop([R1 + SCRIPT[1] / 2, R1 + OWNER[1] / 2]),
    top2 = rowNameTop([R2 + SHEET[1] / 2, R2 + LIST[1] / 2]);
  terminalIcon(MX - SCRIPT[0] / 2, R1 - SCRIPT[1] / 2, SCRIPT[0], SCRIPT[1], { alpha: sIn });
  nameText(word("temporary-deduplication-script"), MX, top1, {
    valign: "top",
    width: NAME_WRAP,
    alpha: sIn,
    set: "07.1:makings",
  });
  ledger(MX, R2, SHEET[0], SHEET[1], { alpha: hIn });
  nameText(word("progress-sheet"), MX, top2, {
    valign: "top",
    alpha: hIn,
    set: "07.1:makings",
  });
  // The owners, each on its words.
  const cIn = a * named(t, checkAt),
    lIn = a * named(t, listAt);
  declaredCheck(OX, R1, cIn);
  nameText(CHECK_NAME(), OX, top1, {
    valign: "top",
    width: 300,
    alpha: cIn,
    set: "07.1:owners",
  });
  // The task list now carries the progress: its rows tick one by one, each fading in, while the voice speaks.
  const held = voiceTime(t) - voiceTime(progressAt) - 0.4,
    ticks = Math.min(4, Math.max(0, Math.floor(held / 1.2) + 1));
  taskList(OX, R2, LIST[0], LIST[1], {
    alpha: lIn,
    done: ticks,
    last: ticks < 4 || held < 4.4 ? Math.min(1, (held - 1.2 * (ticks - 1)) / 0.4) : 1,
  });
  nameText(word("the-official-change-s-task-list"), OX, top2, {
    valign: "top",
    width: NAME_WRAP,
    alpha: lIn,
    set: "07.1:owners",
  });
  // Each obligation passes from its making to its owner along a link under its name; when the makings retire, the
  // links draw back to short leads into their owners that start in one column, and their names follow them.
  const rows = [
    [
      R1,
      MX + SCRIPT[0] / 2,
      OX - OWNER[0] / 2,
      dedupAt,
      [word("obligation")],
      en ? [word("to-deduplicate")] : [],
    ],
    [R2, MX + SHEET[0] / 2, OX - LIST[0] / 2, progressAt, [word("progress")], []],
  ];
  const lead = Math.min(...rows.map(([, , to]) => to)) - LEAD_IN,
    spans = rows.map(([, from, to]) => [mix(from + LINK_END_GAP, lead, settle), to - LINK_END_GAP]);
  // The two names stand one above the other on one axis, the middle of their links, and stop short of the owners'
  // edges.
  const axis = Math.min(
    (spans[0][0] + spans[0][1] + spans[1][0] + spans[1][1]) / 4,
    ...rows.map(
      ([, , to, , term, qual]) =>
        to - DUTY_INSET - Math.max(measure(term[0]), ...qual.map((v) => measure(v, NOTE))) / 2,
    ),
  );
  rows.forEach(([y, , , at, term, qual], i) => {
    const shown = a * named(t, at);
    link(spans[i][0], y, spans[i][1], y, {
      alpha: shown,
      draw: { t, at: at + 0.05 },
      // The link's start draws back with the owners' settle, so its points give their pace up to that glide.
      flow: flowClock(t, 0.5 * i) - glideYield(t, settleFrom, settleWay, 0.6),
      flowEvery: FLOW_EVERY,
    });
    // A duty and its qualifier end one line over the link.
    termRow(
      t,
      term,
      [at],
      qual,
      [at],
      axis,
      y - DUTY_ABOVE - termRowLayout(term, qual, Infinity, false).height,
      {
        alpha: a,
        align: "center",
        inline: false,
        set: "07.1:duties",
      },
    );
  });
  // Kept just in case: refused where the makings stood. The English refusal, the wider, stands 60 px nearer the owners,
  // so the finished picture's box stays within the reviewers' 50 px with the example stepped left.
  rejectedName(word("just-in-case"), L(REFUSAL_X, REFUSAL_X + REFUSAL_SHIFT), AY, {
    alpha: a * named(t, caseAt),
    mark: ramp(t, caseAt + 0.3, 0.4),
  });
}
/* How far the Agent with its owners stands shifted so that, from the Agent's name to the owners' widest name, it is
 * centred on the frame. */
function ownersShift() {
  const agentHalf = Math.max(AGENT_REACH, measure(word("the-first-agent")) / 2),
    ownerHalf = Math.max(
      OWNER[0] / 2,
      nameWidth(CHECK_NAME(), 300) / 2,
      nameWidth(word("the-official-change-s-task-list"), NAME_WRAP) / 2,
    );
  return FRAME_AXIS - (AGENT_OWNERS_X - agentHalf + OWNER_MAKINGS_X + ownerHalf) / 2;
}
/* A kept script: its window as a dashed outline, an obsolete mark that no owner carries. */
function ghostScript(x, y, alpha) {
  const [w, h] = SCRIPT;
  box(x - w / 2, y - h / 2, w, h, {
    stroke: P.muted,
    alpha,
    radius: 10,
    width: 2.5,
    dash: [10, 8],
  });
  line(x - w / 2, y - h / 2 + 30, x + w / 2, y - h / 2 + 30, {
    color: P.line,
    alpha,
    dash: [10, 8],
  });
  [0, 1, 2].forEach((i) =>
    dot(x - w / 2 + 20 + i * 18, y - h / 2 + 15, 4, { color: P.muted, alpha }),
  );
}
/* The width of a name as nameText sets it: its widest line once wrapped to `width`. */
export const nameWidth = (v, width = Infinity, size = LABEL) =>
  Math.max(...wrapName(v, width, size).map((line) => measure(line, size)));
/* 07.2. The declared check keeps its name and steps right; the script, kept, comes back as a ghost on its words,
 * months passing on a clock at its corner, and someone takes it up. Each result stands under its source, the second
 * named as differing, and a question between them asks which to trust. The finished picture is centred on the frame
 * by its outer names, the finder's on the left and the check's on the right. Until the finder comes, the script and
 * the check stand alone in their places of that picture, the two centred on the frame: the check steps there from
 * where 07.1 left it as the script returns, rising to the script's row so their names share one baseline, and the
 * picture glides to its own centre, as one unit, on the words that bring the finder. */
export function ghost(s, t, a) {
  if (a <= 0) return;
  const [backAt, monthsAt, foundAt, useAt, resultAt, differAt, trustAt] = cues(s, [
    ["这个脚本如果留着", "If the script stays"],
    ["过几个月", "months later"],
    ["又被人找出来用", "someone may find it"],
    // English says what the finder does with it after "months later"; Chinese says it in the finder's clause.
    ["又被人找出来用", "and use it"],
    ["脚本算出的结果", "its results"],
    ["不一样", "differ"],
    ["该信哪一个", "which to trust"],
  ]);
  // English names the finder in two parts, each joining on its own words, as 08.8's remedy does.
  const FOUND = en
      ? [word("someone-may-find-it"), word("and-use-it")]
      : word("someone-may-find-it-and-use-it"),
    left = Math.min(FINDER_X - FINDER_REACH, FINDER_X - nameWidth(FOUND, 220) / 2),
    right = Math.max(CHECK_X + OWNER[0] / 2, CHECK_X + nameWidth(CHECK_NAME(), 300) / 2),
    DX = FRAME_AXIS - (left + right) / 2,
    // Until the finder comes, the script and the check stand alone in their places of the finished picture, the two
    // together centred on the frame, from the script's left edge to the check's outer edge.
    ALONE = FRAME_AXIS - (SCRIPT_X - SCRIPT[0] / 2 + right) / 2;
  const rise = glideShare(
      t,
      backAt + 0.2,
      Math.hypot(CHECK_X + ALONE - OWNER_OWNERS_X, GHOST_Y - R1),
      0.9,
    ),
    off = mix(ALONE, DX, glideShare(t, foundAt + 0.05, DX - ALONE, 0.9)),
    CX = mix(OWNER_OWNERS_X, CHECK_X + off, rise),
    CY = mix(R1, GHOST_Y, rise),
    GX = SCRIPT_X + off,
    FX = FINDER_X + off,
    QX = QUESTION_X + off,
    Y = GHOST_Y,
    RY = RESULT_Y;
  declaredCheck(CX, CY, a);
  nameText(CHECK_NAME(), CX, CY + OWNER[1] / 2 + NAME_GAP, { valign: "top", width: 300, alpha: a });
  const g = a * named(t, backAt),
    m = a * named(t, monthsAt);
  ghostScript(GX, Y, g);
  // Months pass on the clock at the script's corner, its hand advancing while the voice speaks.
  clock(GX + SCRIPT[0] / 2, Y - SCRIPT[1] / 2, 22, {
    hand: ((voiceTime(t) - voiceTime(monthsAt)) * 0.45) % 1,
    alpha: m,
  });
  nameText(word("the-script"), GX, Y + SCRIPT[1] / 2 + NAME_GAP, {
    valign: "top",
    alpha: g,
  });
  nameText(word("months-later"), GX + SCRIPT[0] / 2 + MONTHS_RIGHT, Y - SCRIPT[1] / 2, {
    align: "left",
    alpha: m,
  });
  // Someone takes the script up.
  const f = a * named(t, foundAt);
  person(FX, Y + FINDER_DROP, { size: 1.3, alpha: f });
  link(FX + FINDER_LINK, Y, GX - SCRIPT[0] / 2 - LINK_GAP, Y, {
    alpha: f,
    draw: { t, at: foundAt + 0.05 },
  });
  if (en)
    growName(t, FOUND, [foundAt, useAt], FX, Y + GHOST_NAME_DROP + NAME_GAP, {
      align: "center",
      width: 220,
      alpha: a,
      build: true,
    });
  else
    nameText(FOUND, FX, Y + GHOST_NAME_DROP + NAME_GAP, {
      valign: "top",
      width: 220,
      alpha: f,
    });
  // The two results, and the question between them.
  const r1 = a * named(t, resultAt),
    r2 = a * named(t, differAt),
    q = a * named(t, trustAt);
  resultCard(GX, RY, 3, { alpha: r1 });
  nameText(word("its-results"), GX, RY + GHOST_NAME_DROP + NAME_GAP, {
    valign: "top",
    alpha: r1,
  });
  resultCard(CX, RY, 4, { alpha: r2 });
  nameText(word("the-check-s-results"), CX, RY + GHOST_NAME_DROP + NAME_GAP, {
    valign: "top",
    alpha: r2,
  });
  askIcon(QX, RY - ASK_UP, 30, { alpha: q, color: P.ink });
  nameText(word("which-to-trust"), QX, RY + GHOST_NAME_DROP + NAME_GAP, {
    valign: "top",
    alpha: q,
  });
}
