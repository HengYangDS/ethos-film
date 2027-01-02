/* Part 05 opening (05.1-05.2): the Agent's sentence returns and, by ETHOS's rules, is taken apart into its planes of
 * evidence, stacked: the local proof has passed, so the work may move forward locally; the checks on GitLab and GitHub
 * have no result yet; nothing is released, no one uses it, and there is no observation of actual benefit. Each plane
 * arrives on its words with its state at the place it keeps: the stack builds upward in place, the local proof at its
 * base and each later plane one step above the one before, so no plane moves once shown, and from the first plane the
 * claim at the top and the base bound the picture as the whole stack will (zh-R16-05, EN-R16-05). */

import { FLOW_EVERY, flowClock, link } from "../../drawing/links.js";
import { labelSize } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { listLevel } from "../../naming/lists.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameText, termRow } from "../../naming/names.js";
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
import { glideShare, glideYield } from "../../timing/pauses.js";
import { agents, card, verdictMark } from "../p04/marks.js";
import { CLAIM_H, claimPanel, claimWidth } from "../claim.js";
/* A plane of evidence: an outline whose name stands at its left and whose state stands at its right. The stack's top
 * stands at PLANES_TOP from its first plane until it rises beside the outcomes, so the heading set over it in 05.3
 * keeps a line height clear of rule two's glyph, which reaches y 318. */
export const PLANE_W = 700,
  PLANE_H = 58,
  PLANE_STEP = 70,
  PLANES_TOP = 420;
/* Inside a plane: its name PLANE_PAD in from the left, its state mark PLANE_STATE_INSET in from the right, its text
 * block PLANE_TEXT_W wide, and the first plane's two-line name PLANE_TOP_OFFSET above its centre. */
export const PLANE_PAD = 24,
  PLANE_STATE_INSET = 36,
  PLANE_TEXT_W = PLANE_W - 90,
  PLANE_TOP_OFFSET = 15;
export const PLANE_STATES = ["pass", "unknown", "none", "none", "none"];
/* The top of plane `i` in a stack whose top is `top`: the local proof, plane 0, at the base, and each later plane one
 * step above the one before, so the evidence reads upward from what was verified here to the benefit observed. */
export const planeTop = (top, i) => top + (4 - i) * PLANE_STEP;
/* Each plane is named in the voice's words: the fourth in Chinese is 在用, as 还没有人在用 says it (zh-R17-04). */
export const planeNames = () => [
  [word("the-local-proof")],
  [word("automated-checks-on-gitlab-and-github")],
  [word("release")],
  [word("in-use-2")],
  [word("actual-benefit")],
];
export const planeQualifier = () => [word("the-work-may-move-forward-locally")];
/* A state at the right of a plane: pass a check, unknown a question mark, and nothing yet an empty dashed ring. */
export function planeState(kind, x, y, alpha) {
  if (kind === "none") ring(x, y, 15, { color: P.line, alpha, width: 2, dash: [5, 6] });
  else verdictMark(kind, x, y, 16, { alpha });
}
/* One plane with its top-left at (x, y): outline, name (the first with its qualifier) and state. `at`, `qualAt` and
 * `stateAt` are when its name, qualifier and state arrive; `level` is its name's level in the list. */
export function plane(t, i, x, y, { alpha = 1, at, qualAt = at, stateAt = at, level = 1 }) {
  const on = alpha * ramp(t, at - 0.15, 0.4),
    cy = y + PLANE_H / 2;
  card(x, y, PLANE_W, PLANE_H, { alpha: on });
  const term = planeNames()[i];
  if (i === 0)
    termRow(t, term, [at], planeQualifier(), [qualAt], x + PLANE_PAD, cy - PLANE_TOP_OFFSET, {
      alpha: alpha * level,
      set: "planes",
      width: PLANE_TEXT_W,
    });
  else nameText(term[0], x + PLANE_PAD, cy, { align: "left", alpha: on * level, set: "planes" });
  planeState(
    PLANE_STATES[i],
    x + PLANE_W - PLANE_STATE_INSET,
    cy,
    alpha * ramp(t, stateAt - 0.15, 0.4),
  );
}
/* The whole stack with its top-left at (x, top), every plane named and in its state. */
export function planeStack(t, x, top, { alpha = 1 } = {}) {
  for (let i = 0; i < 5; i++) plane(t, i, x, planeTop(top, i), { alpha, at: -Infinity });
}
/* The Agent and its sentence, the claim: the Agent at the left of its speech panel, linked to it. The Agent's mark is
 * AGENT_R across; its name hangs from `nameTop`; `ats` builds the sentence's parts on their words (claim.js). Returns
 * the panel's edges. */
