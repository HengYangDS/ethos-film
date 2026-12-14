/* 08 one requirement's life: the scene's stages, each cut in on the first words of its idea. The chapter card names
 * the requirement's life, and the journey's rail draws on with the request's first words and runs through 08.1-08.6
 * on the content centre line; the corrections, their judgement, the revised model and the goal kept unchanged follow
 * as stages of their own. The whole part shows the illustrative example. */

import { illustrative } from "../../framing/chapters.js";
import { scenes } from "../registry.js";
import { cues } from "../../timing/cues.js";
import { L } from "../../timeline.js";
import { glideShare, glideTime } from "../../timing/pauses.js";
import { standStages } from "../../timing/stages.js";
import { droppedPush } from "./dropped-push.js";
import { handoff, lane } from "./lane.js";
import { liveUse, overview, release } from "./release.js";
import { corrections, judgement } from "./feedback.js";
import { faultApart, goalKept, meanwhile, modelRevision, noWayAround } from "./model.js";

scenes["08"] = function (s, t) {
  const [halfAt, proofAt, dropAt, liveAt, hereAt, daysAt] = cues(s, [
    ["做到一半", "Halfway through"],
    ["改完以后", "When the work is committed"],
    ["推送到一半断线", "If the connection drops"],
    ["版本上线以后", "Once the version is live"],
    ["从这里往后", "From here on"],
    ["几天后", "A few days later"],
  ]);
  const [peopleAt, failAt, recordAt, noneAt, meanAt, goalAt] = cues(s, [
    ["负责观察的人", "The people watching"],
    ["代码出错", "A failed implementation"],
    ["同一条记录", "the idea of"],
    ["不加例外", "No exception"],
    ["依赖这个概念的改动", "changes that depend on that idea"],
    ["不能多出重复记录", "The goal"],
  ]);
  // The request's stage opens the part: its first words are the part's first. Each stage stands on the frame's centre
  // (timing/stages.js); the journey's rail runs through 08.1-08.6, so each of those stages keeps the one before it and
  // glides from its place to its own across their cut. Stages that lean a little to one side stand that far toward the
  // centre as a whole, within the shifts that cleared them on the picture gate's mass samples and within the reviewers'
  // 50 px for a stage's box: the Chinese dropped push (its mass stood 125 px right of x 960 on 13 December 2026) 40 px
  // left; the Chinese faults told apart (121 px right then, still 94 px with a 35 px shift on 14 December) 45 px left;
  // the Chinese judgement (up to 137 px left) 40 px right, and 15 px across the words that name the vendor's
  // corrections, between the stage's own glides, so the remedy's panel at its right keeps inside the safe area; the
  // English meanwhile (105 px left on 14 December, standing 22 px left as it then did) 18 px right. Two stages step
  // aside as their last state comes, on a word before it: the English live use 45 px left as its run over a set period
  // is named (that state's mass stood 140 px right), and the goal kept as its authorized alignment comes, 60 px left in
  // Chinese (138 px right) and 45 px in English (127 px right), where it stands 6 px right before (its box 52 px left)
  // and 20 px left from the words that say how it may not move (81 px right). In English the handover's sources tell
  // more than the frame holds right of the Agents: the Change's and the attestations' notes run 569 and 571 px against
  // the first source's 366. The handover stands 20 px right while the first source waits for what it tells, and steps
  // 84 px left as the Change's note comes, setting off 0.65 s before its words as 08.9's steps do, so the attestations'
  // note keeps inside the safe area and each state keeps within the reviewers' lines (the first under 90 px for its 1.7
  // s, the later ones under 50 px).
  const [doneAt, periodAt, alignAt, vendorAt, quietAt] = cues(s, [
      ["做到什么样才算完", "what counts as done"],
      ["版本上线以后", "over a set period"],
      ["经授权重新对齐意图", "authorized intent alignment"],
      ["厂商会多次更正", "the vendor can correct"],
      ["悄悄放宽", "silently loosened"],
    ]),
    [ASIDE, STEP] = L([0, 0], [20, 84]);
  illustrative(1);
  const stage = (draw, at, until, o = {}) => ({ at, until, draw: (t, a) => draw(s, t, a), ...o });
  standStages(s, t, {
    lane: stage(lane, null, halfAt),
    handoff: stage(handoff, halfAt, proofAt, {
      keeps: "lane",
      dx: (t) => ASIDE - STEP * glideShare(t, doneAt - 0.65, STEP),
    }),
    release: stage(release, proofAt, dropAt, { keeps: "handoff" }),
    droppedPush: stage(droppedPush, dropAt, liveAt, { keeps: "release", dx: L(-40, 0) }),
    liveUse: stage(liveUse, liveAt, hereAt, {
      keeps: "droppedPush",
      dx: L(0, [
        [null, 0],
        [periodAt, -45],
      ]),
    }),
    overview: stage(overview, hereAt, daysAt, { keeps: "liveUse" }),
    corrections: stage(corrections, daysAt, peopleAt),
    judgement: stage(judgement, peopleAt, failAt, {
      dx: L(
        [
          [null, 40],
          [vendorAt + glideTime(25), 15],
        ],
        0,
      ),
    }),
    faultApart: stage(faultApart, failAt, recordAt, { dx: L(-45, 0) }),
    modelRevision: stage(modelRevision, recordAt, noneAt),
    noWayAround: stage(noWayAround, noneAt, meanAt),
    meanwhile: stage(meanwhile, meanAt, goalAt, { dx: L(0, 18) }),
    goalKept: stage(goalKept, goalAt, null, {
      dx: L(
        [
          [null, 0],
          [alignAt, -60],
        ],
        [
          [null, 6],
          [alignAt, -45],
          [quietAt, -20],
        ],
      ),
    }),
  });
};
