/* Part 04, rule one tested and bounded (04.5-04.6): positive and negative examples test how the Change has been
 * understood, and the one-line summary fails the second; every constraint of the original words is accounted for;
 * only what a person has confirmed and accepted is compiled into checks by fixed rules, which repeats exactly but cannot
 * prove the understanding right; and conversations, memories and summaries are only leads. */

import { ctx } from "filmkit/canvas.js";
import { flowClock, link } from "../../drawing/links.js";
import { labelSize, measure, stroke } from "filmkit/drawing/strokes.js";
import { drawnShare } from "../../drawing/strokes.js";
import { check, cross, documentIcon, person, seal, stopSign } from "../../drawing/symbols.js";
import { bubble, kernelIcon, layersIcon } from "../../drawing/workspace.js";
import { en } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { beats, listIn } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { TERM_GAP, nameText, termRow, termRowLayout } from "../../naming/names.js";
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { mix, ramp, soon } from "filmkit/timing/easing.js";
import { drawShare, glideShare } from "../../timing/pauses.js";
import { QUOTE } from "./example.js";
import { card, linkSet, recordRows, valueCell, verdictMark } from "./marks.js";
import { ruleOneBottom, rowHalf } from "./rule-one.js";
/* 04.5's examples stand this far under the stage's heading, and the summary SUMMARY_DROP under the cards' tops. The
 * rule's heading over them is fixed, so the picture reaches from it to the cards while the examples are told, 4.6 s
 * in English and 5.8 s in Chinese, and to the summary once it is quoted: at these drops the first stands about 77 px
 * above the content's centre line, within the 8% the thought's late instant allows, which falls just before the
 * summary's clause in both editions, and the second about 13 px below it, its card 84 px above the caption's ink
 * (EN-R18-04, zh-R18-05). */
/* An example card: two records; in the second example the second record carries a corrected value. Its records are
 * inset EX_PAD from either side and start EX_ROW_Y under its top, one row apart; the pair of cards stands EX_PITCH
 * apart, centred on the frame's axis, and each verdict stands one NAME_GAP outside its card, a mark its own half
 * width beyond its word. */
const EX_W = 260,
  EX_H = 104,
  EX_PAD = 34,
  EX_ROW_Y = 36,
  EX_PITCH = 560,
  EX_HALF = EX_PITCH / 2,
  STRIKE_INSET = 26,
  MARK_GAP = 24,
  CROSS_HALF = 10,
  CHECK_HALF = 12,
  VERDICT_GAP = CHECK_HALF + MARK_GAP;
/* 04.5's examples stand EXAMPLES_DROP under the stage's heading, and the summary SUMMARY_DROP under the cards' tops:
 * the links turn TURN_DROP under the cards and the summary stands SUMMARY_GAP under the turn, its card QUOTE_H high
 * with its links QUOTE_INSET in from either end. */
const EXAMPLES_DROP = 170,
  EXAMPLES_GAP = 50,
  TURN_DROP = 40,
  SUMMARY_GAP = 76,
  QUOTE_H = 64,
  QUOTE_HALF = QUOTE_H / 2,
  QUOTE_INSET = 40,
  QUOTE_PAD = 56,
  SUMMARY_DROP = EX_H + TURN_DROP + SUMMARY_GAP + QUOTE_HALF,
  STOP_R = 18;
function exampleCard(x, y, corrected, a) {
  card(x - EX_W / 2, y, EX_W, EX_H, { alpha: a });
  const rx = x - EX_W / 2 + EX_PAD,
    rw = EX_W - 2 * EX_PAD;
  recordRows(rx, y + EX_ROW_Y, rw, corrected ? [0] : [0, 1], { alpha: a });
  if (!corrected) return;
  // The correction: the same code and date, and a new value.
  recordRows(rx, y + EX_ROW_Y, rw * 0.62, [1], { alpha: a });
  const [v0, v1] = valueCell(rx, rw);
  stroke(
    () => {
      ctx.moveTo(v0, y + 2 * EX_ROW_Y);
      ctx.lineTo(v1, y + 2 * EX_ROW_Y);
    },
    { color: P.ink, alpha: a, width: 4 },
  );
}
/* 04.5's heading: positive and negative examples test how the Change has been understood. It centres on the frame
 * from its first word, its qualifier under it, 50 px under the rule's heading. Its sentence is said before the first
 * example is named, so it arrives on its words over 04.4's picture, whose Change is what the sentence says is understood,
 * and it stands on unmoved when the examples take that picture's place: the scene draws it over both stages, which stand
 * under it on the frame's centre. Returns the heading's row. */
