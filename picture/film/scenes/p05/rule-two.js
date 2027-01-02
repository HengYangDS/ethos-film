/* Part 05, rule two (05.3, 05.5 and 05.7): distinguish only what changes action. Its heading brings the mark's two
 * passages, drawn out from the origin on its words, one per kind of next step. The planes are separate planes of
 * evidence, each permitting its own next step; one passing never means another has; a "done" names what was verified.
 * A judgment has three outcomes and only pass lets the work go ahead; the checks with no result are unknown, so whether
 * there is a problem stays open. A sixth distinction that changes no action is never added. The stack of planes moves aside once
 * and then only shifts as each stage builds beside it, so what stands is balanced on the content centre and the
 * argument reads as one picture changing on its words. */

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
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { mix, ramp, soon } from "filmkit/timing/easing.js";
import { glideShare } from "../../timing/pauses.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";
import { card, linkSet, verdictMark } from "../p04/marks.js";
import { CLAIM_DATUM, CLAIM_H, CLAIM_RADIUS, claimPanel } from "../claim.js";
import {
  PLANE_H,
  PLANE_PAD,
  PLANE_STATE_INSET,
  PLANE_STEP,
  PLANE_TEXT_W,
  PLANE_TOP_OFFSET,
  PLANE_W,
  PLANES_TOP,
  planeStack,
  planeTop,
} from "./planes.js";
const TOP = PLANES_TOP,
  ASIDE = 600;
/* The middle of plane `i`'s row, the local proof at the base (planeTop), and the middle of the stack's `k`-th row from
 * its top, for a list that reads down beside it. */
const rowOf = (top, i) => planeTop(top, i) + PLANE_H / 2;
/* The planes' next steps: each plane's step stands `STEPS[i]` px beyond the stack's right edge on its row, a ring of
 * STEP_R, so the steps rise as a staircase from the local proof's, the nearest, at the base. Their heading hangs over
 * the staircase, left-aligned on the first step's left edge as the stack's heading is on the stack's, on the same
 * line. */
const STEP_FIRST = 14,
  STEP_PITCH = 18,
  STEPS = [0, 1, 2, 3, 4].map((k) => STEP_FIRST + k * STEP_PITCH),
  STEP_R = 12;
const stepsName = () => word("a-different-next-step");
/* How far right of the stack's right edge the staircase reaches. The steps stay within the margin the frame's box
 * gate leaves a 700 px stack on the content centre (50 px each side): fanned to 280 px they reached 300 px past the
 * stack, and centring the stack with them slid it 201 px left, where its ink stood 134 px left of the centre for the
 * stage's last second (English, 15 December 2026). */
/* The stack stands on the content centre through the scene: its own ink sits 63 px left of its box, and the steps'
 * light ink cannot balance a slide sideways. */
const separateX = () => FRAME_AXIS - PLANE_W / 2;
/* A judgment's three outcomes and their conditions, in each edition. */
export const outcomeNames = () => [word("pass"), word("block"), word("unknown")];
export const outcomeQuals = () => [
  [word("lets-work-go-ahead")],
  [word("a-conflict-explicit-failure-or-warning")],
  [word("missing-or-unverifiable")],
];
/* The outcomes list's columns, from the stack's left edge: the list's mark at `mark`, the names after it, and the
 * conditions in one column after the widest name. The heading's qualifier stands in that column (`heading`), or after
 * its term (`natural`) where the term ends past it, so the heading row reads on the list's grid. */
const OUTCOME_GAP = 80,
  OUTCOME_MARK_R = 18;
