import { ctx } from "filmkit/canvas.js";
import { flowClock, link } from "../../drawing/links.js";
import { cross } from "../../drawing/symbols.js";
import { markLengths } from "../../drawing/mark.js";
import { dot, labelSize, measure, stroke } from "filmkit/drawing/strokes.js";
import { drawnShare } from "../../drawing/strokes.js";
import { ruleHeading } from "../../framing/rules.js";
import { named } from "filmkit/naming/lists.js";
import { beats, listLevel, reachAt } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { LEADING, TERM_GAP, nameText, rejectedName, termRow } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { mix, ramp, soon } from "filmkit/timing/easing.js";
import { glideShare } from "../../timing/pauses.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";
import { card, linkSet, verdictMark } from "../p04/marks.js";
import { CLAIM_DATUM, CLAIM_H, claimPanel } from "../claim.js";
import { PLANE_H, PLANE_STEP, PLANE_W, PLANES_TOP, planeStack, planeTop } from "./planes.js";
const TOP = PLANES_TOP,
  ASIDE = 600;
const rowOf = (top, i) => planeTop(top, i) + PLANE_H / 2;
const STEPS = [14, 32, 50, 68, 86],
  STEP_R = 12;
const stepsName = () => L("下一步都不同", "A different next step");
const separateX = () => 960 - PLANE_W / 2;
export const outcomeNames = () => L(["通过", "拦下", "未知"], ["Pass", "Block", "Unknown"]);
export const outcomeQuals = () =>
  L(
    [["允许动手"], ["有冲突、明确失败或警告"], ["缺了，或者无法核实"]],
    [
      ["lets work go ahead"],
      ["a conflict, explicit failure or warning"],
      ["missing or unverifiable"],
    ],
  );