const examplesTerm = () => [word("positive-and-negative-examples")],
  examplesQual = () => [word("test-how-it-has-been-understood")],
  examplesTop = () => ruleOneBottom() + EXAMPLES_GAP;
export function examplesHeading(t, c, g) {
  return termRow(
    t,
    examplesTerm(),
    [c.examples],
    examplesQual(),
    [c.understood],
    FRAME_AXIS,
    examplesTop(),
    {
      alpha: g,
      align: "center",
    },
  );
}
const examplesBottom = () =>
  examplesTop() + termRowLayout(examplesTerm(), examplesQual(), Infinity, false).height;
/* 04.5 The examples: an exact repeat goes and a correction to the same stock on the same day stays, each card named
 * on its words with its verdict, a cross or a check before it; the summary is tried against both and fails the second
 * at a stop on its way there, and the corrected value flashes as it is saved. The stage cuts in on the words that name
 * its first mark, the exact repeat, under the heading that has stood since its own words (examplesHeading), and the
 * cards' names stand EXAMPLES_DROP under the heading wherever its lines end. Each
 * verdict stands one gap outside its card, the repeat's at its left and the correction's at its right, so the pair and
 * its verdicts stay balanced about the axis once both stand. In English the pair stands at that centred seat from the
 * first card's words, so no shown name moves (EN-R17-09): the rule's heading over it spans 830 px of the frame, so the
 * first card and its verdict, at the left of the seat, stand at most 62 px off the centre, for 0.8 s. The Chinese
 * heading spans 456 px, and at that seat the repeat and its verdict would stand 93 to 166 px left of the centre for
 * 2.3 s. Standing alone on the frame's axis instead, they glided 234 px while the voice named the correction that
 * joined them (zh-R19-04). So the Chinese pair stands from the first card's words where the pair is centred until the
 * correction's verdict, about 50 px right of its last seat, the second card's place empty until its words: the repeat
 * stands 68 px left of the centre for 1.3 s and, with its verdict, 141 px for 0.9 s, each for less than a state may
 * stand off; the pair then stands centred for 2.4 s. On the correction's verdict it glides once, those 50 px, to
 * settle centred on the axis, before the summary is tried against the two. */
