/* 09 one origin, two passages, one boundary: back to the opening sentence, now bound to its attestations, judged by
 * the three conditions the rules give rather than by who said it; and the close, the whole ETHOS mark, each part
 * named on its words and the cinnabar datum last. */

import { FLOW_EVERY, flowAlong, flowClock, link } from "../../drawing/links.js";
import { ethosMark, markLengths } from "../../drawing/mark.js";
import { box, labelSize, line, measure } from "filmkit/drawing/strokes.js";
import { drawnShare, ring } from "../../drawing/strokes.js";
import { agent, check, seal } from "../../drawing/symbols.js";
import { askIcon, commitDot } from "../../drawing/workspace.js";
import { en, L } from "../../edition.js";
import { illustrative } from "../../framing/chapters.js";
import { named } from "filmkit/naming/lists.js";
import { listIn } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { LEADING, nameText, rejectedName, wrapName } from "../../naming/names.js";
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { cues } from "../../timing/cues.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { glideShare, glideTime, glideYield } from "../../timing/pauses.js";
import { STAGE_CUT, stageIn, stageOut } from "filmkit/timing/stages.js";
import { standStages } from "../../timing/stages.js";
import { CLAIM_DATUM, CLAIM_H, claimPanel, claimWidth } from "../claim.js";
import { scenes } from "filmkit/scenes/registry.js";
/* 09.1-09.2. The opening sentence returns as it began in 01: its Agent, named, stands at the centre from the first
 * word, and on the words that bring the sentence back it steps aside, below the sentence's place and to its left, as
 * a link rises from it and turns to the panel, which arrives at the link's end, named where it began; its words fill
 * the panel as they are said. The Agent and its sentence then stand centred on the frame. In ETHOS the sentence has
 * to come with
 * attestations behind it: on the words that name ETHOS's way the picture steps left and a link draws out from the
 * sentence's datum while that clause is said, reaching the attestations' seal as they are named, so nothing stands
 * waiting at its end. Then each thing they let one look up arrives on its words, in rows fanned from the seal, and what
 * can all be looked up stands apart below them, the predicate of the three rows rather than a fourth: under a rule that
 * closes the rows, half a row further down than a next row would, and starting at the markers' edge rather than the
 * rows' text. The names under the chain, the seal's and the question put later under the sentence, stand on one
 * baseline under the sentence's panel. Each state is centred on the frame: the sentence with its Agent, the chain to
 * the seal, and the finished picture to the longest row, so the stage only ever moves one way. */
const BOUND_X = 700,
  BOUND_RUN = 440,
  AGENT_DX = 70,
  AGENT_DY = 220,
  AGENT_HALF = 40,
  AGENT_Y = 560,
  AGENT_R = 33,
  SENTENCE_Y = 470,
  JUDGED_Y = 380,
  FAN = () => L(210, 190),
  BOUND_ROWS = [385, 470, 555],
  SEAL_NAME = () => word("attestations"),
  ATTESTED = () => [
    word("which-commit-it-means"),
    word("what-the-proof-checked"),
    word("what-still-has-no-result"),
  ];
/* How far the sentence's picture reaches left of the panel's centre: the Agent's outline or its name, below the
 * panel's left end. */
const boundLeft = () => -claimWidth() / 2 - AGENT_DX - Math.max(AGENT_HALF, measure("Agent") / 2);
/* Where the sentence stands once its attestations have come: the finished picture, from the Agent to the longest row,
 * is centred on the frame. 09.3 takes the sentence up from here. */
export const boundShift = () =>
  FRAME_AXIS -
  (2 * BOUND_X +
    boundLeft() +
    BOUND_RUN +
    FAN() +
    ROW_LABEL_DX +
    Math.max(...ATTESTED().map((v) => measure(v)))) /
    2;