export function outcomesColumns() {
  const mark = PLANE_W + OUTCOME_GAP,
    names = mark + OUTCOME_MARK_R + NAME_GAP,
    quals = names + Math.max(...outcomeNames().map((v) => measure(v, LABEL))) + TERM_GAP,
    natural = mark - OUTCOME_MARK_R + measure(word("a-judgment")) + TERM_GAP;
  return { mark, names, quals, natural, heading: Math.max(quals, natural) };
}
/* The parts of the outcomes list, each with how far right it reaches from the stack's left edge: the heading's term,
 * its qualifier, which stands in its column from its words (outcomesColumns), then each name, each condition and "it
 * waits", a second line of unknown's condition. `c` gives when each arrives. */
export function outcomesParts(c) {
  const col = outcomesColumns(),
    names = outcomeNames(),
    quals = outcomeQuals(),
    qualifier = measure(word("only-three-outcomes"), NOTE);
  return [
    [c.first4, col.mark - OUTCOME_MARK_R + measure(word("a-judgment"))],
    [c.three, col.heading + qualifier],
    ...[c.pass, c.block, c.unknown].map((at, i) => [at, col.names + measure(names[i])]),
    ...[c.ahead, c.conflict, c.missing].map((at, i) => [
      at,
      col.quals + measure(quals[i].join(""), NOTE),
    ]),
    [c.never, col.quals + measure(word("it-waits"), NOTE)],
  ];
}
/* How far right a row of parts, each [when it arrives, how far it reaches], reaches at t as they build: a part that
 * reaches further than those before it widens the whole, gliding from just after its words (reachAt). */
export function buildingReach(t, parts) {
  const [first, ...rest] = [...parts].sort((a, b) => a[0] - b[0]);
  return reachAt(t, first[1], rest);
}
/* Rule two's heading, in the rules' shared place: its glyph adds the two passages, which draw out from the origin as the
 * rule is named, from the heading's first frame, so the glyph stands whole beside its number before the statement
 * arrives and the two never stand apart. The scene draws it once over 05.3's two stages, which stand under it on the
 * frame's centre while it stays in its place. */