export function examplesStage(s, t, c, g) {
  const em = labelSize(LABEL),
    // The cards' names stand one gap above them and EXAMPLES_DROP under the heading.
    Y = examplesBottom() + EXAMPLES_DROP + em + NAME_GAP,
    goesName = word("dropped"),
    // The Chinese names the correction in the order it is said, as one name; the English keeps its qualifier.
    corrTerm = [word("a-correction")],
    corrQual = en ? [word("same-stock-same-day")] : [],
    // Until the correction's verdict the Chinese pair reaches from the repeat's cross at its left to the end of the
    // second card or of its name at its right, and stands right of the axis by half their difference to centre them,
    // from the first card's words.
    reachLeft = EX_HALF + EX_W / 2 + NAME_GAP + measure(goesName) + MARK_GAP + CROSS_HALF,
    reachRight =
      EX_HALF +
      Math.max(
        EX_W,
        measure(corrTerm.join("")) +
          (corrQual.length ? TERM_GAP + measure(corrQual.join(""), NOTE) : 0),
      ) /
        2,
    lean = en
      ? 0
      : ((reachLeft - reachRight) / 2) *
        (1 - glideShare(t, c.stays + 0.05, Math.abs(reachLeft - reachRight) / 2, 0.7)),
    X1 = FRAME_AXIS + lean - EX_HALF,
    X2 = X1 + EX_PITCH,
    vy = Y + 2 * EX_ROW_Y,
    q = flowClock(t);
  // The repeat: its second record is struck as it goes.
  const one = g * named(t, c.exact),
    goes = drawnShare({ t, at: c.goes + 0.05 }, EX_W - 2 * STRIKE_INSET),
    gone = g * named(t, c.goes);
  exampleCard(X1, Y, false, one);
  stroke(
    () => {
      ctx.moveTo(X1 - EX_W / 2 + STRIKE_INSET, vy);
      ctx.lineTo(mix(X1 - EX_W / 2 + STRIKE_INSET, X1 + EX_W / 2 - STRIKE_INSET, goes), vy);
    },
    { color: P.ink, alpha: g * ramp(t, c.goes - 0.15, 0.3), width: 3 },
  );
  nameText(word("exact-repeat"), X1, Y - NAME_GAP, { valign: "bottom", alpha: one });
  // The two verdicts stand alike, each a mark and its word after it, one gap outside the card: the repeat's ends one
  // gap left of its card, the correction's begins one gap right of its card.
  const gx = X1 - EX_W / 2 - NAME_GAP;
  cross(gx - measure(goesName) - MARK_GAP, vy, 20, { color: P.ink, alpha: gone, width: 3.5 });
  nameText(goesName, gx, vy, { align: "right", alpha: gone });
  // The correction: its new value is kept, with a check, and saved once the summary fails it. Its name and qualifier
  // arrive together, so they share one line, centred on the card on the baseline of the first card's name.
  const two = g * named(t, c.correction),
    stays = g * named(t, c.stays);
  exampleCard(X2, Y, true, two);
  termRow(t, corrTerm, [c.correction], corrQual, [c.correction], X2, Y - NAME_GAP - em, {
    alpha: g,
    align: "center",
    inline: true,
  });
  check(X2 + EX_W / 2 + NAME_GAP + CHECK_HALF, vy, 22, { color: P.ink, alpha: stays });
  nameText(word("stays"), X2 + EX_W / 2 + NAME_GAP + VERDICT_GAP, vy, {
    align: "left",
    alpha: stays,
  });
  // Saved: the corrected value itself flashes once the summary has failed it.
  const [v0, v1] = valueCell(X2 - EX_W / 2 + EX_PAD, EX_W - 2 * EX_PAD);
  beats(t, (v0 + v1) / 2, vy, 22, [c.saved], { alpha: g });
  // The summary, the understanding under test, stands below; tried against both examples, it fails the second at a
  // stop on its way there, on the leg that rises from the summary toward the second card. The links turn 40 px under
  // the cards and the summary stands 76 px under the turn, so the stop and its name, midway, stand 20 px clear of the
  // turn and of the summary. Its words are said again in this
  // thought, after the examples: shown before them, its line stood 7.7 s before its clause (filmkit 0.21.0), and its
  // card alone was an empty mark waiting 7.5 s for its words (EN-R18-04). The card and its line are written together as
  // that clause opens, a fifth of a second before its first word, so the voice reads out a line already shown, and it
  // is not a label drawn during the caption cue that quotes it, of which it and the stop's name would repeat every word.
  const qy = Y + SUMMARY_DROP,
    qw = measure(QUOTE()) + QUOTE_PAD,
    turn = Y + EX_H + TURN_DROP,
    written = g * named(t, c.quoteClause - 0.2),
    tried = g * named(t, c.quote2),
    draw = { t, at: c.quote2 + 0.05 };
  card(FRAME_AXIS - qw / 2, qy - QUOTE_HALF, qw, QUOTE_H, { alpha: written, color: P.ink });
  nameText(QUOTE(), FRAME_AXIS, qy, { alpha: written });
  linkSet(
    [
      [FRAME_AXIS - qw / 2 + QUOTE_INSET, qy - QUOTE_HALF, X1, Y + EX_H, "vhv", turn],
      [FRAME_AXIS + qw / 2 - QUOTE_INSET, qy - QUOTE_HALF, X2, Y + EX_H, "vhv", turn],
    ],
    { alpha: tried, draw, flow: q },
  );
  const fails = g * named(t, c.fails),
    sx = FRAME_AXIS + qw / 2 - QUOTE_INSET,
    fy = (turn + qy - QUOTE_HALF) / 2;
  stopSign(sx, fy, STOP_R, { color: P.ink, alpha: fails });
  nameText(word("fails-that-second-example"), sx + STOP_R + NAME_GAP, fy, {
    align: "left",
    alpha: fails,
  });
}
/* 04.6 Every relevant constraint of the original words is accounted for: each row of the original is linked to one of
 * three dispositions, built as a list on their words. The original stands centred alone, with its name and the
 * constraint's, and glides as one unit with them to centre the whole list when the first disposition is named. The
 * card is CONSTRAINT_W by CONSTRAINT_H, its records inset CONSTRAINT_PAD and starting ROW_TOP under its top at
 * ROW_PITCH; the dispositions' marks stand LIST_GAP right of the card and their names MARK_OFFSET after each mark. */