function bound(s, t, a) {
  if (a <= 0) return;
  const [beganAt, doneAt, passAt, wayAt, sealAt, commitAt, provedAt, openAt, lookAt, trustAt] =
    cues(s, [
      ["回到开头那句", "The story returns to its opening sentence"],
      ["做完了", "Done"],
      ["测试全过", "All tests pass"],
      ["在 ETHOS 里", "In ETHOS"],
      ["存证", "attestations"],
      ["哪一次提交", "which commit it means"],
      ["核验了什么", "what the proof checked"],
      ["哪里还没有结果", "what still has no result"],
      ["都找得到", "can all be looked up"],
      ["这句话是否可信", "can be trusted"],
    ]);
  // The sentence with its Agent centred; then the chain to the seal; then the finished picture. While the chain draws
  // out, the picture reaches to the name of ETHOS's way over its middle, and from the seal's words to the seal's name,
  // a second later; the chain stands midway between where those two are centred, so neither leans past 50 px. The
  // step to the finished picture sets off 0.3 s before the first row's words, so that row, which would stand past the
  // safe area's right edge where the chain stands, appears with the stage a third of its way there.
  const W = claimWidth(),
    alone = FRAME_AXIS - BOUND_X - (boundLeft() + W / 2 + CLAIM_DATUM) / 2,
    wayRight = (W / 2 + CLAIM_DATUM + BOUND_RUN) / 2 + measure(word("in-ethos"), NOTE) / 2,
    sealRight = BOUND_RUN + SEAL_DX + Math.max(SEAL_R, measure(SEAL_NAME()) / 2),
    chain = FRAME_AXIS - BOUND_X - (2 * boundLeft() + wayRight + sealRight) / 4,
    glides = [
      [wayAt + 0.05, chain - alone],
      [commitAt - 0.3, boundShift() - chain],
    ],
    off = mix(
      mix(alone, chain, glideShare(t, ...glides[0], 0.9)),
      boundShift(),
      glideShare(t, ...glides[1], 0.9),
    ),
    PX = BOUND_X + off,
    Y = SENTENCE_Y,
    // The Agent steps aside from the centre as its sentence comes back, as in 01.
    // Its way, from the centre to its place beside the sentence as the sentence stands alone.
    aside = glideShare(
      t,
      beganAt + 0.05,
      Math.hypot(FRAME_AXIS - (BOUND_X + alone - W / 2 - AGENT_DX), AGENT_Y - Y - AGENT_DY),
      0.6,
    ),
    AX = mix(FRAME_AXIS, PX - W / 2 - AGENT_DX, aside),
    AY = mix(AGENT_Y, Y + AGENT_DY, aside),
    // The question's top, at its gap under the panel; the seal's name shares its baseline.
    under = Y + CLAIM_H / 2 + UNDER_GAP,
    clear = a,
    // The Agent stands at full ink by the first word; its sentence comes back on the words that bring it back.
    seen = clear * ramp(t, s.voice_start - 0.3, 0.4),
    back = clear * ramp(t, beganAt + 0.35, 0.4),
    way = a * ramp(t, wayAt - 0.15, 0.5),
    at = a * named(t, sealAt),
    end = PX + BOUND_RUN,
    rows = BOUND_ROWS,
    ats = [commitAt, provedAt, openAt],
    // The points on the links ride the stage's glides, so they give their pace up to them (timing/pauses.js).
    flow = glides.reduce((v, [at, way]) => v - glideYield(t, at, way, 0.9), flowClock(t));
  agent(AX, AY, { size: 1.5, alpha: seen });
  nameText("Agent", AX, AY + AGENT_R + NAME_GAP, { valign: "top", alpha: seen });
  // The Agent's link draws out to the sentence and then carries a point to it while the voice speaks, ending in its
  // quiet point there.
  link(AX, AY - AGENT_R, PX - W / 2 - PANEL_GAP, Y, {
    route: "vh",
    alpha: seen,
    upto: aside,
    flow,
    flowEvery: FLOW_EVERY,
  });
  const {
    datum: [dx, dy],
  } = claimPanel(t, PX, Y, {
    alpha: back,
    words: clear * named(t, doneAt),
    ats: [doneAt, passAt],
  });
  nameText(word("opening-sentence"), PX, Y - CLAIM_H / 2 - TITLE_DY, {
    valign: "bottom",
    size: NOTE,
    color: P.muted,
    alpha: back,
  });
  // The question whether the sentence can be trusted is put while it still stands with its attestations, and rises
  // with it when the judgement takes the picture.
  nameText(word("whether-it-can-be-trusted"), PX, under, {
    valign: "top",
    size: NOTE,
    color: P.muted,
    alpha: clear * named(t, trustAt),
  });
  // ETHOS's way: the datum's link draws out while its clause is said and reaches the seal as the attestations are
  // named, its quiet point arriving under the seal; its tip moves at most at the film's tip pace (drawnShare).
  const drawn = drawnShare(
    { t, at: wayAt + 0.05, least: Math.max(0.9, sealAt - wayAt) },
    end - dx - DATUM_GAP,
  );
  link(dx + DATUM_GAP, dy, end, dy, { alpha: way, upto: drawn, flow });
  nameText(word("in-ethos"), (dx + end) / 2, dy - NAME_ABOVE, {
    valign: "bottom",
    size: NOTE,
    color: P.muted,
    alpha: way,
  });
  // Its attestations at the link's end, and each thing they let one look up. The seal's name hangs on the question's
  // baseline under the panel: a name's alphabetic baseline stands its face's ascent below its top (0.88 em in the CJK
  // face, 0.78 em in the Latin), so the seal's larger name starts higher by that share of the difference in size.
  const x = end + FAN();
  seal(end + SEAL_DX, dy, SEAL_R, { alpha: at, color: P.ink });
  nameText(
    SEAL_NAME(),
    end + SEAL_DX,
    under - L(0.88, 0.78) * (labelSize(LABEL) - labelSize(NOTE)),
    {
      valign: "top",
      alpha: at,
    },
  );
  rows.forEach((y, i) => {
    const r = a * named(t, ats[i]);
    link(end + SEAL_DX + ROW_LABEL_DX, dy, x - ROW_LINK_IN, y, {
      route: "hvh",
      mid: x - ROW_LABEL_DX,
      alpha: r,
      draw: { t, at: ats[i] + 0.05 },
    });
    if (i === 0) commitDot(x, y, { alpha: r, r: 11 });
    else if (i === 1) check(x, y + 2, 26, { alpha: r, width: 3.5 });
    else askIcon(x, y - 2, 16, { alpha: r, color: P.ink });
  });
  ATTESTED().forEach((v, i) =>
    nameText(v, x + ROW_LABEL_DX, rows[i], {
      align: "left",
      alpha: a * listIn(t, ats, i),
      set: "09.2:attested",
    }),
  );
  // The predicate stands under a rule that closes the three rows: the rule midway between the last row and the
  // predicate, from the markers' edge to the longest row's end, and the two arrive together on the predicate's words.
  const pitch = rows[1] - rows[0],
    look = a * named(t, lookAt),
    ruleY = rows[2] + 0.75 * pitch;
  line(
    x - RULE_OVER,
    ruleY,
    x + ROW_LABEL_DX + Math.max(...ATTESTED().map((v) => measure(v))),
    ruleY,
    {
      alpha: look,
    },
  );
  nameText(word("all-on-record"), x - RULE_OVER, rows[2] + 1.5 * pitch, {
    align: "left",
    alpha: look,
  });
}
/* 09.3. The sentence rises to the top with the question of whether it can be trusted; what it does not depend on is
 * refused on the left, who said it and how much process, and what it does depend on builds on the right, the three
 * conditions the rules give, each a box that is ticked on its words. The two lists are centred on each other, the two
 * refusals midway between the three conditions' rows, and stand low enough to clear the question where the sentence
 * starts its rise. The table they make is centred on the frame, and the sentence heads it from above its gutter, the
 * axis between the two lists, which a rule marks as the judgement takes the picture, so the two lists stand as the two
 * sides of one judgement before the second arrives. While the refusals stand alone, the sentence and the refusals are
 * centred on the frame together, and the table glides to its place on the words that bring the first condition. */
