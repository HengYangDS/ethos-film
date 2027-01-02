/* Part 04 before rule one (04.1-04.3): ETHOS's design contract holds four rules of judgment, and one made-up example
 * carries them. A market-data pipeline may be run again; a researcher asks that a rerun adds no duplicate records and
 * keeps every vendor correction. Two handoffs shrink that request to one line, the line would delete exactly the
 * corrections, and once it takes the place of the original words no one goes back to them. */

import { ctx } from "filmkit/canvas.js";
import { pipelineMark } from "../../drawing/examples.js";
import { along } from "filmkit/drawing/links.js";
import { flowClock, link, linkPoints } from "../../drawing/links.js";
import { blend } from "filmkit/drawing/colour.js";
import { dot, labelSize, lengthOf, measure, stroke } from "filmkit/drawing/strokes.js";
import { drawnShare } from "../../drawing/strokes.js";
import { check, documentIcon, person } from "../../drawing/symbols.js";
import { L } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { listIn, reachAt } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { nameText, rejectedName, termRow, termRowLayout } from "../../naming/names.js";
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { ease, mix, ramp, soon } from "filmkit/timing/easing.js";
import {
  crossYield,
  drawShare,
  drawStart,
  drawTime,
  glideShare,
  glideTime,
  yieldingShare,
} from "../../timing/pauses.js";
import { agents, card, recordRows, valueCell } from "./marks.js";
/* The request in the researcher's words and the line two handoffs leave of it. The Chinese first line keeps the
 * wording the film's later statements of the goal use, 不能多出重复记录; the second is the spoken clause without 但,
 * its comma and the vendor, as the English Corrections stay leaves the vendor. */
export const REQUEST = () => [word("no-duplicate-records"), word("corrections-stay")];
export const QUOTE = () => word("deduplicate-by-stock-code-and-date");
/* 04.1 The contract: a wide document whose four rows are its rules, named ETHOS's Product Design Contract; the rows
 * brighten as its four rules of judgment are named. It stands centred on the frame's axis at CONTRACT_CY, its rules
 * inset CONTRACT_PAD from either side, every other one ending CONTRACT_SHORT sooner. */
const CONTRACT_W = 520,
  CONTRACT_H = 250,
  CONTRACT_CY = 470,
  CONTRACT_PAD = 40,
  CONTRACT_SHORT = 120,
  CONTRACT_GAP = 44;
export function contractStage(s, t, c, g) {
  const W = CONTRACT_W,
    H = CONTRACT_H,
    x = FRAME_AXIS - W / 2,
    y = CONTRACT_CY - H / 2,
    a = g;
  documentIcon(x, y, W, H, { alpha: a, rows: 0 });
  const lit = soon(t, c.rules + 0.05, 0.5);
  stroke(
    () => {
      for (let k = 0; k < 4; k++) {
        const ry = y + H * (0.22 + k * 0.2);
        ctx.moveTo(x + CONTRACT_PAD, ry);
        ctx.lineTo(x + W - (k % 2 ? CONTRACT_SHORT : CONTRACT_PAD), ry);
      }
    },
    { color: P.ink, alpha: a * mix(0.45, 1, lit), width: 3 },
  );
  nameText("ETHOS", FRAME_AXIS, y - NAME_GAP, { valign: "bottom", alpha: a * named(t, c.ethos) });
  nameText(word("product-design-contract"), FRAME_AXIS, y + H + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, c.contract),
  });
  nameText(word("four-rules-of-judgment"), FRAME_AXIS, y + H + NAME_GAP + CONTRACT_GAP, {
    valign: "top",
    alpha: a * named(t, c.rules),
  });
}
/* 04.1 The example: the pipeline at the centre, its data flowing; it is there only to show the idea, and a measured
 * case is refused. The idea stands centred under the pipeline while it is alone; the refusal joins it at its place in
 * the row, dimmed with its cross from its first frame, since the voice refuses it before it names it, and the row
 * glides as one unit to centre on the pipeline's axis. */
const PIPELINE_Y = 470,
  PIPELINE_W = 900,
  REQUEST_Y = 400,
  IDEA_GAP = 80,
  IDEA_DROP = 18,
  REJECT_REACH = 42;
