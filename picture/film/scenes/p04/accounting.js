import { ctx } from "filmkit/canvas.js";
import { flowClock, link } from "../../drawing/links.js";
import { labelSize, measure, stroke } from "filmkit/drawing/strokes.js";
import { drawnShare } from "../../drawing/strokes.js";
import { check, cross, documentIcon, person, seal, stopSign } from "../../drawing/symbols.js";
import { bubble, kernelIcon, layersIcon } from "../../drawing/workspace.js";
import { named } from "filmkit/naming/lists.js";
import { beats, listIn } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { TERM_GAP, nameText, termRow, termRowLayout } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { mix, ramp, soon } from "filmkit/timing/easing.js";
import { drawShare, glideShare } from "../../timing/pauses.js";
import { QUOTE } from "./example.js";
import { card, linkSet, recordRows, valueCell, verdictMark } from "./marks.js";
import { ruleOneBottom, rowHalf } from "./rule-one.js";
const EXAMPLES_DROP = 170,
  SUMMARY_DROP = 252;
const EX_W = 260,
  EX_H = 104;
function exampleCard(x, y, corrected, a) {
  card(x - EX_W / 2, y, EX_W, EX_H, { alpha: a });
  const rx = x - EX_W / 2 + 34,
    rw = EX_W - 68;
  recordRows(rx, y + 36, rw, corrected ? [0] : [0, 1], { alpha: a });
  if (!corrected) return;
  // The correction: the same code and date, and a new value.
  recordRows(rx, y + 36, rw * 0.62, [1], { alpha: a });
  const [v0, v1] = valueCell(rx, rw);
  stroke(
    () => {
      ctx.moveTo(v0, y + 72);
      ctx.lineTo(v1, y + 72);
    },
    { color: P.ink, alpha: a, width: 4 },
  );
}
const examplesTerm = () => L(["正例和反例"], ["Positive and negative examples"]),
  examplesQual = () => L(["检验对它的理解"], ["test how it has been understood"]),
  examplesTop = () => ruleOneBottom() + 50;
export function examplesHeading(t, c, g) {
  return termRow(
    t,
    examplesTerm(),
    [c.examples],
    examplesQual(),
    [c.understood],
    960,
    examplesTop(),
    {
      alpha: g,
      align: "center",
    },
  );
}
const examplesBottom = () =>
  examplesTop() + termRowLayout(examplesTerm(), examplesQual(), Infinity, false).height;