/* The conditions are ticked, so each is set as the condition met, a short affirmative name, rather than as the
 * question the narration asks. */
const REFUSED = () => [word("who-said-it"), word("how-much-process")],
  CONDITIONS = () => [
    word("meaning-found-in-one-place"),
    word("claim-within-its-evidence"),
    word("a-way-back-after-a-mistake"),
  ];
function judged(s, t, a, cutAt) {
  if (a <= 0) return;
  const [trustAt, whoAt, processAt, alsoAt, meaningAt, withinAt, backAt] = cues(s, [
    ["这句话是否可信", "can be trusted"],
    ["谁说的", "who said it"],
    ["经过多少流程", "how much process"],
    ["也不在于经过多少流程", "how much process"],
    ["原意是否有一处可查", "the meaning can be found in one place"],
    ["结论是否超出证据", "stays within its evidence"],
    ["能否恢复", "the result can be recovered after a mistake"],
  ]);
  const refused = REFUSED(),
    conditions = CONDITIONS(),
    // The cross after each refusal, and the box and its gap before each condition.
    A = Math.max(...refused.map((v) => measure(v))) + CROSS_GAP + CROSS_W,
    B = BOX + BOX_GAP + Math.max(...conditions.map((v) => measure(v))),
    // The table's left edge, centred on the frame, and its axis, the middle of the gutter, under the sentence.
    left = FRAME_AXIS - (A + GUTTER + B) / 2,
    axis = left + A + GUTTER / 2,
    // The refusals and the sentence, with its datum, are centred on the frame while they stand alone.
    alone = FRAME_AXIS - (left + axis + claimWidth() / 2 + CLAIM_DATUM) / 2,
    shift = mix(alone, 0, glideShare(t, meaningAt + 0.05, alone, 0.9)),
    RX = left + A - REFUSED_DX + shift,
    BX = left + A + GUTTER + shift;
  // The sentence rises from the cut, the question having been put before it, over a second, so its longest rise, in
  // English, keeps a step between frames that reads as one mark moving.
  const q = glideShare(
      t,
      Math.max(trustAt + 0.05, cutAt),
      Math.hypot(BOUND_X + boundShift() - axis - alone, SENTENCE_Y - JUDGED_Y),
      1.0,
    ),
    PX = mix(BOUND_X + boundShift(), axis + shift, q),
    PY = mix(SENTENCE_Y, JUDGED_Y, q),
    conds = [meaningAt, withinAt, backAt],
    rows = JUDGED_ROWS;
  claimPanel(t, PX, PY, { alpha: a });
  // The gutter's rule comes with the judgement: it overhangs the boxes of the first and last conditions, the ink at
  // either end of the two lists, by the same 12 px.
  line(axis + shift, rows[0] - GUTTER_OVER, axis + shift, rows[2] + GUTTER_OVER, { alpha: a });
  nameText(word("whether-it-can-be-trusted"), PX, PY + CLAIM_H / 2 + UNDER_GAP, {
    valign: "top",
    size: NOTE,
    color: P.muted,
    alpha: a * named(t, trustAt),
  });
  refused.forEach((v, i) =>
    rejectedName(v, RX, (rows[i] + rows[i + 1]) / 2, {
      align: "right",
      // Each may lead its words within its clause: English says both in one clause with the question; Chinese opens
      // a clause for each, so the second comes in on its own clause's first word.
      alpha:
        a *
        (en || i === 0 ? ramp(t, [whoAt, processAt][i] - 0.6, 0.4) : ramp(t, alsoAt + 0.05, 0.4)),
      mark: ramp(t, [whoAt, processAt][i] + 0.3, 0.4),
      set: "09.3:refused",
    }),
  );
  conditions.forEach((v, i) => {
    const k = a * named(t, conds[i]);
    box(BX, rows[i] - BOX / 2, BOX, BOX, { stroke: P.ink, alpha: k, radius: 6, width: 2.5 });
    check(BX + BOX / 2, rows[i] + 1, 22, { alpha: a * named(t, conds[i] + 0.5), width: 3.5 });
    nameText(v, BX + BOX + BOX_GAP, rows[i], {
      align: "left",
      width: CONDITION_W,
      alpha: a * listIn(t, conds, i),
      set: "09.3:conditions",
    });
  });
}
/* The mark of the close, centred and large: its bowl holds every part's name beside the part. */
const MARK = [FRAME_AXIS, 470, 900];
/* The judged table's gutter between the refusals and the conditions, and the three rows of the conditions. */
const GUTTER = 200,
  JUDGED_ROWS = [545, 630, 715],
  CROSS_GAP = 16,
  CROSS_W = 26,
  BOX = 36,
  BOX_GAP = 20,
  REFUSED_DX = 42,
  GUTTER_OVER = 30,
  CONDITION_W = 520;