export function exampleStage(s, t, c, g) {
  const m = pipelineMark(FRAME_AXIS, PIPELINE_Y, PIPELINE_W, { alpha: g, flow: flowClock(t) });
  nameText(word("one-example"), FRAME_AXIS, m.top - NAME_GAP, {
    valign: "bottom",
    alpha: g * named(t, c.example),
  });
  const idea = word("to-show-the-idea"),
    refused = word("a-measured-case");
  const w1 = measure(idea),
    // The refused name carries a cross REJECT_REACH beyond its words.
    row = w1 + IDEA_GAP + measure(refused) + REJECT_REACH,
    x1 = mix(
      FRAME_AXIS - w1 / 2,
      FRAME_AXIS - row / 2,
      glideShare(t, c.measured + 0.05, (row - w1) / 2, 0.6),
    ),
    y = m.bottom + NAME_GAP + IDEA_DROP;
  nameText(idea, x1, y, { align: "left", alpha: g * named(t, c.idea) });
  rejectedName(refused, x1 + w1 + IDEA_GAP, y, {
    align: "left",
    alpha: g * named(t, c.measured),
    mark: 1,
  });
}
/* 04.2 The pipeline rises to make room; its rerun loop draws on "run again", and what that says of the pipeline joins
 * under its name as its qualifier, the name standing one qualifier higher from its first word so it never moves; below
 * it the researcher's request builds as two lines, each on its words. The lines start clear of the researcher's name
 * as well as the figure. The researcher stands centred under the pipeline while alone; on the words of each line that
 * reaches further than those before it, the figure glides with its name and lines as one unit to where what stands is
 * centred. */
const FIGURE_GAP = 36,
  NAME_CLEAR = 30,
  REQUEST_ROW_Y = 690,
  REQUEST_DROP = 28,
  REQUEST_LINE_TOP = 24,
  REQUEST_LINE_PITCH = 50;
export function requestStage(s, t, c, g) {
  const Y = mix(
    PIPELINE_Y,
    REQUEST_Y,
    glideShare(t, c.researcher + 0.05, PIPELINE_Y - REQUEST_Y, 0.6),
  );
  const m = pipelineMark(FRAME_AXIS, Y, PIPELINE_W, {
    alpha: g,
    flow: flowClock(t),
    backDraw: { t, at: c.runAgain + 0.05 },
  });
  const term = [word("market-data-pipeline")],
    qual = [word("can-be-run-again")],
    { height } = termRowLayout(term, qual, Infinity, false);
  termRow(t, term, [c.pipe], qual, [c.runAgain], FRAME_AXIS, m.top - NAME_GAP - height, {
    alpha: g,
    align: "center",
  });
  const lines = REQUEST(),
    ats = [c.dup, c.corrected],
    who = word("a-researcher"),
    // The figure's half width, its shoulders' arc, and its name's: the lines keep 36 px from the one and 30 px from
    // the other.
    figure = 1.55 * 15 * 1.2,
    nameHalf = measure(who) / 2,
    unit = Math.max(figure, nameHalf),
    lead = Math.max(figure + FIGURE_GAP, nameHalf + NAME_CLEAR),
    // The group reaches `unit` left of the figure and, as the lines arrive, to the end of the widest of them.
    reach = reachAt(
      t,
      unit,
      lines.map((v, i) => [ats[i], lead + measure(v)]),
    ),
    PX = FRAME_AXIS - (reach - unit) / 2,
    RY = REQUEST_ROW_Y,
    on = g * named(t, c.researcher);
  person(PX, RY, { alpha: on, size: 1.2 });
  nameText(who, PX, RY + REQUEST_DROP + NAME_GAP, { valign: "top", alpha: on });
  lines.forEach((v, i) =>
    nameText(v, PX + lead, RY - REQUEST_LINE_TOP + i * REQUEST_LINE_PITCH, {
      align: "left",
      alpha: g * listIn(t, ats, i),
      set: "request",
    }),
  );
}
/* The request as a card: the two lines inside a rounded outline REQUEST_H high, padded REQUEST_PAD at its left. */
const REQUEST_H = 108,
  REQUEST_HALF = REQUEST_H / 2,
  REQUEST_PAD = 28,
  CARD_LINE_PITCH = 42;
