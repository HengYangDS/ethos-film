import { FLOW_EVERY, flowClock, link } from "../../drawing/links.js";
import { labelSize } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { listLevel } from "../../naming/lists.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { nameText, termRow } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
import { glideShare, glideYield } from "../../timing/pauses.js";
import { agents, card, verdictMark } from "../p04/marks.js";
import { CLAIM_H, claimPanel, claimWidth } from "../claim.js";
export const PLANE_W = 700,
  PLANE_H = 58,
  PLANE_STEP = 70,
  PLANES_TOP = 420;
export const PLANE_STATES = ["pass", "unknown", "none", "none", "none"];
export const planeTop = (top, i) => top + (4 - i) * PLANE_STEP;
export const planeNames = () =>
  L(
    [["在本地做的完整核验"], ["GitLab 和 GitHub 上的自动检查"], ["发布"], ["在用"], ["实际效益"]],
    [
      ["The local proof"],
      ["Automated checks on GitLab and GitHub"],
      ["Release"],
      ["In use"],
      ["Actual benefit"],
    ],
  );
export const planeQualifier = () =>
  L(["可以在本地继续推进"], ["the work may move forward locally"]);
export function planeState(kind, x, y, alpha) {
  if (kind === "none") ring(x, y, 15, { color: P.line, alpha, width: 2, dash: [5, 6] });
  else verdictMark(kind, x, y, 16, { alpha });
}
export function plane(t, i, x, y, { alpha = 1, at, qualAt = at, stateAt = at, level = 1 }) {
  const on = alpha * ramp(t, at - 0.15, 0.4),
    cy = y + PLANE_H / 2;
  card(x, y, PLANE_W, PLANE_H, { alpha: on });
  const term = planeNames()[i];
  if (i === 0)
    termRow(t, term, [at], planeQualifier(), [qualAt], x + 24, cy - 15, {
      alpha: alpha * level,
      set: "planes",
      width: PLANE_W - 90,
    });
  else nameText(term[0], x + 24, cy, { align: "left", alpha: on * level, set: "planes" });
  planeState(PLANE_STATES[i], x + PLANE_W - 36, cy, alpha * ramp(t, stateAt - 0.15, 0.4));
}
export function planeStack(t, x, top, { alpha = 1 } = {}) {
  for (let i = 0; i < 5; i++) plane(t, i, x, planeTop(top, i), { alpha, at: -Infinity });
}
export function claimRow(
  t,
  ax,
  ay,
  px,
  py,
  { alpha = 1, flow = null, nameTop = ay + 22 + NAME_GAP, ats = null } = {},
) {
  const edge = claimPanel(t, px, py, { alpha, ats });
  agents([[ax, ay]], { alpha });
  nameText("Agent", ax, nameTop, { valign: "top", alpha });
  // The report travels from the Agent to its sentence: up from the Agent, then along to the panel. As the Agent comes
  // level with the panel its start moves round from the Agent's top to its right point and the upward run shrinks
  // away, so the relation stays one line throughout.
  const up = clamp((ay - py) / 60);
  link(ax + 22 * (1 - up), ay - 22 * up, edge.left, py, {
    route: "vh",
    alpha,
    flow,
    flowEvery: FLOW_EVERY,
  });
  return edge;
}
const CJK = /[\u4e00-\u9fff]/u;
const latinDrop = (name, neighbour) =>
  CJK.test(neighbour) && !CJK.test(name) ? 0.1 * labelSize(LABEL) : 0;
const CLAIM_GAP = 320,
  CLAIM_TOP = 320,
  CLAIM_RISE = 1.1 * Math.hypot((CLAIM_GAP - 260) / 2, 386);
function claimAt(t, c) {
  const w = claimWidth(),
    rise = glideShare(t, c.local + 0.05, CLAIM_RISE, 0.7),
    gap = mix(CLAIM_GAP, 260, rise),
    ax = 960 - (w + gap) / 2;
  return {
    ax,
    ay: mix(600, 214, rise),
    px: ax + gap + w / 2,
    py: mix(CLAIM_TOP, 214, rise),
    rise,
    given: glideYield(t, c.local + 0.05, CLAIM_RISE, 0.7),
  };
}
export function apartStage(s, t, c, g) {
  const { ax, ay, px, py, rise, given } = claimAt(t, c),
    under = py + CLAIM_H / 2 + NAME_GAP,
    rule = L("按 ETHOS 的规则", "By ETHOS's rules");
  claimRow(t, ax, ay, px, py, {
    alpha: g,
    ats: [c.said, c.allPass],
    // The report's points travel a way that the rise carries and shortens: they give their pace up to the rise's, so
    // none is seen faster than a glide as the claim rises (580 px/s in Chinese, 626 in English).
    flow: flowClock(t) - given,
    // The Agent's name keeps its gap under the Agent while it rises and joins the panel's line as the two come level,
    // on the baseline of the rule's name beside it.
    nameTop:
      Math.max(ay + 22, mix(ay + 22, py + CLAIM_H / 2, rise)) +
      NAME_GAP +
      rise * latinDrop("Agent", rule),
  });
  // The first plane waits a moment on its words so the rising Agent has cleared its place.
  const ats = [c.local + 0.35, c.ci, c.release, c.use, c.benefit],
    stateAts = [c.passed, c.noResult, c.release, c.use, c.noObs],
    x = 960 - PLANE_W / 2;
  termRow(t, [rule], [c.first2], L(["拆开分析"], ["taken apart"]), [c.apart], px, under, {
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