/* The spaces about the sentence, its Agent, its panel and the seal, and the rows of names under it. */
const SEAL_DX = 36,
  SEAL_R = 26,
  UNDER_GAP = 18,
  PANEL_GAP = 6,
  DATUM_GAP = 16,
  NAME_ABOVE = 22,
  TITLE_DY = 44,
  ROW_LABEL_DX = 30,
  ROW_LINK_IN = 24,
  RULE_OVER = 16;
/* The parts' names and notes, the note's gap under its term, and the point's names 4 px lower. */
const PART_W = 380,
  NOTE_GAP = 8,
  UNDER_NUDGE = 4;
/* The width of the notes of the passages and the boundary: within it the Chinese notes stand on one line; the English
 * ones are authored as three lines, since the words the narration says break by measure into three or four whose lines
 * fall under the wrapping rule's shares or end on a lead word. */
const PART_NOTE = 220;
/* Where the passages' names stand in the mouth between the passages, from the mark's origin: their left edge where
 * the two have parted far enough to hold a name and a three-line note with about 12 px to spare on either side (the
 * mouth is 117 px tall there and widens to the right), centred on the mouth's middle line. */
const MOUTH = [120, 1];
/* Where the passages' names stand beyond the passages' ends, from the mark's origin: right of the upper passage's end
 * and over the origin's names in the opening. */
