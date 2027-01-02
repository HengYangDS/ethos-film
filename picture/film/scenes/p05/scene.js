/* 05 Rule two, distinguish only what changes action. The opening sentence returns and is taken apart into its planes
 * of evidence (05.1-05.2); rule two's heading draws the mark's two passages, the planes stand as separate evidence each
 * with its own next step, and a "done" names what was verified (05.3); local proof's trust boundary, which only an
 * independent identity can cross (05.4); a judgment's three outcomes, of which only pass permits action (05.5); what
 * every result other than pass says (05.6); and a distinction that changes no action is never added (05.7). The
 * Illustrative chip stands on every stage that draws the opening sentence: while it is taken apart, and while it says
 * "done" beside the planes. */

import { L } from "../../edition.js";
import { illustrative } from "../../framing/chapters.js";
import { scenes } from "filmkit/scenes/registry.js";
import { cue, cueFrom } from "../../timing/cues.js";
import { inkBox } from "../../framing/standing.js";
import { STAGE_CUT, stageIn, stageOut } from "filmkit/timing/stages.js";
import { standStages } from "../../timing/stages.js";
import { ramp } from "filmkit/timing/easing.js";
import { boundaryStage } from "./boundary.js";
import { nonPassStage } from "./non-pass.js";
import { apartStage } from "./planes.js";
import {
  outcomesStage,
  refusedStage,
  ruleTwoHeading,
  separateStage,
  verifiedStage,
} from "./rule-two.js";
/* How far each stage leans toward the frame's centre, to clear the picture gate's mass samples. */
const SEPARATE_LEAN = L(20, 0),
  VERIFIED_LEAN = L(12, 0),
  BOUNDARY_LEAN = L(46, 35),
  NONPASS_LEAN = L(25, 0);