const requestWidth = () => Math.max(...REQUEST().map((v) => measure(v))) + 2 * REQUEST_PAD;
function requestCard(x, y, { alpha = 1, ink = 1, frame = alpha, dash = 0 } = {}) {
  const w = requestWidth();
  card(x, y - REQUEST_HALF, w, REQUEST_H, { alpha: frame * (1 - dash) });
  if (dash > 0)
    card(x, y - REQUEST_HALF, w, REQUEST_H, { alpha: frame * dash * 0.8, dash: [8, 9] });
  REQUEST().forEach((v, i) =>
    nameText(v, x + REQUEST_PAD, y - CARD_LINE_PITCH / 2 + i * CARD_LINE_PITCH, {
      align: "left",
      alpha: alpha * ink,
      set: "original",
    }),
  );
  return w;
}
/* The summary as a card: its one line inside a brighter outline QUOTE_H high, padded QUOTE_PAD at either side. */
const QUOTE_H = 64,
  QUOTE_HALF = QUOTE_H / 2,
  QUOTE_PAD = 28;
const quoteWidth = () => measure(QUOTE()) + 2 * QUOTE_PAD;
function quoteCard(x, y, { alpha = 1, words = alpha } = {}) {
  const w = quoteWidth();
  card(x, y - QUOTE_HALF, w, QUOTE_H, { alpha, color: P.ink });
  nameText(QUOTE(), x + w / 2, y, { alpha: words });
  return w;
}
/* 04.3 Two handoffs: the request steps down through two Agents and leaves the second as one line, the summary. The
 * chain descends so the stage stands as a block, not a strip; the summary shows its words when they are said. The
 * chain stands centred on what it shows: the card and the two Agents, then the summary's name, then the line's card.
 * Each that reaches further glides the chain as one unit so that the glide is halfway as that part arrives on its
 * words, so the stage stays balanced while it widens instead of standing aside for a part before it comes. */
/* The chain's steps: HANDOFF_GAP from the card to the first Agent and from the second Agent to the summary, and
 * HANDOFF_AGENT_GAP between the two Agents; the Agents' marks are AGENT_R across and the outlines' stroke
 * EDGE_HALF either side of their edge. The rows stand HANDOFF_ROW_PITCH apart from HANDOFF_Y0, and the summary at
 * HANDOFF_QUOTE_Y. */
const HANDOFF_GAP = 120,
  HANDOFF_AGENT_GAP = 180,
  AGENT_R = 22,
  EDGE_HALF = 1.25,
  HANDOFF_Y0 = 380,
  HANDOFF_ROW_PITCH = 85,
  HANDOFF_QUOTE_Y = 640,
  HANDOFF_FIRST = HANDOFF_GAP + HANDOFF_AGENT_GAP + AGENT_R + EDGE_HALF,
  HANDOFF_NAMED = HANDOFF_GAP + HANDOFF_AGENT_GAP + AGENT_R,
  HANDOFF_WHOLE = HANDOFF_GAP + HANDOFF_AGENT_GAP + HANDOFF_GAP + EDGE_HALF;