export function outcomesColumns() {
  const mark = PLANE_W + 80,
    names = mark + 18 + NAME_GAP,
    quals = names + Math.max(...outcomeNames().map((v) => measure(v, LABEL))) + TERM_GAP,
    natural = mark - 18 + measure(L("一次判断的结果", "A judgment")) + TERM_GAP;
  return { mark, names, quals, natural, heading: Math.max(quals, natural) };
}
export function outcomesParts(c) {
  const col = outcomesColumns(),
    names = outcomeNames(),
    quals = outcomeQuals(),
    qualifier = measure(L("只分三种", "only three outcomes"), NOTE);
  return [
    [c.first4, col.mark - 18 + measure(L("一次判断的结果", "A judgment"))],
    [c.three, col.heading + qualifier],
    ...[c.pass, c.block, c.unknown].map((at, i) => [at, col.names + measure(names[i])]),
    ...[c.ahead, c.conflict, c.missing].map((at, i) => [
      at,
      col.quals + measure(quals[i].join(""), NOTE),
    ]),
    [c.never, col.quals + measure(L("暂不动手", "it waits"), NOTE)],
  ];
}
export function buildingReach(t, parts) {
  const [first, ...rest] = [...parts].sort((a, b) => a[0] - b[0]);
  return reachAt(t, first[1], rest);
}
export function ruleTwoHeading(t, c, g) {
  ruleHeading(t, {
    number: L("第二条准则", "Rule two"),
    numberAt: c.first3,
    statement: L("只在会改变行动的地方做区分", "Distinguish only what changes action"),
    statementAt: c.statement,
    size: 560,
    glyph: { datum: 1, passages: 1, boundary: 0 },
    shares: {
      datum: g,
      hole: 1,
      passages: drawnShare({ t, at: c.first3 + 0.2 }, markLengths(560).passage),
      boundary: 0,
    },
    alpha: g,
  });
}
export function separateStage(s, t, c, g) {
  const x = separateX(),
    nx = x + PLANE_W,
    reach = STEPS,
    steps = g * named(t, c.nextStep),
    q = flowClock(t);
  planeStack(t, x, TOP, { alpha: g });
  nameText(L("各自独立的证据", "Separate planes of evidence"), x, TOP - NAME_GAP, {
    align: "left",
    valign: "bottom",
    alpha: g * named(t, c.separate),
  });
  linkSet(
    reach.map((d, i) => [nx, rowOf(TOP, i), nx + d - STEP_R, rowOf(TOP, i), "hv"]),
    { alpha: steps, draw: { t, at: c.nextStep + 0.05 }, flow: q, end: false },
  );
  stroke(
    () =>
      reach.forEach((d, i) => {
        ctx.moveTo(nx + d + STEP_R, rowOf(TOP, i));
        ctx.arc(nx + d, rowOf(TOP, i), STEP_R, 0, Math.PI * 2);
      }),
    { color: P.ink, alpha: steps * ramp(t, c.nextStep + 0.3, 0.3), width: 2.5 },
  );
  dot(nx + reach[0], rowOf(TOP, 0), 6, {
    color: P.ink,
    alpha: steps * ramp(t, c.nextStep + 0.6, 0.3),
  });
  nameText(stepsName(), nx, TOP - NAME_GAP, {
    align: "right",
    valign: "bottom",
    alpha: steps,
  });
}
const VERIFIED_LIFT = 24;
export function verifiedStage(s, t, c, g) {
  // The stage stands from its cut, so the stack sets off from where the separate stage left it on the cut's own frame,
  // not 0.18 s into the glide (16 December: the first frame moved it 4 px across and 9 px up, a jump of 12 px).
  const cut = c.first3b + STAGE_CUT,
    aside = glideShare(t, cut, Math.hypot(separateX() - ASIDE, VERIFIED_LIFT), 0.45),
    x = mix(separateX(), ASIDE, aside),
    top = TOP - VERIFIED_LIFT * aside,
    one = rowOf(top, 0);
  planeStack(t, x, top, { alpha: g });
  nameText(L("各自独立的证据", "Separate planes of evidence"), x, top - NAME_GAP, {
    align: "left",
    valign: "bottom",
    alpha: g,
  });
  // The check beats on the cut, where its stage stands: on the word it beat 0.18 s before the stage was drawn, so its
  // ring rose to 98 ink in the stage's first frame (16 December).
  beats(t, x + PLANE_W - 36, one, 24, [cut], { alpha: g });
  rejectedName(
    L("另一样也通过", "Another has passed"),
    x + PLANE_W / 2,
    top + 5 * PLANE_STEP + 18,
    {
      alpha: g * named(t, c.another),
      mark: ramp(t, c.another + 0.35, 0.35),
    },
  );
  // The sentence stands under the stack, centred on it, and its link runs up to the local proof's plane.
  const refusedAt = top + 5 * PLANE_STEP + 18,
    PX = x + PLANE_W / 2,
    // The sentence's foot cleared the safe area only once the glide's lift reached it: on the cut's frames, before the
    // lift, its second line ended at y 922 against the safe area's 920 (16 December). It stands 8 px higher.
    PY = refusedAt + 15 + 12 + CLAIM_H / 2 - 8,
    // The panel and its sentence rise rather than stand at full ink in the cut's first frame (16 December: 232 ink
    // within one frame at a declared cut). From the cut its outline crossed the caption band's rows for 0.2 s while
    // the stack rose (60 fps frames, zh 420.500–420.683 s and en 423.700–423.867 s; 17 December), which the rendered
    // pair's band scan refused, so the fade starts 0.28 s after the cut: its first painted frame stands 6 px clear of
    // the band's top row (zh y 921.7, en y 921.3).
    edge = claimPanel(t, PX, PY, { alpha: g * ramp(t, cut + 0.28, 0.4) }),
    verified = g * named(t, c.verified);
  beats(t, edge.left, PY, 20, [c.saysDone], { alpha: g });
  link(edge.right, edge.top, x + PLANE_W - 36, top + 5 * PLANE_STEP, {
    route: "hv",
    alpha: g * named(t, c.tell),
    draw: { t, at: c.tell + 0.05 },
    flow: flowClock(t),
  });
  nameText(L("这一次确认过的", "Verified this time"), edge.right + CLAIM_DATUM + NAME_GAP, PY, {
    align: "left",
    alpha: verified,
  });
}
const OUTCOMES_TOP = 300,
  ROW_PITCH = 46;