const OPENING = [265, 118];
/* How far the close stands left once the origin's note has come. With the mark on the axis its box stood 69 px right
 * in English and 77 px in Chinese with all its names; 72 px left, its weight stood 107 to 110 px left while the mark
 * waits for the passages' names. 50 px keeps both within the reviewers' lines (picture gate, 14 December 2026). */
const CLOSE_ASIDE = -50;
/* 09.4. The whole mark draws on as the ETHOS mark is named beneath it: its boundary first, in the second level of
 * ink, as the mark's outline. Then each part on its words, its name and what it stands for, each beside its part and
 * none moving: the origin as a ring at the centre, named inside the bowl beside it at its left, as 06.3 names
 * authority at the datum; the two passages drawing out from it, named in the mouth between them; the boundary taking
 * full ink, named inside the bowl under its top, centred on its axis; and last the cinnabar datum filling the origin,
 * named under it, so the one point carries both of its names. A point travels the boundary in voice time until the
 * boundary is named. The origin's names end one gap left of the point and the passages' names start in the mouth, the
 * two blocks centred on one line through the point; the cinnabar point's names centre under it, four gaps down and
 * 4 px lower, so they clear both blocks and the lower passage (by the frame audit's mark floor) and keep inside the
 * boundary;
 * the boundary's term stands one gap under the ring's inner edge at the term's corners. Only the passages' names reach
 * past the mark, out of its opening, so once the boundary has begun to fill out the close stands within about 40 px of
 * the frame's axis in every state, and the mark, the film's emblem, stands on the axis throughout. */