const CONSTRAINT_W = 280,
  CONSTRAINT_H = 190,
  CONSTRAINT_Y = 470,
  CONSTRAINT_PAD = 36,
  ROW_TOP = 50,
  ROW_PITCH = 45,
  LIST_GAP = 150,
  MARK_OFFSET = 26,
  LINK_SHORT = 30;
export function constraintsStage(s, t, c, g) {
  const names = [
      word("kept"),
      word("excluded-by-an-authorized-decision"),
      word("marked-unresolved"),
    ],
    kinds = ["pass", "cross", "unknown"],
    ats = [c.kept, c.excluded, c.unresolved],
    term = [word("every-relevant-constraint")],
    qual = [word("accounted-for")],
    nw = Math.max(...names.map((v) => measure(v))),
    W = CONSTRAINT_W + LIST_GAP + MARK_OFFSET + NAME_GAP + nw,
    // The whole spans the constraint's name where it is wider than the card, and the dispositions' names.
    over = Math.max(0, rowHalf(term, qual) - CONSTRAINT_W / 2),
    CX = mix(
      FRAME_AXIS - CONSTRAINT_W / 2,
      FRAME_AXIS - (W - over) / 2,
      glideShare(t, c.kept + 0.05, Math.abs(W - over - CONSTRAINT_W) / 2, 0.9),
    ),
    CY = CONSTRAINT_Y,
    rows = [0, 1, 2].map((i) => CY + ROW_TOP + i * ROW_PITCH);
  card(CX, CY, CONSTRAINT_W, CONSTRAINT_H, { alpha: g });
  recordRows(CX + CONSTRAINT_PAD, rows[0], CONSTRAINT_W - 2 * CONSTRAINT_PAD, [0, 1, 2], {
    step: ROW_PITCH,
    alpha: g,
    color: P.ink,
  });
  // The original words are named on their words; until then the constraint's name under the card names it.
  nameText(word("the-original-words"), CX + CONSTRAINT_W / 2, CY - NAME_GAP, {
    valign: "bottom",
    alpha: g * named(t, c.originalAgain),
  });
  termRow(
    t,
    term,
    [c.constraint],
    qual,
    [c.accounted],
    CX + CONSTRAINT_W / 2,
    CY + CONSTRAINT_H + NAME_GAP,
    {
      alpha: g,
      align: "center",
    },
  );
  const MX = CX + CONSTRAINT_W + LIST_GAP;
  names.forEach((v, i) => {
    const on = g * ramp(t, ats[i] - 0.15, 0.4);
    // The link leaves the card on its right border; starting 20 px inside it crossed the border mid-run.
    link(CX + CONSTRAINT_W, rows[i], MX - LINK_SHORT, rows[i], {
      alpha: on,
      draw: { t, at: ats[i] + 0.05 },
    });
    if (kinds[i] === "cross") cross(MX, rows[i], 22, { color: P.ink, alpha: on, width: 3.5 });
    else verdictMark(kinds[i], MX, rows[i], 17, { alpha: on });
    nameText(v, MX + MARK_OFFSET + NAME_GAP, rows[i], {
      align: "left",
      alpha: g * listIn(t, ats, i),
      set: "dispositions",
    });
  });
}
/* 04.6 What is compiled: the interpretation stays open to challenge; only what a person has confirmed and accepted
 * passes, sealed, into the kernel, which compiles it by fixed rules into checks. The same input gives the same checks
 * again, but a dashed relation from the checks back to the interpretation is refused: they cannot prove it right. The
 * four stand at one pitch with their names centred under them on one line, the two names above the row share one
 * line over its tallest marks, and the refused relation crosses at the middle of the row, under the same input. The
 * row builds from its left and stays centred on what it shows: it stands half a pitch to the right for each member
 * still to come, and glides that half pitch as one unit on the words of each further member. */