export function outcomesStage(s, t, c, g) {
  const top = OUTCOMES_TOP,
    x = 960 - PLANE_W / 2,
    // Each outcome's mark stands before its name, where 05.6 returns the row. A mark at the row's far end reached no
    // name within the 240 px a name covers along its row (16 December: block and unknown waited 9.03 s).
    mx = x + 42,
    nameLeft = mx + 18 + NAME_GAP,
    stateMark = x + PLANE_W - 36,
    em = labelSize(LABEL),
    names = outcomeNames(),
    quals = outcomeQuals(),
    kinds = ["pass", "block", "unknown"],
    ats = [c.pass, c.block, c.unknown],
    qualAts = [c.ahead, c.conflict, c.missing],
    headY = top + 5 * PLANE_STEP + 24,
    ys = [1, 2, 3].map((k) => headY + 36 + (k - 1) * ROW_PITCH),
    // The conditions stand in one column after the widest outcome's name. The heading's qualifier follows its name;
    // where that place falls within an em of the column, the column moves to it, so the two read as one edge.
    heading = L(["一次判断的结果"], ["A judgment"]),
    column = nameLeft + Math.max(...names.map((v) => measure(v))) + TERM_GAP,
    natural = nameLeft + measure(heading[0]) + TERM_GAP,
    shared = Math.abs(natural - column) <= em,
    qualLeft = shared ? Math.max(natural, column) : column,
    waitsY = ys[2] + labelSize(NOTE) * LEADING;
  planeStack(t, x, top, { alpha: g });
  // The heading opens the names' column, so the marks stand in a gutter of their own.
  termRow(
    t,
    heading,
    [c.first4],
    L(["只分三种"], ["only three outcomes"]),
    [c.three],
    nameLeft,
    headY - em / 2,
    {
      alpha: g,
      width: PLANE_W - 90,
      qualLeft: shared ? qualLeft : null,
    },
  );
  const restated = [[c.onlyPass], [c.isBlock], [c.isUnknownToo]];
  ats.forEach((at, i) => {
    verdictMark(kinds[i], mx, ys[i], 18, { alpha: g * ramp(t, at - 0.15, 0.4) });
    beats(t, mx, ys[i], 26, restated[i], { alpha: g });
    termRow(t, [names[i]], [at], quals[i], [qualAts[i]], nameLeft, ys[i] - em / 2, {
      alpha: g * listLevel(t, ats, i),
      set: "outcomes",
      width: PLANE_W - 90,
      qualLeft,
    });
  });
  nameText(L("暂不动手", "it waits"), qualLeft, waitsY, {
    align: "left",
    size: NOTE,
    color: P.muted,
    alpha: g * named(t, c.never),
  });
  // The example: the checks on GitLab and GitHub, with no result yet, are unknown. Its state mark flashes on the
  // words, the same unknown ring the outcomes' row carries, so the one names the other without a drawn link.
  const two = rowOf(top, 1);
  beats(t, stateMark, two, 22, [c.example, c.notYet], { alpha: g });
  // Without a result nobody can say whether there is a problem: the question stands open under the list in the
  // voice's words, after the unknown mark that 未知 carries, the two centred together on the stack, the mark 14 px
  // clear of the waiting under unknown.
  const open = L("是否有问题", "Whether there is a problem"),
    openY = waitsY + labelSize(NOTE) / 2 + 14 + 18,
    centred = x + PLANE_W / 2 - (36 + NAME_GAP + measure(open)) / 2,
    // A name whose left edge would fall within an em of the conditions' column stands on it instead.
    openLeft =
      Math.abs(centred + 36 + NAME_GAP - qualLeft) <= em ? qualLeft - 36 - NAME_GAP : centred,
    asked = g * named(t, c.anyProblem);
  verdictMark("unknown", openLeft + 18, openY, 18, { alpha: asked });
  nameText(open, openLeft + 36 + NAME_GAP, openY, { align: "left", alpha: asked });
}
const REFUSED_TOP = 320,
  FIVE_FOOT = REFUSED_TOP + 4 * PLANE_STEP + PLANE_H,
  MATTER_BRACKET_Y = FIVE_FOOT + 22,
  MATTER_NAME_Y = MATTER_BRACKET_Y + 32,
  SIXTH_TOP = MATTER_NAME_Y + 48;
export function refusedStage(s, t, c, g) {
  const matterName = L("真正要紧的那几个", "The ones that matter"),
    x = 960 - PLANE_W / 2,
    offered = g * named(t, c.distinction),
    refused = soon(t, c.never2 + 0.05, 0.5),
    matter = g * named(t, c.matter);
  planeStack(t, x, REFUSED_TOP, { alpha: g });
  card(x, SIXTH_TOP, PLANE_W, PLANE_H, { alpha: offered * mix(1, 0.7, refused), dash: [8, 9] });
  termRow(
    t,
    L(["一个区分"], ["A distinction"]),
    [c.distinction],
    L(["改变不了任何行动"], ["that would not change any action"]),
    [c.sixth],
    x + 24,
    SIXTH_TOP + PLANE_H / 2 - 15,
    { alpha: g * mix(1, 0.62, refused), width: PLANE_W - 80 },
  );
  cross(x + PLANE_W - 36, SIXTH_TOP + PLANE_H / 2, 22, {
    color: P.ink,
    alpha: g * refused,
    width: 3.5,
  });
  beats(t, x + PLANE_W - 36, SIXTH_TOP + PLANE_H / 2, 22, [c.changesNone], { alpha: g });
  nameText(
    L("多一样要记住的东西", "One more thing to keep track of"),
    960,
    SIXTH_TOP + PLANE_H + NAME_GAP,
    {
      valign: "top",
      alpha: g * named(t, c.oneMore),
    },
  );
  // The five that matter: a bracket under their width at their foot, named on its words centred under it.
  stroke(
    () => {
      ctx.moveTo(x, MATTER_BRACKET_Y - 12);
      ctx.lineTo(x, MATTER_BRACKET_Y);
      ctx.lineTo(x + PLANE_W, MATTER_BRACKET_Y);
      ctx.lineTo(x + PLANE_W, MATTER_BRACKET_Y - 12);
    },
    { color: P.ink, alpha: matter, width: 2.5 },
  );
  nameText(matterName, 960, MATTER_NAME_Y, {
    align: "center",
    alpha: matter,
  });
}