export function handoffStage(s, t, c, g) {
  const cw = requestWidth(),
    qw = quoteWidth(),
    SUMMARY = word("an-agent-s-summary"),
    // The chain's reach from its card's left edge while it shows the card and the two Agents (to the second Agent's
    // outline), with the summary's name, and when it is whole (to the summary's outline).
    first = cw + HANDOFF_FIRST,
    named2 = cw + HANDOFF_NAMED + NAME_GAP + measure(SUMMARY),
    whole = cw + HANDOFF_WHOLE + qw,
    halfway = (at, from, to) =>
      Math.max(c.handoffs + 0.05, at - 0.05 - glideTime(Math.abs(to - from) / 2, 0.9) / 2),
    reach = reachAt(
      t,
      first,
      [
        [halfway(c.summaryName, first, named2), named2],
        [halfway(c.single, Math.max(first, named2), whole), whole],
      ],
      0.9,
    ),
    x0 =
      FRAME_AXIS -
      (cw + HANDOFF_GAP + HANDOFF_AGENT_GAP + HANDOFF_GAP + qw) / 2 +
      (whole - reach) / 2,
    a1 = x0 + cw + HANDOFF_GAP,
    a2 = a1 + HANDOFF_AGENT_GAP,
    qx = a2 + HANDOFF_GAP,
    [Y0, Y1, Y2, Y3] = [
      HANDOFF_Y0,
      HANDOFF_Y0 + HANDOFF_ROW_PITCH,
      HANDOFF_Y0 + 2 * HANDOFF_ROW_PITCH,
      HANDOFF_QUOTE_Y,
    ],
    h = g * named(t, c.handoffs);
  requestCard(x0, Y0, { alpha: g });
  // The two handoffs draw on together at the tip pace, by the longer one's length (drawShare).
  const handoffs = [
      linkPoints(x0 + cw, Y0, a1, Y1 - AGENT_R, { route: "hv" }),
      linkPoints(a1 + AGENT_R, Y1, a2, Y2 - AGENT_R, { route: "hv" }),
    ],
    longest = Math.max(...handoffs.map(lengthOf)),
    drawFrom = drawStart(c.handoffs + 0.05, longest),
    draw = drawShare(t, drawFrom, longest);
  link(x0 + cw, Y0, a1, Y1 - AGENT_R, { route: "hv", alpha: h, upto: draw });
  link(a1 + AGENT_R, Y1, a2, Y2 - AGENT_R, { route: "hv", alpha: h, upto: draw });
  agents(
    [
      [a1, Y1],
      [a2, Y2],
    ],
    { alpha: h },
  );
  nameText(word("two-handoffs"), a1, Y1 + AGENT_R + NAME_GAP, { valign: "top", alpha: h });
  nameText(SUMMARY, a2 + AGENT_R + NAME_GAP, Y2, {
    align: "left",
    alpha: g * named(t, c.summaryName),
  });
  // The request travels from the card through both Agents, smaller after each, until the one line stands: a mark that
  // travels, so it goes by the structural glide over its way, where it went as a stroke's tip draws (652 px/s). It
  // sets off once both handoffs have drawn on, or as much sooner, while they draw, as it needs to reach the second
  // Agent by the time the one line leaves it; it enters and leaves by its size and eases to its smaller size as it
  // reaches each Agent. The chain's glides carry it as it goes: it makes its way down to the first Agent while the
  // chain rests or has all but settled, and its last stretch, slowing, as the chain sets off again, so the two paces
  // never add up to more than a glide's.
  const path = [
      [x0 + cw, Y0],
      [a1, Y0],
      [a1, Y1],
      [a2, Y1],
      [a2, Y2],
    ],
    way = lengthOf(path),
    setOff = Math.max(
      drawFrom,
      Math.min(drawFrom + drawTime(longest), c.single + 0.05 - glideTime(way)),
    ),
    p = glideShare(t, setOff, way);
  if (p > 0 && p < 1)
    dot(
      ...along(path, p).point,
      (12 - 3 * ease((p - 0.37) / 0.1) - 3 * ease((p - 0.7) / 0.1)) *
        ease(p / 0.08) *
        ease((1 - p) / 0.08),
      { color: P.ink, alpha: g },
    );
  const q = g * named(t, c.single);
  link(a2, Y2 + AGENT_R, qx, Y3, { route: "vh", alpha: q, draw: { t, at: c.single + 0.05 } });
  quoteCard(qx, Y3, { alpha: q, words: g * named(t, c.quote) });
  // The line is named by its noun on its word, 一句 / "a single line".
  nameText(word("a-single-line"), qx + qw / 2, Y3 + QUOTE_HALF + NAME_GAP, {
    valign: "top",
    alpha: g * named(t, c.oneLine),
  });
}
/* 04.3 The line followed to the letter, on a table of records: rows 2 and 4 are corrections of the rows above them
 * (the same code and date, a new value), and deduplicating by code and date strikes exactly those rows. What happens
 * to the corrections joins under their name as its qualifier: on its own word in Chinese, and with the name in
 * English, which says the deletion before it names them. */
/* The table of 04.3: TABLE_W by TABLE_H at TABLE_Y, its records inset TABLE_PAD and starting ROW_Y under its top at
 * ROW_PITCH, the quote card TABLE_QUOTE_Y above it and the qualifier TABLE_GAP right of it. Each corrected row is
 * ringed RING_X left of the row's start and struck from STRIKE_IN to STRIKE_OUT past its value. */