/* The spoken cues, in the order they are said. */
function cuesOf(s) {
  const c = {
    first2: cue(s, "按 ETHOS 的规则", "By ETHOS's rules"),
    apart: cue(s, "拆开分析", "taken apart"),
    // The sentence's two parts, each built on its words: both editions return to the sentence on those words, then
    // quote it. Chinese names 做完了 only at 05.3.4, so its first part stands on 那句, as English's on "that sentence".
    said: cue(s, "那句", "that sentence"),
    allPass: cue(s, "测试全过", "All tests pass"),
    local: cue(s, "在本地做的完整核验", "The local proof"),
    passed: cue(s, "通过了", "has passed"),
    forward: cue(s, "可以在本地继续推进", "may move forward locally"),
    ci: cue(s, "GitLab 和 GitHub 上的自动检查", "The automated checks on GitLab"),
    noResult: cue(s, "还没出结果", "no result yet"),
    release: cue(s, "版本还没发布", "Nothing has been released"),
    use: cue(s, "还没有人在用", "No one is using it"),
    benefit: cue(s, "实际效益", "actual benefit"),
    noObs: cue(s, "还没有任何观察", "no observation at all"),
    first3: cue(s, "这就是第二条准则", "That is rule two"),
    statement: cue(s, "只在会改变行动的地方做区分", "distinguish only what changes action"),
    separate: cue(s, "各自独立的证据", "separate planes of evidence"),
    nextStep: cue(s, "允许做的下一步都不同", "permits a different next step"),
    first3b: cue(s, "其中一样通过了", "One of them passing"),
    another: cue(s, "推不出另一样也通过", "never means another has passed"),
    verified: cue(s, "这一次确认过的", "were verified this time"),
    saysDone: cue(s, "谁报告做完了", "says done"),
    tell: cue(s, "要讲明", "they need to say"),
    edgeFirst: cue(s, "本地核验还有一条边界", "Local proof has one more boundary"),
    edge: cue(s, "还有一条边界", "one more boundary"),
    edgeWord: cue(s, "边界", "boundary"),
    account: cue(s, "同一个账户", "the same identity"),
    produces: cue(s, "产生证据的程序", "what produces the evidence"),
    checks: cue(s, "核对证据的程序", "what checks it"),
    alone: cue(s, "仅靠本地核验", "local proof alone"),
    forgery: cue(s, "排除不了伪造", "cannot rule out forgery"),
    independent: cue(s, "另一个独立控制的账户", "an independently controlled identity"),
    rerun: cue(s, "重新运行", "a re-run"),
    whether: cue(s, "是否需要", "whether one is needed"),
    risk: cue(
      s,
      "由风险、规定和结论的范围决定",
      "depends on risk, policy and the scope of the claim",
    ),
    first4: cue(s, "一次判断的结果", "A judgment too"),
    three: cue(s, "只分三种", "only three outcomes"),
    block: cue(s, "拦下", "block and unknown"),
    unknown: cue(s, "未知", "unknown"),
    missing: cue(s, "缺了", "Missing or unverifiable"),
    conflict: cue(s, "有冲突", "a conflict, an explicit failure"),
    isUnknownToo: cue(s, "结果是未知", "make it unknown"),
    isBlock: cue(s, "结果是拦下", "makes it block"),
    onlyPass: cue(s, "只有通过", "Only pass"),
    ahead: cue(s, "才允许动手", "lets the work go ahead"),
    never: cue(s, "暂不动手", "it waits"),
    example: cue(s, "例如 GitLab 和 GitHub 上的检查", "For example, the checks on GitLab"),
    isUnknown: cue(s, "这一项就是未知", "their result is unknown"),
    anyProblem: cue(s, "是否有问题", "whether there is a problem"),
    nonPassFirst: cue(
      s,
      "按 ETHOS 的设计，只要不是通过",
      "ETHOS is designed so that any result other than pass",
    ),
    notPass: cue(s, "只要不是通过", "any result other than pass"),
    happened: cue(s, "发生了什么", "what happened"),
    why: cue(s, "为什么停下", "why that step stopped"),
    evidence: cue(s, "证据是什么", "its evidence"),
    nextSafe: cue(s, "下一步做什么才安全", "the one safe next action"),
    person: cue(s, "是否需要人决定", "whether a person has to decide"),
    first5: cue(s, "反过来", "Conversely"),
    distinction: cue(s, "一个区分", "a distinction"),
    sixth: cue(s, "改变不了任何行动", "would not change any action"),
    never2: cue(s, "就不添加它", "never adds"),
    oneMore: cue(s, "多一样要记住的东西", "one more thing to keep track of"),
    changesNone: cue(s, "改变不了行动的区分", "one that changes no action"),
    matter: cue(s, "真正要紧的那几个", "the ones that matter"),
  };
  c.pass = cueFrom(s, "通过", "pass", c.first4);
  c.notYet = cueFrom(s, "还没出结果", "have not reported yet", c.example);
  return c;
}
scenes["05"] = function (s, t) {
  const c = cuesOf(s);
  const A = stageOut(t, c.first3),
    G2 = stageIn(t, c.first3b) * stageOut(t, c.edgeFirst),
    rule = stageIn(t, c.first3) * stageOut(t, c.edgeFirst);
  // Rule two's heading stands over 05.3's two stages, which stand under it on the frame's centre while it stays in its
  // place, as every stage of the scene stands (timing/stages.js); the second keeps the first's stack across their cut.
  // Stages that lean a little to one side stand that far toward the centre as a whole, within the shifts that cleared
  // them on the picture gate's mass samples of 13 December 2026 and within the reviewers' 50 px for the stage's box:
  // in Chinese the separate planes and what was verified, under the heading that stands left (their mass stood 130 and
  // 137 px left; the separate planes stand 20 px right, so their next steps, which reach 98 px past the stack, keep the
  // box within 90 px while they build, and what was verified 12 px right, where its box reaches 46 px;
  // the planes' names, which step 58 px left on their own as what was verified comes, then travel under 100 px in all
  // across that cut, as zh-R21-01 asks, where at 55 px they travelled 105) and the results other than pass (104 px
  // left); in both editions the boundary, whose rule-two heading and verified planes stand left (its mass stood up to
  // 150 px left in Chinese and 120 px in English on 14 December), 46 and 35 px right. The separate planes
  // keep the planes taken apart and the boundary the verified planes' marks, so each glides to its place across its
  // cut. The refusal stands on the content centre through its stage: its bracket and name stand under the five and
  // centred, so there is nothing left for it to glide into place.
  const headed = () => [inkBox(() => ruleTwoHeading(c.edgeFirst, c, 1))];
  const stage = (draw, from, to, o = {}) => ({
    at: from && c[from],
    until: to && c[to],
    draw: (t, a) => draw(s, t, c, a),
    ...o,
  });
  if (rule > 0) ruleTwoHeading(t, c, rule);
  standStages(s, t, {
    apart: stage(apartStage, null, "first3"),
    separate: stage(separateStage, "first3", "first3b", {
      held: headed,
      dx: SEPARATE_LEAN,
      keeps: "apart",
    }),
    verified: stage(verifiedStage, "first3b", "edgeFirst", {
      held: headed,
      dx: VERIFIED_LEAN,
      keeps: "separate",
    }),
    boundary: stage(boundaryStage, "edgeFirst", "first4", { keeps: "verified", dx: BOUNDARY_LEAN }),
    outcomes: stage(outcomesStage, "first4", "nonPassFirst"),
    nonPass: stage(nonPassStage, "nonPassFirst", "first5", { dx: NONPASS_LEAN }),
    refused: stage(refusedStage, "first5", null),
  });
  // The opening sentence's scenario is made up: its chip stands while the sentence is taken apart and while it stands
  // beside the planes as the "done" that names what was verified.
  // The chip returns with the "done" beside the planes; it rises on those words' cut rather than standing at full ink
  // in the cut's first frame (16 December: 186 ink within one frame).
  illustrative(A + G2 * ramp(t, c.first3b + STAGE_CUT, 0.4));
};