const COMPILE_PITCH = 354,
  COMPILE_X0 = 430,
  COMPILE_Y = 580,
  ICON_W = 100,
  ICON_H = 128,
  BADGE_X = ICON_W / 2 + 28,
  BADGE_Y = ICON_H / 2 + 8,
  PERSON_DROP = 6,
  SEAL_DX = 32,
  SEAL_DY = 46,
  LINK_START = ICON_W / 2 + 20,
  AGENT_CLEAR = 44,
  KERNEL_CLEAR = 52,
  CHECK_CLEAR = 24,
  CHECK_PITCH = 44,
  REFUSED_DROP = 47,
  CROSS_NAME_GAP = 6;
export function compileStage(s, t, c, g) {
  const Y = COMPILE_Y,
    come = [c.confirmed, c.compiled, c.checks].reduce(
      (v, at) => v + 1 - glideShare(t, at + 0.05, COMPILE_PITCH / 2, 0.7),
      0,
    ),
    xs = [0, 1, 2, 3].map((k) => COMPILE_X0 + k * COMPILE_PITCH + (COMPILE_PITCH / 2) * come),
    mid = (xs[0] + xs[3]) / 2,
    under = Y + ICON_H / 2 + NAME_GAP,
    over = Y - ICON_H / 2 - NAME_GAP,
    q = flowClock(t);
  // The interpretation: a card with an open question.
  const meant = g * named(t, c.interpretation);
  documentIcon(xs[0] - ICON_W / 2, Y - ICON_H / 2, ICON_W, ICON_H, { alpha: meant, rows: 3 });
  verdictMark("unknown", xs[0] + BADGE_X, Y - BADGE_Y, 20, { alpha: meant });
  const names = [
    termRow(
      t,
      [word("the-interpretation")],
      [c.interpretation],
      [word("open-to-challenge")],
      [c.challenge],
      xs[0],
      under,
      { alpha: g, align: "center" },
    ),
  ];
  // Confirmed and accepted by a person: the person is named, what they did joins under the name, and the seal is
  // stamped on the words.
  const who = g * named(t, c.confirmed);
  person(xs[1], Y - PERSON_DROP, { alpha: who, size: 1.2 });
  // The seal touches the figure's head, so the two read as one mark under one name.
  seal(xs[1] + SEAL_DX, Y - SEAL_DY, 16, {
    color: P.ink,
    alpha: who,
    stamp: g * ramp(t, c.accepted, 0.4),
  });
  names.push(
    termRow(
      t,
      [word("a-person")],
      [c.confirmed],
      [word("has-confirmed-and-accepted")],
      [c.confirmedQual],
      xs[1],
      under,
      { alpha: g, align: "center" },
    ),
  );
  link(xs[0] + LINK_START, Y, xs[1] - AGENT_CLEAR, Y, { alpha: who });
  // Compiled by fixed rules: the kernel turns while it compiles and on the repeat.
  const rules = g * named(t, c.compiled);
  kernelIcon(xs[2], Y, 50, {
    alpha: rules,
    color: P.ink,
    beat: ramp(t, c.compiled, 0.3) * (1 - ramp(t, c.compiled + 0.6, 0.4)),
  });
  link(xs[1] + AGENT_CLEAR, Y, xs[2] - KERNEL_CLEAR, Y, { alpha: rules, flow: q });
  names.push(
    termRow(
      t,
      [word("compiled")],
      [c.compiled],
      en ? [word("by-fixed-rules-2")] : [],
      [c.fixed],
      xs[2],
      under,
      { alpha: g, align: "center" },
    ),
  );
  // The checks, one column; the same input yields them again, each lighting in turn. The relation into them ends
  // 10 px short of the checks, over their name, as the relation into each step ends over that step's name.
  const made = g * named(t, c.checks);
  link(xs[2] + KERNEL_CLEAR, Y, xs[3] - CHECK_CLEAR, Y, { alpha: made });
  stroke(
    () => {
      for (let k = 0; k < 3; k++) {
        const cy = Y - CHECK_PITCH + k * CHECK_PITCH;
        ctx.moveTo(xs[3] - 14, cy);
        ctx.lineTo(xs[3] - 4, cy + 10);
        ctx.lineTo(xs[3] + 16, cy - 12);
      }
    },
    { color: P.ink, alpha: made, width: 3.5 },
  );
  beats(t, xs[3], Y, 64, [c.sameChecks], { alpha: g });
  names.push(nameText(word("checks"), xs[3], under, { valign: "top", alpha: made }));
  nameText(word("the-same-input"), mid, over, {
    valign: "bottom",
    alpha: g * named(t, c.sameInput),
  });
  nameText(word("the-same-checks"), xs[3], over, {
    valign: "bottom",
    alpha: g * named(t, c.sameChecks),
  });
  // The checks cannot prove the interpretation right: the relation back to it is dashed and refused, drawing on as
  // every stroke's tip does, at most 820 px/s. It runs 47 px under the lowest name of the row.
  const refused = g * named(t, c.cannot),
    ry = Math.max(...names.map((v) => v.bottom)) + REFUSED_DROP;
  link(xs[3], ry, xs[0], ry, {
    alpha: refused,
    dash: [8, 9],
    upto: drawShare(t, c.cannot + 0.05, xs[3] - xs[0], 0.6),
    route: "straight",
  });
  cross(mid, ry, 20, { color: P.ink, alpha: refused, width: 3 });
  nameText(word("cannot-prove"), mid, ry + NAME_GAP + CROSS_NAME_GAP, {
    valign: "top",
    alpha: refused,
  });
}
/* 04.6 Only leads: a conversation, a memory and a summary build as a list, then step back as leads. Each stands in its
 * place in the finished row from its words, so nothing slides as the row builds; the rule's heading, centred over the
 * row, keeps the picture balanced while the row fills from its left. */