const TABLE_W = 560,
  TABLE_H = 226,
  TABLE_Y = 420,
  TABLE_PAD = 60,
  TABLE_QUOTE_Y = 300,
  TABLE_GAP = 40,
  ROW_Y = 37,
  ROW_PITCH = 38,
  RING_X = 22,
  RING_R = 7,
  STRIKE_IN = 8,
  STRIKE_OUT = 10;
export function deleteStage(s, t, c, g) {
  const TW = TABLE_W,
    TH = TABLE_H,
    keepName = word("corrections-that-had-to-stay"),
    // The table stands centred and makes room on its right as the corrections are named there, gliding with the
    // words under it and the strikes on it as one unit.
    room = glideShare(t, c.corrections - 0.1, (TABLE_GAP + measure(keepName)) / 2, 0.8),
    tx = FRAME_AXIS - (TW + room * (TABLE_GAP + measure(keepName))) / 2,
    ty = TABLE_Y,
    qw = quoteWidth(),
    qy = TABLE_QUOTE_Y;
  quoteCard(tx + TW / 2 - qw / 2, qy, { alpha: g });
  link(tx + TW / 2, qy + QUOTE_HALF, tx + TW / 2, ty, {
    alpha: g,
    draw: { t, at: c.follow + 0.05 },
  });
  nameText(word("to-the-letter"), tx + TW / 2 + NAME_GAP, (qy + QUOTE_HALF + ty) / 2, {
    align: "left",
    alpha: g * named(t, c.follow),
  });
  card(tx, ty, TW, TH, { alpha: g });
  const rx = tx + TABLE_PAD,
    rw = TW - 2 * TABLE_PAD,
    ry = ty + ROW_Y,
    step = ROW_PITCH;
  recordRows(rx, ry, rw, [0, 1, 3], { step, alpha: g });
  // The corrections stand brighter once they are named, each with a ring at its start; they are struck when the line
  // is said to delete them, each strike drawn on at the tip pace by its own length, and step back.
  const v1 = valueCell(rx, rw)[1],
    named2 = g * named(t, c.corrections),
    struck = drawnShare({ t, at: c.deleted + 0.05 }, v1 + STRIKE_OUT - (rx - STRIKE_IN));
  recordRows(rx, ry, rw, [2, 4], {
    step,
    alpha: g * mix(1, 0.5, struck),
    color: blend(P.muted, P.ink, named2),
  });
  stroke(
    () => {
      for (const r of [2, 4]) {
        ctx.moveTo(rx - RING_X + RING_R, ry + r * step);
        ctx.arc(rx - RING_X, ry + r * step, RING_R, 0, Math.PI * 2);
      }
    },
    { color: P.ink, alpha: named2, width: 2.5 },
  );
  stroke(
    () => {
      for (const r of [2, 4]) {
        ctx.moveTo(rx - STRIKE_IN, ry + r * step);
        ctx.lineTo(mix(rx - STRIKE_IN, v1 + STRIKE_OUT, struck), ry + r * step);
      }
    },
    { color: P.ink, alpha: g * ramp(t, c.deleted - 0.15, 0.3), width: 3 },
  );
  // English says what is deleted after the verb, in the clause that opens on it: the corrections and their state stand
  // on "would delete", so neither is read after its words; Chinese names them in its own order.
  termRow(
    t,
    [keepName],
    [L(c.corrections, c.deleted)],
    [word("deleted")],
    [L(c.deletedName, c.deleted)],
    tx + TW + TABLE_GAP,
    ry + 3 * step - labelSize(LABEL) / 2,
    { alpha: g, inline: false },
  );
}
/* 04.3 The summary made reading faster, which is fine; the trouble is that it takes the place of the original words.
 * The original stands upper left and the summary lower right, named at its right from the words that open the
 * thought; on "takes the place" that joins under the summary's name, and the summary moves into the original's place
 * while the original steps down and aside, and when no one goes back to it its words fade, leaving its dashed place,
 * which keeps its name until the stage leaves. Each name travels with its card, and both states stand centred with
 * their names. */