function close(s, t, a) {
  if (a <= 0) return;
  const [cutAt, markAt, originAt, beforeAt, twoAt, whereAt, boundaryAt, scopeAt, pointAt, boundAt] =
    cues(s, [
      ["ETHOS 的标志", "The ETHOS mark"],
      ["ETHOS 的标志", "the ETHOS mark"],
      ["一个起点", "One origin"],
      ["先划清边界", "bounded before it becomes a change"],
      ["两条路径", "Two passages"],
      ["只在决定行动的地方分开", "only where they decide action"],
      ["一道边界", "One boundary"],
      ["守在自己的范围里", "each keeping to their scope"],
      ["那一点朱红", "cinnabarred point"],
      ["必须落到证据上", "bound to its evidence"],
    ]);
  const [X, Y, S] = MARK,
    k = S / 512,
    r = 164 * k,
    point = 14 * k,
    lit = ramp(t, boundaryAt - 0.15, 0.5),
    o = a * named(t, originAt),
    datum = named(t, pointAt),
    lengths = markLengths(S),
    passages = drawnShare({ t, at: twoAt + 0.05 }, lengths.passage);
  // The boundary draws on from the cut at the second level, at the film's tip pace by its own length, from the
  // opening's lower end, so its first stretch passes the mark's name under it, and takes full ink as it is named.
  ethosMark(X, Y, S, {
    datum: 0,
    passages: 0,
    boundary: drawnShare({ t, at: cutAt }, lengths.boundary),
    start: "lower",
    alpha: a * mix(0.58, 1, lit),
  });
  // The passages ink in over their first quarter second, so their round starts do not stand at full ink at the origin
  // in the frame they appear.
  ethosMark(X, Y, S, { datum: 0, boundary: 0, passages, alpha: a * ramp(t, twoAt + 0.05, 0.25) });
  ring(X, Y, point, { color: P.ink, alpha: o * (1 - datum), width: 3 });
  ethosMark(X, Y, S, { datum, hole: 1, passages: 0, boundary: 0, alpha: a });
  // A point travels the boundary while the voice speaks, and once drawn, the passages. Its clock starts at the mark's
  // first word, the point 1.8 s along the boundary, so the moment it leaves the boundary's end and enters again at its
  // start falls six seconds of voice later in both editions, after the origin is named, when the origin's ring stands
  // with the boundary and the name, never in the clause where they alone stand.
  flowAlong(
    Array.from({ length: 65 }, (_, i) => {
      const ang = -0.7 - (i / 64) * (2 * Math.PI - 1.4);
      return [X + r * Math.cos(ang), Y + r * Math.sin(ang)];
    }),
    flowClock(t) - flowClock(cutAt) + 1.8,
    7,
    { single: true, color: P.line, alpha: a * (1 - lit) },
  );
  // English names the mark as its clause begins, so the cut already shows the name with the drawing outline.
  nameText(word("the-ethos-mark"), X, Y + r + 16 * k + NAME_GAP, {
    valign: "top",
    alpha: a * ramp(t, markAt - (en ? 0.75 : 0.15), 0.4),
  });
  // Names: each with what it stands for, the term ending on the pair's line and the note hanging below it.
  const pair = (term, termAt, said, saidAt, x, y, align, width = PART_W) => {
    nameText(term, x, y, {
      align,
      valign: "bottom",
      alpha: a * named(t, termAt),
      set: "09.4:parts",
    });
    nameText(said, x, y + NOTE_GAP, {
      align,
      valign: "top",
      size: NOTE,
      color: P.muted,
      width,
      alpha: a * named(t, saidAt),
      set: "09.4:said",
    });
  };
  // Where a term stands, as `pair` places it by its bottom, so that it and its note make one block centred on the
  // mouth's middle line, through the point. The point's names inside the bowl: the origin's one gap left of it, and
  // the cinnabar datum's centred under it, four gaps down and 4 px lower, so they clear both the origin's and the
  // passages' blocks and the lower passage, which the English, the longest, would touch three gaps down, and stand on
  // the mark's axis, inside the boundary.
  const centred = (said, width) =>
      Y +
      MOUTH[1] -
      (labelSize(LABEL) +
        NOTE_GAP +
        labelSize(NOTE) * (1 + LEADING * (wrapName(said, width, NOTE).length - 1))) /
        2 +
      labelSize(LABEL),
    under = Y + point + 4 * NAME_GAP + labelSize(LABEL) + UNDER_NUDGE,
    // The origin's note stands on the narration's words in full, the English as the two lines granted with the
    // picture-names sheet and the Chinese on one line, about 350 px either way: more than the bowl holds beside the
    // point (about 230 px to the ring's inner edge). So the origin's names stand in the mark's mouth, from where the
    // passages have parted far enough to hold a name and its note, out through the opening, where the frame is open,
    // centred on the mouth's middle line through the point; the passages' names stand over them, beyond the passages'
    // ends in the opening.
    originSaid = en
      ? [word("a-question-bounded"), word("before-it-becomes-a-change")]
      : word("a-question-bounded-before-a-change"),
    originWidth = PART_W;
  pair(
    word("one-origin"),
    originAt,
    originSaid,
    beforeAt,
    X + MOUTH[0],
    centred(originSaid, originWidth),
    "left",
    originWidth,
  );
  // English shows what the passages stand for as its clause begins, so the passages' names stand whole within a
  // moment; Chinese begins that clause on the note's own words. The name and its note stand as one block centred on
  // the mouth's middle line.
  const passagesName = word("two-passages"),
    passagesSaid = en
      ? [word("distinctions-made"), word("only-where-they"), word("decide-action")]
      : word("distinctions-only-where-they-decide-action");
  pair(
    passagesName,
    twoAt,
    passagesSaid,
    whereAt - (en ? 0.45 : 0),
    X + OPENING[0],
    centred(passagesSaid, PART_NOTE) - OPENING[1],
    "left",
    PART_NOTE,
  );
  // The boundary's name under the ring's top, inside it: the term's top one gap under the ring's inner edge at the
  // term's corners, and its note under it, both centred on the mark's axis.
  const boundary = word("one-boundary"),
    inner = r - 12.5 * k,
    corner = Math.sqrt(inner ** 2 - (measure(boundary) / 2) ** 2);
  pair(
    boundary,
    boundaryAt,
    en
      ? [word("evidence-and-claims"), word("each-keeping"), word("to-their-scope")]
      : word("evidence-and-claims-each-keeping-to-their-scope"),
    scopeAt,
    X,
    Y - corner + NAME_GAP + labelSize(LABEL),
    "center",
    PART_NOTE,
  );
  // English authors the point's note as three lines: wrapped by measure into two, its first line would end on "be".
  pair(
    word("cinnabar-red-point"),
    pointAt,
    en
      ? [word("where-a-claim"), word("must-be-bound"), word("to-its-evidence")]
      : word("where-a-claim-must-be-bound-to-its-evidence"),
    boundAt,
    X,
    under,
    "center",
  );
}
scenes["09"] = function (s, t) {
  // The judgement takes the picture on the question: it is put over the sentence and its attestations from the start of
  // its clause, and on its words 是否可信 / "can be trusted" the attestations give way and the sentence rises with it.
  const [judgeAt, markAt, beforeAt] = cues(s, [
    ["是否可信", "can be trusted"],
    ["ETHOS 的标志", "The ETHOS mark"],
    ["先划清边界", "bounded before it becomes a change"],
  ]);
  const a1 = stageOut(t, judgeAt),
    a2 = stageIn(t, judgeAt) * stageOut(t, markAt);
  // The opening sentence's scenario is illustrative; the mark is ETHOS's own.
  illustrative(a1 + a2);
  // Each stage stands on the frame's centre (timing/stages.js); the judgement keeps the sentence across its cut. The
  // close's names stand in and beyond the mark's opening, at its right, so the mark steps left as the origin's note,
  // the first that reaches past the opening, comes, setting off on its words, and the close stands on the frame's
  // centre with its names.
  standStages(s, t, {
    bound: { until: judgeAt, draw: (t, a) => bound(s, t, a) },
    judged: {
      at: judgeAt,
      until: markAt,
      draw: (t, a) => judged(s, t, a, judgeAt + STAGE_CUT),
      keeps: "bound",
    },
    close: {
      at: markAt,
      draw: (t, a) => close(s, t, a),
      dx: [
        [null, 0],
        [beforeAt + glideTime(CLOSE_ASIDE) + 0.1, CLOSE_ASIDE],
      ],
    },
  });
};