export function examplesStage(s, t, c, g) {
  const em = labelSize(LABEL),
    // The cards' names stand one gap above them and EXAMPLES_DROP under the heading.
    Y = examplesBottom() + EXAMPLES_DROP + em + NAME_GAP,
    goesName = L("要去除", "Dropped"),
    // The Chinese names the correction in the order it is said, as one name; the English keeps its qualifier.
    corrTerm = L(["同一天、同一只股票的更正"], ["A correction"]),
    corrQual = L([], ["same stock, same day"]),
    // Until the correction's verdict the Chinese pair reaches from the repeat's cross at its left to the end of the
    // second card or of its name at its right, and stands right of the axis by half their difference to centre them,
    // from the first card's words.
    reachLeft = 280 + EX_W / 2 + NAME_GAP + measure(goesName) + 24 + 10,
    reachRight =
      280 +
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
    X1 = 960 + lean - 280,
    X2 = X1 + 560,
    vy = Y + 72,
    q = flowClock(t);
  // The repeat: its second record is struck as it goes.
  const one = g * named(t, c.exact),
    goes = drawnShare({ t, at: c.goes + 0.05 }, EX_W - 52),
    gone = g * named(t, c.goes);
  exampleCard(X1, Y, false, one);
  stroke(
    () => {
      ctx.moveTo(X1 - EX_W / 2 + 26, vy);
      ctx.lineTo(mix(X1 - EX_W / 2 + 26, X1 + EX_W / 2 - 26, goes), vy);
    },
    { color: P.ink, alpha: g * ramp(t, c.goes - 0.15, 0.3), width: 3 },
  );
  nameText(L("一模一样的重复", "Exact repeat"), X1, Y - NAME_GAP, { valign: "bottom", alpha: one });
  // The two verdicts stand alike, each a mark and its word after it, one gap outside the card: the repeat's ends one
  // gap left of its card, the correction's begins one gap right of its card.
  const gx = X1 - EX_W / 2 - NAME_GAP;
  cross(gx - measure(goesName) - 24, vy, 20, { color: P.ink, alpha: gone, width: 3.5 });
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
  check(X2 + EX_W / 2 + NAME_GAP + 12, vy, 22, { color: P.ink, alpha: stays });
  nameText(L("要留下", "Stays"), X2 + EX_W / 2 + NAME_GAP + 36, vy, {
    align: "left",
    alpha: stays,
  });
  // Saved: the corrected value itself flashes once the summary has failed it.
  const [v0, v1] = valueCell(X2 - EX_W / 2 + 34, EX_W - 68);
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
    qw = measure(QUOTE()) + 56,
    turn = Y + EX_H + 40,
    written = g * named(t, c.quoteClause - 0.2),
    tried = g * named(t, c.quote2),
    draw = { t, at: c.quote2 + 0.05 };
  card(960 - qw / 2, qy - 32, qw, 64, { alpha: written, color: P.ink });
  nameText(QUOTE(), 960, qy, { alpha: written });
  linkSet(
    [
      [960 - qw / 2 + 40, qy - 32, X1, Y + EX_H, "vhv", turn],
      [960 + qw / 2 - 40, qy - 32, X2, Y + EX_H, "vhv", turn],
    ],
    { alpha: tried, draw, flow: q },
  );
  const fails = g * named(t, c.fails),
    sx = 960 + qw / 2 - 40,
    fy = (turn + qy - 32) / 2;
  stopSign(sx, fy, 18, { color: P.ink, alpha: fails });
  nameText(L("过不了这个反例", "Fails that second example"), sx + 18 + NAME_GAP, fy, {
    align: "left",
    alpha: fails,
  });
}
export function constraintsStage(s, t, c, g) {
  const names = L(
      ["留下", "经授权明确排除", "标明还没解决"],
      ["Kept", "Excluded by an authorized decision", "Marked unresolved"],
    ),
    kinds = ["pass", "cross", "unknown"],
    ats = [c.kept, c.excluded, c.unresolved],
    term = L(["相关的每一条约束"], ["Every relevant constraint"]),
    qual = L(["都要有所交代"], ["accounted for"]),
    CW = 280,
    CH = 190,
    nw = Math.max(...names.map((v) => measure(v))),
    W = CW + 150 + 26 + NAME_GAP + nw,
    // The whole spans the constraint's name where it is wider than the card, and the dispositions' names.
    over = Math.max(0, rowHalf(term, qual) - CW / 2),
    CX = mix(
      960 - CW / 2,
      960 - (W - over) / 2,
      glideShare(t, c.kept + 0.05, Math.abs(W - over - CW) / 2, 0.9),
    ),
    CY = 470,
    rows = [0, 1, 2].map((i) => CY + 50 + i * 45);
  card(CX, CY, CW, CH, { alpha: g });
  recordRows(CX + 36, rows[0], CW - 72, [0, 1, 2], { step: 45, alpha: g, color: P.ink });
  // The original words are named on their words; until then the constraint's name under the card names it.
  nameText(L("原话", "The original words"), CX + CW / 2, CY - NAME_GAP, {
    valign: "bottom",
    alpha: g * named(t, c.originalAgain),
  });
  termRow(t, term, [c.constraint], qual, [c.accounted], CX + CW / 2, CY + CH + NAME_GAP, {
    alpha: g,
    align: "center",
  });
  const MX = CX + CW + 150;
  names.forEach((v, i) => {
    const on = g * ramp(t, ats[i] - 0.15, 0.4);
    link(CX + CW - 20, rows[i], MX - 30, rows[i], { alpha: on, draw: { t, at: ats[i] + 0.05 } });
    if (kinds[i] === "cross") cross(MX, rows[i], 22, { color: P.ink, alpha: on, width: 3.5 });
    else verdictMark(kinds[i], MX, rows[i], 17, { alpha: on });
    nameText(v, MX + 26 + NAME_GAP, rows[i], {
      align: "left",
      alpha: g * listIn(t, ats, i),
      set: "dispositions",
    });
  });
}
const COMPILE_PITCH = 354;
export function compileStage(s, t, c, g) {
  const Y = 580,
    come = [c.confirmed, c.compiled, c.checks].reduce(
      (v, at) => v + 1 - glideShare(t, at + 0.05, COMPILE_PITCH / 2, 0.7),
      0,
    ),
    xs = [430, 784, 1138, 1492].map((x) => x + (COMPILE_PITCH / 2) * come),
    mid = (xs[0] + xs[3]) / 2,
    under = Y + 64 + NAME_GAP,
    over = Y - 64 - NAME_GAP,
    q = flowClock(t);
  // The interpretation: a card with an open question.
  const meant = g * named(t, c.interpretation);
  documentIcon(xs[0] - 50, Y - 64, 100, 128, { alpha: meant, rows: 3 });
  verdictMark("unknown", xs[0] + 78, Y - 72, 20, { alpha: meant });
  const names = [
    termRow(
      t,
      L(["理解"], ["The interpretation"]),
      [c.interpretation],
      L(["可以被质疑"], ["open to challenge"]),
      [c.challenge],
      xs[0],
      under,
      { alpha: g, align: "center" },
    ),
  ];
  // Confirmed and accepted by a person: the person is named, what they did joins under the name, and the seal is
  // stamped on the words.
  const who = g * named(t, c.confirmed);
  person(xs[1], Y - 6, { alpha: who, size: 1.2 });
  // The seal touches the figure's head, so the two read as one mark under one name.
  seal(xs[1] + 32, Y - 46, 16, { color: P.ink, alpha: who, stamp: g * ramp(t, c.accepted, 0.4) });
  names.push(
    termRow(
      t,
      [L("人", "A person")],
      [c.confirmed],
      [L("确认、采纳", "has confirmed and accepted")],
      [c.confirmedQual],
      xs[1],
      under,
      { alpha: g, align: "center" },
    ),
  );
  link(xs[0] + 70, Y, xs[1] - 44, Y, { alpha: who });
  // Compiled by fixed rules: the kernel turns while it compiles and on the repeat.
  const rules = g * named(t, c.compiled);
  kernelIcon(xs[2], Y, 50, {
    alpha: rules,
    color: P.ink,
    beat: ramp(t, c.compiled, 0.3) * (1 - ramp(t, c.compiled + 0.6, 0.4)),
  });
  link(xs[1] + 44, Y, xs[2] - 52, Y, { alpha: rules, flow: q });
  names.push(
    termRow(
      t,
      L(["按固定的规则编译"], ["Compiled"]),
      [c.compiled],
      L([], ["by fixed rules"]),
      [c.fixed],
      xs[2],
      under,
      { alpha: g, align: "center" },
    ),
  );
  // The checks, one column; the same input yields them again, each lighting in turn. The relation into them ends
  // 10 px short of the checks, over their name, as the relation into each step ends over that step's name.
  const made = g * named(t, c.checks);
  link(xs[2] + 52, Y, xs[3] - 24, Y, { alpha: made });
  stroke(
    () => {
      for (let k = 0; k < 3; k++) {
        const cy = Y - 44 + k * 44;
        ctx.moveTo(xs[3] - 14, cy);
        ctx.lineTo(xs[3] - 4, cy + 10);
        ctx.lineTo(xs[3] + 16, cy - 12);
      }
    },
    { color: P.ink, alpha: made, width: 3.5 },
  );
  beats(t, xs[3], Y, 64, [c.sameChecks], { alpha: g });
  names.push(nameText(L("检查", "Checks"), xs[3], under, { valign: "top", alpha: made }));
  nameText(L("同样的输入", "The same input"), mid, over, {
    valign: "bottom",
    alpha: g * named(t, c.sameInput),
  });
  nameText(L("同样的检查", "The same checks"), xs[3], over, {
    valign: "bottom",
    alpha: g * named(t, c.sameChecks),
  });
  // The checks cannot prove the interpretation right: the relation back to it is dashed and refused, drawing on as
  // every stroke's tip does, at most 820 px/s. It runs 47 px under the lowest name of the row.
  const refused = g * named(t, c.cannot),
    ry = Math.max(...names.map((v) => v.bottom)) + 47;
  link(xs[3], ry, xs[0], ry, {
    alpha: refused,
    dash: [8, 9],
    upto: drawShare(t, c.cannot + 0.05, xs[3] - xs[0], 0.6),
    route: "straight",
  });
  cross(mid, ry, 20, { color: P.ink, alpha: refused, width: 3 });
  nameText(L("证明不了", "Cannot prove"), mid, ry + NAME_GAP + 6, {
    valign: "top",
    alpha: refused,
  });
}
const LEADS_PITCH = 260;
export function leadsStage(s, t, c, g) {
  const names = L(["对话", "记忆", "总结"], ["Conversations", "Memories", "Summaries"]),
    ats = [c.talk, c.memory, c.summaries],
    xs = [-1, 0, 1].map((k) => 960 + LEADS_PITCH * k),
    Y = 620,
    back = mix(1, 0.58, soon(t, c.leads + 0.05, 0.5));
  ats.forEach((at, i) => {
    const on = g * ramp(t, at - 0.15, 0.4) * back;
    if (i === 0) bubble(xs[i], Y, 40, { alpha: on, color: P.ink });
    else if (i === 1) layersIcon(xs[i], Y, 110, 90, { alpha: on });
    else documentIcon(xs[i] - 40, Y - 52, 80, 104, { alpha: on, rows: 3 });
    nameText(names[i], xs[i], Y + 52 + NAME_GAP, {
      valign: "top",
      alpha: g * listIn(t, ats, i) * back,
      set: "leads",
    });
  });
  nameText(L("只是线索", "Only leads"), 960, Y - 52 - NAME_GAP - 20, {
    valign: "bottom",
    alpha: g * named(t, c.leads),
  });
}