/* 04.3 The two cards' places: the original at ORIGINAL_Y and the summary at SUMMARY_Y, SWAP_GAP apart, a card's name
 * CARD_GAP from it. On "takes the place" the summary rises SWAP_GAP to the original's place while the original steps
 * down ORIGINAL_STEP and aside. */
const ORIGINAL_Y = 400,
  ORIGINAL_LOW_Y = 670,
  ORIGINAL_STEP = ORIGINAL_LOW_Y - ORIGINAL_Y,
  SUMMARY_Y = 560,
  SWAP_GAP = 160,
  CARD_GAP = 40,
  QUICK_GAP = 16,
  CHECK_GAP = 26;
export function replaceStage(s, t, c, g) {
  const cw = requestWidth(),
    qw = quoteWidth(),
    gone = word("no-one-goes-back"),
    summary = [word("the-summary")],
    takes = [word("takes-their-place")],
    nameW = Math.max(measure(summary[0]), measure(takes[0], NOTE)),
    col = Math.max(cw, qw),
    left = FRAME_AXIS - (col + CARD_GAP + Math.max(measure(gone), nameW)) / 2,
    start = FRAME_AXIS - (cw + SWAP_GAP + qw + CARD_GAP + measure(summary[0])) / 2;
  const step = glideShare(t, c.replace + 0.05, ORIGINAL_STEP, 0.6),
    take = glideShare(
      t,
      c.replace + 0.35,
      Math.hypot(start + cw + SWAP_GAP - left - (col - qw) / 2, SWAP_GAP),
      0.7,
    ),
    // The original steps down at once and aside as the summary rises, so neither card passes over the other. Its move
    // aside is a glide over its own way, across its step, that gives its pace up to the step's: it gathers pace as the
    // step slows, so the card and its name never move faster than a glide, where the two moves, the one aside timed by
    // the summary's way, moved them at up to 469 px/s in Chinese and 547 in English.
    aside = yieldingShare(t, c.replace + 0.35, left + (col - cw) / 2 - start, 0.7, (at) =>
      crossYield(at, c.replace + 0.05, ORIGINAL_STEP, 0.6),
    ),
    fade = soon(t, c.noOne + 0.05, 1);
  const ox = mix(start, left + (col - cw) / 2, aside),
    oy = mix(ORIGINAL_Y, ORIGINAL_LOW_Y, step),
    qx = mix(start + cw + SWAP_GAP, left + (col - qw) / 2, take),
    qy = mix(SUMMARY_Y, ORIGINAL_Y, take);
  // Before it takes the place, the summary is drawn from the original: a link carries its reading along.
  link(start + cw, ORIGINAL_Y, start + cw + SWAP_GAP + qw / 2, SUMMARY_Y - QUOTE_HALF, {
    route: "hv",
    alpha: g * (1 - ramp(t, c.replace - 0.15, 0.25)),
    flow: flowClock(t),
  });
  requestCard(ox, oy, { alpha: g * (1 - fade), ink: mix(1, 0.58, step), frame: g, dash: fade });
  nameText(word("original-words"), ox + cw / 2, oy + REQUEST_HALF + NAME_GAP, {
    valign: "top",
    alpha: g * named(t, c.original),
  });
  nameText(gone, ox + cw + CARD_GAP, oy, { align: "left", alpha: g * named(t, c.noOne) });
  quoteCard(qx, qy, { alpha: g });
  termRow(
    t,
    summary,
    [c.first3c],
    takes,
    [c.replace],
    qx + qw + CARD_GAP,
    qy - labelSize(LABEL) / 2,
    {
      alpha: g,
      inline: false,
    },
  );
  // Faster to read: a check below the summary, which travels with it; the check and its words centre on the card
  // together. The check's ink runs from 12.75 px left of its point to 13.85 px right, and the words start 26 px right.
  const fast = g * named(t, c.fast),
    quick = word("reading-faster"),
    fx = qx + qw / 2 - (CHECK_GAP - 12.75 + measure(quick)) / 2,
    fy = qy + QUOTE_HALF + NAME_GAP + QUICK_GAP;
  check(fx, fy, 22, { color: P.ink, alpha: fast });
  nameText(quick, fx + CHECK_GAP, fy, { align: "left", alpha: fast });
}