export function ruleTwoHeading(t, c, g) {
  ruleHeading(t, {
    number: word("rule-two"),
    numberAt: c.first3,
    statement: word("distinguish-only-what-changes-action"),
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
/* 05.3 Separate planes of evidence: on "a different next step" each plane gains its own step at a different reach, one
 * mark of links, and the stack moves aside with its steps to where the two stand centred together; the local proof's
 * step, the one that passed, is open. */
export function separateStage(s, t, c, g) {
  const x = separateX(),
    nx = x + PLANE_W,
    reach = STEPS,
    steps = g * named(t, c.nextStep),
    q = flowClock(t);
  planeStack(t, x, TOP, { alpha: g });
  nameText(word("separate-planes-of-evidence"), x, TOP - NAME_GAP, {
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
/* 05.3 One passing never means another has: the sentence that says "done" stands under the stack, its link running up
 * to the one plane verified; the local proof's check beats and the inference to another plane is refused. The stack
 * comes from where its steps left it, keeping its name, and from the cut it and the sentence glide aside together as
 * one group. The steps leave at the cut with their name, the two as one mark.
 *
 * The sentence stands under the planes, centred on them, rather than a link's run beside them: a 384 px sentence (489
 * in English) right of the 700 px stack stretched the picture's box 500 px further than its ink reached, and the
 * picture's mass stood 137 px left of the content centre in Chinese and 145 in English for the stage's whole length
 * (14 December 2026). Under the planes the two stand on one column, and the link to the local proof's plane is short.
 * Under the refused inference the sentence would end past the safe area's foot at y 920, so the stack rises
 * VERIFIED_LIFT as it glides aside. */
const VERIFIED_LIFT = 24,
  STACK_BELOW = 15,
  PANEL_TOP_GAP = 15,
  PANEL_DROP = 12,
  PANEL_LIFT = 1;
export function verifiedStage(s, t, c, g) {
  // The stage stands from its cut, so the stack sets off from where the separate stage left it on the cut's own frame,
  // not 0.18 s into the glide (16 December: the first frame moved it 4 px across and 9 px up, a jump of 12 px).
  const cut = c.first3b + STAGE_CUT,
    aside = glideShare(t, cut, Math.hypot(separateX() - ASIDE, VERIFIED_LIFT), 0.45),
    x = mix(separateX(), ASIDE, aside),
    top = TOP - VERIFIED_LIFT * aside,
    one = rowOf(top, 0);
  planeStack(t, x, top, { alpha: g });
  nameText(word("separate-planes-of-evidence"), x, top - NAME_GAP, {
    align: "left",
    valign: "bottom",
    alpha: g,
  });
  // The check beats on the cut, where its stage stands: on the word it beat 0.18 s before the stage was drawn, so its
  // ring rose to 98 ink in the stage's first frame (16 December).
  beats(t, x + PLANE_W - PLANE_STATE_INSET, one, 24, [cut], { alpha: g });
  rejectedName(word("another-has-passed"), x + PLANE_W / 2, top + 5 * PLANE_STEP + STACK_BELOW, {
    alpha: g * named(t, c.another),
    mark: ramp(t, c.another + 0.35, 0.35),
  });
  // The sentence stands under the stack, centred on it, and its link runs up to the local proof's plane.
  const refusedAt = top + 5 * PLANE_STEP + STACK_BELOW,
    PX = x + PLANE_W / 2,
    // The sentence's foot cleared the safe area only once the glide's lift reached it: on the cut's frames, before the
    // lift, its second line ended at y 922 against the safe area's 920 (16 December). It stands 1 px higher: at 8 px
    // the frame audit's mark floor (0.3 em) gated the rejected name above it and the panel's top edge, 2.6 px apart;
    // the rejected name stands 3 px higher too, and the panel 1 px higher keeps that gap over the floor.
    PY = refusedAt + PANEL_TOP_GAP + PANEL_DROP + CLAIM_H / 2 - PANEL_LIFT,
    // The panel and its sentence rise rather than stand at full ink in the cut's first frame (16 December: 232 ink
    // within one frame at a declared cut). From the cut its outline crossed the caption band's rows for 0.2 s while
    // the stack rose (60 fps frames, zh 420.500–420.683 s and en 423.700–423.867 s; 17 December), which the rendered
    // pair's band scan refused, so the fade starts 0.28 s after the cut: its first painted frame stands 6 px clear of
    // the band's top row (zh y 921.7, en y 921.3).
    edge = claimPanel(t, PX, PY, { alpha: g * ramp(t, cut + 0.28, 0.4) }),
    verified = g * named(t, c.verified);
  beats(t, edge.left, PY, 20, [c.saysDone], { alpha: g });
  // The link leaves the panel's top edge where its straight run ends, at the corner radius, and meets the
  // local proof plane on its bottom edge; a bounding-box corner would start it off the rounded outline.
  link(
    edge.right - CLAIM_RADIUS,
    edge.top,
    x + PLANE_W - PLANE_STATE_INSET,
    top + 4 * PLANE_STEP + PLANE_H,
    {
      route: "hv",
      alpha: g * named(t, c.tell),
      draw: { t, at: c.tell + 0.05 },
      flow: flowClock(t),
    },
  );
  nameText(word("verified-this-time"), edge.right + CLAIM_DATUM + NAME_GAP, PY, {
    align: "left",
    alpha: verified,
  });
}
/* 05.5 Three outcomes: under the stack a judgment's three outcomes stand, each with its mark at the stack's right
 * edge where a plane's state stands, its name at the stack's left and its condition in one column after the widest
 * name; while unknown, the work waits. The list stands under the stack, not beside it: a 700 px stack carries 2726 lit
 * cells whose ink sits 63 px left of its box, so a list beside it can balance neither the frame's mass nor its box
 * (beside it the ink stood 173 px left of the centre, English, 15 December 2026), while a column centred on the stack
 * does. The stack rises to the top of the frame and stays on the content centre. The checks with no result are linked
 * to unknown down the margin the marks leave outside the stack's right edge, and whether there is a problem stands open
 * under the list with unknown's mark. Each part stands in its place from its words, so nothing moves as the list builds
 * (zh-R16-08). */
const OUTCOMES_TOP = 300,
  ROW_PITCH = 46,
  MARK_INSET = 42,
  HEAD_DROP = 24,
  ROW_TOP = 36,
  OPEN_GAP = 17,
  OPEN_R = 18;
export function outcomesStage(s, t, c, g) {
  const top = OUTCOMES_TOP,
    x = FRAME_AXIS - PLANE_W / 2,
    // Each outcome's mark stands before its name, where 05.6 returns the row. A mark at the row's far end reached no
    // name within the 240 px a name covers along its row (16 December: block and unknown waited 9.03 s).
    mx = x + MARK_INSET,
    nameLeft = mx + OUTCOME_MARK_R + NAME_GAP,
    stateMark = x + PLANE_W - PLANE_STATE_INSET,
    em = labelSize(LABEL),
    names = outcomeNames(),
    quals = outcomeQuals(),
    kinds = ["pass", "block", "unknown"],
    ats = [c.pass, c.block, c.unknown],
    qualAts = [c.ahead, c.conflict, c.missing],
    headY = top + 5 * PLANE_STEP + HEAD_DROP,
    ys = [1, 2, 3].map((k) => headY + ROW_TOP + (k - 1) * ROW_PITCH),
    // The conditions stand in one column after the widest outcome's name. The heading's qualifier follows its name;
    // where that place falls within an em of the column, the column moves to it, so the two read as one edge.
    heading = [word("a-judgment")],
    column = nameLeft + Math.max(...names.map((v) => measure(v))) + TERM_GAP,
    natural = nameLeft + measure(heading[0]) + TERM_GAP,
    shared = Math.abs(natural - column) <= em,
    qualLeft = shared ? Math.max(natural, column) : column,
    waitsY = ys[2] + labelSize(NOTE) * LEADING + 14;
  planeStack(t, x, top, { alpha: g });
  // The heading opens the names' column, so the marks stand in a gutter of their own.
  termRow(
    t,
    heading,
    [c.first4],
    [word("only-three-outcomes")],
    [c.three],
    nameLeft,
    headY - em / 2,
    {
      alpha: g,
      width: PLANE_TEXT_W,
      qualLeft: shared ? qualLeft : null,
    },
  );
  const restated = [[c.onlyPass], [c.isBlock], [c.isUnknownToo]];
  ats.forEach((at, i) => {
    verdictMark(kinds[i], mx, ys[i], OUTCOME_MARK_R, { alpha: g * ramp(t, at - 0.15, 0.4) });
    beats(t, mx, ys[i], 26, restated[i], { alpha: g });
    termRow(t, [names[i]], [at], quals[i], [qualAts[i]], nameLeft, ys[i] - em / 2, {
      alpha: g * listLevel(t, ats, i),
      set: "outcomes",
      width: PLANE_TEXT_W,
      qualLeft,
    });
  });
  nameText(word("it-waits"), qualLeft, waitsY, {
    align: "left",
    size: NOTE,
    color: P.muted,
    alpha: g * named(t, c.never),
  });
  // The example: the checks on GitLab and GitHub, with no result yet, are unknown. Its state mark flashes on the
  // words, the same unknown ring the outcomes' row carries, so the one names the other without a drawn link.
  const two = rowOf(top, 1);
  beats(t, stateMark, two, 22, [c.example, c.notYet, c.isUnknown], { alpha: g });
  // Without a result nobody can say whether there is a problem: the question stands open under the list in the
  // voice's words, after the unknown mark that 未知 carries, the two centred together on the stack, the mark 17 px
  // clear of the waiting under unknown.
  const open = word("whether-there-is-a-problem"),
    openY = waitsY + labelSize(NOTE) / 2 + OPEN_GAP + OPEN_R,
    centred = x + PLANE_W / 2 - (2 * OPEN_R + NAME_GAP + measure(open)) / 2,
    // A name whose left edge would fall within an em of the conditions' column stands on it instead.
    openLeft =
      Math.abs(centred + 2 * OPEN_R + NAME_GAP - qualLeft) <= em
        ? qualLeft - 2 * OPEN_R - NAME_GAP
        : centred,
    asked = g * named(t, c.anyProblem);
  verdictMark("unknown", openLeft + OPEN_R, openY, OPEN_R, { alpha: asked });
  nameText(open, openLeft + 2 * OPEN_R + NAME_GAP, openY, { align: "left", alpha: asked });
}
/* 05.7 A distinction that changes no action is never added: a sixth plane is offered under the five, refused and left
 * dashed, one more thing to keep track of; the five that matter stand held by a bracket at their foot and named under
 * it. The column stands on the content centre from the sixth plane's offer to the last word: a bracket and its name
 * at the stack's right made the box's centre stand 147 px right of the ink's, which no translation could bring within
 * both the mass and the box rule, since only the composition sets that gap (English, 15 December 2026); a bracket
 * under the five and a name centred under it keep the column's ink on its own centre. */
const REFUSED_TOP = 320,
  FIVE_FOOT = REFUSED_TOP + 4 * PLANE_STEP + PLANE_H,
  MATTER_BRACKET_Y = FIVE_FOOT + 22,
  MATTER_NAME_Y = MATTER_BRACKET_Y + 32,
  SIXTH_TOP = MATTER_NAME_Y + 48,
  SIXTH_TEXT_W = PLANE_W - 80,
  BRACKET_TICK = 12;
export function refusedStage(s, t, c, g) {
  const matterName = word("the-ones-that-matter"),
    x = FRAME_AXIS - PLANE_W / 2,
    offered = g * named(t, c.distinction),
    refused = soon(t, c.never2 + 0.05, 0.5),
    matter = g * named(t, c.matter);
  planeStack(t, x, REFUSED_TOP, { alpha: g });
  card(x, SIXTH_TOP, PLANE_W, PLANE_H, { alpha: offered * mix(1, 0.7, refused), dash: [8, 9] });
  termRow(
    t,
    [word("a-distinction")],
    [c.distinction],
    [word("that-would-not-change-any-action")],
    [c.sixth],
    x + PLANE_PAD,
    SIXTH_TOP + PLANE_H / 2 - PLANE_TOP_OFFSET,
    { alpha: g * mix(1, 0.62, refused), width: SIXTH_TEXT_W },
  );
  cross(x + PLANE_W - PLANE_STATE_INSET, SIXTH_TOP + PLANE_H / 2, 22, {
    color: P.ink,
    alpha: g * refused,
    width: 3.5,
  });
  beats(t, x + PLANE_W - PLANE_STATE_INSET, SIXTH_TOP + PLANE_H / 2, 22, [c.changesNone], {
    alpha: g,
  });
  nameText(word("one-more-thing-to-keep-track-of"), FRAME_AXIS, SIXTH_TOP + PLANE_H + NAME_GAP, {
    valign: "top",
    alpha: g * named(t, c.oneMore),
  });
  // The five that matter: a bracket under their width at their foot, named on its words centred under it.
  stroke(
    () => {
      ctx.moveTo(x, MATTER_BRACKET_Y - BRACKET_TICK);
      ctx.lineTo(x, MATTER_BRACKET_Y);
      ctx.lineTo(x + PLANE_W, MATTER_BRACKET_Y);
      ctx.lineTo(x + PLANE_W, MATTER_BRACKET_Y - BRACKET_TICK);
    },
    { color: P.ink, alpha: matter, width: 2.5 },
  );
  nameText(matterName, FRAME_AXIS, MATTER_NAME_Y, {
    align: "center",
    alpha: matter,
  });
}