const AGENT_R = 22;
export function claimRow(
  t,
  ax,
  ay,
  px,
  py,
  { alpha = 1, flow = null, nameTop = ay + AGENT_R + NAME_GAP, ats = null } = {},
) {
  const edge = claimPanel(t, px, py, { alpha, ats });
  agents([[ax, ay]], { alpha });
  nameText("Agent", ax, nameTop, { valign: "top", alpha });
  // The report travels from the Agent to its sentence: up from the Agent, then along to the panel. As the Agent comes
  // level with the panel its start moves round from the Agent's top to its right point and the upward run shrinks
  // away, so the relation stays one line throughout.
  const up = clamp((ay - py) / 60);
  link(ax + AGENT_R * (1 - up), ay - AGENT_R * up, edge.left, py, {
    route: "vh",
    alpha,
    flow,
    flowEvery: FLOW_EVERY,
  });
  return edge;
}
/* On a middle anchor the Latin face's alphabetic baseline stands 0.1 em above the CJK face's (their typo boxes are
 * 0.78/0.22 and 0.88/0.12 em), so a Latin name beside a name set in the CJK face drops by that much to share the
 * baseline of its neighbour's Latin words. */
const CJK = /[\u4e00-\u9fff]/u;
const latinDrop = (name, neighbour) =>
  CJK.test(neighbour) && !CJK.test(name) ? 0.1 * labelSize(LABEL) : 0;
/* Where the claim stands: the Agent lower left of its panel while it is the whole picture, side by side at the top once
 * its first plane arrives. The Agent stands CLAIM_GAP px from the panel, near enough that the panel, its words and the
 * rule's name under it do not weigh the picture to the right (with 560 px their mass stood 141 to 159 px right of x 960
 * in Chinese and 121 to 138 px in English, 14 December 2026). The Agent travels furthest, (CLAIM_GAP - 260) / 2 px
 * across and 386 px up, but a point of the report outruns it where it rounds the bend of its link while the link's
 * upward run shrinks away: timed by the Agent's way alone, such a point reached 464 px/s at the phases of the flow's
 * clock that put one there with the Agent 560 px away. So the rise is timed by a way a tenth longer, and no point was
 * then seen faster than 423 px/s at any phase; `given` is the voice time a flow on the claim gives up to the rise
 * (glideYield). */
const CLAIM_GAP = 320,
  CLAIM_TOP = 320,
  CLAIM_SEAT_GAP = 260,
  CLAIM_LOW_Y = 600,
  CLAIM_HIGH_Y = 214,
  CLAIM_RISE_Y = CLAIM_LOW_Y - CLAIM_HIGH_Y,
  CLAIM_RISE = 1.1 * Math.hypot((CLAIM_GAP - CLAIM_SEAT_GAP) / 2, CLAIM_RISE_Y);
function claimAt(t, c) {
  const w = claimWidth(),
    rise = glideShare(t, c.local + 0.05, CLAIM_RISE, 0.7),
    gap = mix(CLAIM_GAP, CLAIM_SEAT_GAP, rise),
    ax = FRAME_AXIS - (w + gap) / 2;
  return {
    ax,
    ay: mix(CLAIM_LOW_Y, CLAIM_HIGH_Y, rise),
    px: ax + gap + w / 2,
    py: mix(CLAIM_TOP, CLAIM_HIGH_Y, rise),
    rise,
    given: glideYield(t, c.local + 0.05, CLAIM_RISE, 0.7),
  };
}
/* 05.1-05.2 The sentence returns, the Agent lower left and its panel upper right so the claim stands as a block, and
 * is taken apart: under the sentence, the rule that takes it apart is named, centred on the panel from its first word
 * with "taken apart" under it; with the first plane the claim rises to the top, where the Agent's name and the rule's
 * hang from one line under the panel, the deeper mark of the two, and the planes build upward in place on their words,
 * each with its state, the local proof at the base. */
export function apartStage(s, t, c, g) {
  const { ax, ay, px, py, rise, given } = claimAt(t, c),
    under = py + CLAIM_H / 2 + NAME_GAP,
    rule = word("by-ethos-s-rules");
  claimRow(t, ax, ay, px, py, {
    alpha: g,
    ats: [c.said, c.allPass],
    // The report's points travel a way that the rise carries and shortens: they give their pace up to the rise's, so
    // none is seen faster than a glide as the claim rises (580 px/s in Chinese, 626 in English).
    flow: flowClock(t) - given,
    // The Agent's name keeps its gap under the Agent while it rises and joins the panel's line as the two come level,
    // on the baseline of the rule's name beside it.
    nameTop:
      Math.max(ay + AGENT_R, mix(ay + AGENT_R, py + CLAIM_H / 2, rise)) +
      NAME_GAP +
      rise * latinDrop("Agent", rule),
  });
  // The first plane waits a moment on its words so the rising Agent has cleared its place.
  const ats = [c.local + 0.35, c.ci, c.release, c.use, c.benefit],
    stateAts = [c.passed, c.noResult, c.release, c.use, c.noObs],
    x = FRAME_AXIS - PLANE_W / 2;
  termRow(t, [rule], [c.first2], [word("taken-apart")], [c.apart], px, under, {
    alpha: g,
    align: "center",
  });
  ats.forEach((at, i) =>
    plane(t, i, x, planeTop(PLANES_TOP, i), {
      alpha: g,
      at,
      qualAt: c.forward,
      stateAt: stateAts[i],
      level: listLevel(t, ats, i),
    }),
  );
}