const LEADS_PITCH = 260,
  LEADS_Y = 620,
  LEADS_W = 80,
  LEADS_H = 104,
  LEADS_GAP = 20;
export function leadsStage(s, t, c, g) {
  const names = [word("conversations"), word("memories"), word("summaries")],
    ats = [c.talk, c.memory, c.summaries],
    xs = [-1, 0, 1].map((k) => FRAME_AXIS + LEADS_PITCH * k),
    Y = LEADS_Y,
    back = mix(1, 0.58, soon(t, c.leads + 0.05, 0.5));
  ats.forEach((at, i) => {
    const on = g * ramp(t, at - 0.15, 0.4) * back;
    if (i === 0) bubble(xs[i], Y, 40, { alpha: on, color: P.ink });
    else if (i === 1) layersIcon(xs[i], Y, 110, 90, { alpha: on });
    else
      documentIcon(xs[i] - LEADS_W / 2, Y - LEADS_H / 2, LEADS_W, LEADS_H, { alpha: on, rows: 3 });
    nameText(names[i], xs[i], Y + LEADS_H / 2 + NAME_GAP, {
      valign: "top",
      alpha: g * listIn(t, ats, i) * back,
      set: "leads",
    });
  });
  nameText(word("only-leads"), FRAME_AXIS, Y - LEADS_H / 2 - NAME_GAP - LEADS_GAP, {
    valign: "bottom",
    alpha: g * named(t, c.leads),
  });
}
