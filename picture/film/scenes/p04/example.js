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
import { named } from "filmkit/naming/lists.js";
import { listIn, reachAt } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { nameText, rejectedName, termRow, termRowLayout } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { ease, mix, ramp, soon } from "filmkit/timing/easing.js";
import { crossYield, drawShare, drawStart, drawTime, glideShare, glideTime, yieldingShare } from "../../timing/pauses.js";
import { agents, card, recordRows, valueCell } from "./marks.js";
/* The request in the researcher's words and the line two handoffs leave of it. The Chinese first line keeps the
 * wording the film's later statements of the goal use, 不能多出重复记录; the second is the spoken clause without 但,
 * its comma and the vendor, as the English Corrections stay leaves the vendor. */
export const REQUEST = () =>
  L(["不能多出重复记录", "更正过的数据一定要留下"], ["No duplicate records", "Corrections stay"]);
export const QUOTE = () => L("按股票代码和日期去重", "Deduplicate by stock code and date");
/* 04.1 The contract: a wide document whose four rows are its rules, named ETHOS's Product Design Contract; the rows
 * brighten as its four rules of judgment are named. */
export function contractStage(s, t, c, g) {
  const W = 520,
    H = 250,
    x = 960 - W / 2,
    y = 470 - H / 2,
    a = g;
  documentIcon(x, y, W, H, { alpha: a, rows: 0 });
  const lit = soon(t, c.rules + 0.05, 0.5);
  stroke(
    () => {
      for (let k = 0; k < 4; k++) {
        const ry = y + H * (0.22 + k * 0.2);
        ctx.moveTo(x + 40, ry);
        ctx.lineTo(x + W - (k % 2 ? 120 : 40), ry);
      }
    },
    { color: P.ink, alpha: a * mix(0.45, 1, lit), width: 3 },
  );
  nameText("ETHOS", 960, y - NAME_GAP, { valign: "bottom", alpha: a * named(t, c.ethos) });
  nameText(L("产品设计契约", "Product Design Contract"), 960, y + H + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, c.contract),
  });
  nameText(L("四条判断的准则", "Four rules of judgment"), 960, y + H + NAME_GAP + 44, {
    valign: "top",
    alpha: a * named(t, c.rules),
  });
}
/* 04.1 The example: the pipeline at the centre, its data flowing; it is there only to show the idea, and a measured
 * case is refused. The idea stands centred under the pipeline while it is alone; the refusal joins it at its place in
 * the row, dimmed with its cross from its first frame, since the voice refuses it before it names it, and the row
 * glides as one unit to centre on the pipeline's axis. */
export function exampleStage(s, t, c, g) {
  const m = pipelineMark(960, 470, 900, { alpha: g, flow: flowClock(t) });
  nameText(L("一个例子", "One example"), 960, m.top - NAME_GAP, {
    valign: "bottom",
    alpha: g * named(t, c.example),
  });
  const idea = L("只为说明道理", "To show the idea"),
    refused = L("实测", "A measured case");
  const w1 = measure(idea),
    row = w1 + 80 + measure(refused) + 42,
    x1 = mix(960 - w1 / 2, 960 - row / 2, glideShare(t, c.measured + 0.05, (row - w1) / 2, 0.6)),
    y = m.bottom + NAME_GAP + 18;
  nameText(idea, x1, y, { align: "left", alpha: g * named(t, c.idea) });
  rejectedName(refused, x1 + w1 + 80, y, {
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
export function requestStage(s, t, c, g) {
  const Y = mix(470, 400, glideShare(t, c.researcher + 0.05, 70, 0.6));
  const m = pipelineMark(960, Y, 900, {
    alpha: g,
    flow: flowClock(t),
    backDraw: { t, at: c.runAgain + 0.05 },
  });
  const term = [L("行情数据管线", "Market-data pipeline")],
    qual = [L("可以再次运行", "can be run again")],
    { height } = termRowLayout(term, qual, Infinity, false);
  termRow(t, term, [c.pipe], qual, [c.runAgain], 960, m.top - NAME_GAP - height, {
    alpha: g,
    align: "center",
  });
  const lines = REQUEST(),
    ats = [c.dup, c.corrected],
    who = L("研究员", "A researcher"),
    // The figure's half width, its shoulders' arc, and its name's: the lines keep 36 px from the one and 30 px from
    // the other.
    figure = 1.55 * 15 * 1.2,
    nameHalf = measure(who) / 2,
    unit = Math.max(figure, nameHalf),
    lead = Math.max(figure + 36, nameHalf + 30),
    // The group reaches `unit` left of the figure and, as the lines arrive, to the end of the widest of them.
    reach = reachAt(
      t,
      unit,
      lines.map((v, i) => [ats[i], lead + measure(v)]),
    ),
    PX = 960 - (reach - unit) / 2,
    RY = 690,
    on = g * named(t, c.researcher);
  person(PX, RY, { alpha: on, size: 1.2 });
  nameText(who, PX, RY + 28 + NAME_GAP, { valign: "top", alpha: on });
  lines.forEach((v, i) =>
    nameText(v, PX + lead, RY - 24 + i * 50, {
      align: "left",
      alpha: g * listIn(t, ats, i),
      set: "request",
    }),
  );
}
/* The request as a card: the two lines inside a rounded outline. */
const requestWidth = () => Math.max(...REQUEST().map((v) => measure(v))) + 56;
function requestCard(x, y, { alpha = 1, ink = 1, frame = alpha, dash = 0 } = {}) {
  const w = requestWidth();
  card(x, y - 54, w, 108, { alpha: frame * (1 - dash) });
  if (dash > 0) card(x, y - 54, w, 108, { alpha: frame * dash * 0.8, dash: [8, 9] });
  REQUEST().forEach((v, i) =>
    nameText(v, x + 28, y - 21 + i * 42, { align: "left", alpha: alpha * ink, set: "original" }),
  );
  return w;
}
/* The summary as a card: its one line inside a brighter outline. */
const quoteWidth = () => measure(QUOTE()) + 56;
function quoteCard(x, y, { alpha = 1, words = alpha } = {}) {
  const w = quoteWidth();
  card(x, y - 32, w, 64, { alpha, color: P.ink });
  nameText(QUOTE(), x + w / 2, y, { alpha: words });
  return w;
}
/* 04.3 Two handoffs: the request steps down through two Agents and leaves the second as one line, the summary. The
 * chain descends so the stage stands as a block, not a strip; the summary shows its words when they are said. The
 * chain stands centred on what it shows: the card and the two Agents, then the summary's name, then the line's card.
 * Each that reaches further glides the chain as one unit so that the glide is halfway as that part arrives on its
 * words, so the stage stays balanced while it widens instead of standing aside for a part before it comes. */
export function handoffStage(s, t, c, g) {
  const cw = requestWidth(),
    qw = quoteWidth(),
    SUMMARY = L("一个 Agent 写的总结", "An Agent's summary"),
    // The chain's reach from its card's left edge while it shows the card and the two Agents (to the second Agent's
    // outline), with the summary's name, and when it is whole (to the summary's outline).
    first = cw + 323.25,
    named2 = cw + 322 + NAME_GAP + measure(SUMMARY),
    whole = cw + 421.25 + qw,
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
    x0 = 960 - (cw + 120 + 180 + 120 + qw) / 2 + (whole - reach) / 2,
    a1 = x0 + cw + 120,
    a2 = a1 + 180,
    qx = a2 + 120,
    [Y0, Y1, Y2, Y3] = [380, 465, 550, 640],
    h = g * named(t, c.handoffs);
  requestCard(x0, Y0, { alpha: g });
  // The two handoffs draw on together at the tip pace, by the longer one's length (drawShare).
  const handoffs = [
      linkPoints(x0 + cw, Y0, a1, Y1 - 22, { route: "hv" }),
      linkPoints(a1 + 22, Y1, a2, Y2 - 22, { route: "hv" }),
    ],
    longest = Math.max(...handoffs.map(lengthOf)),
    drawFrom = drawStart(c.handoffs + 0.05, longest),
    draw = drawShare(t, drawFrom, longest);
  link(x0 + cw, Y0, a1, Y1 - 22, { route: "hv", alpha: h, upto: draw });
  link(a1 + 22, Y1, a2, Y2 - 22, { route: "hv", alpha: h, upto: draw });
  agents(
    [
      [a1, Y1],
      [a2, Y2],
    ],
    { alpha: h },
  );
  nameText(L("两次交接", "Two handoffs"), a1, Y1 + 22 + NAME_GAP, { valign: "top", alpha: h });
  nameText(SUMMARY, a2 + 22 + NAME_GAP, Y2, {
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
  link(a2, Y2 + 22, qx, Y3, { route: "vh", alpha: q, draw: { t, at: c.single + 0.05 } });
  quoteCard(qx, Y3, { alpha: q, words: g * named(t, c.quote) });
  // The line is named by its noun on its word, 一句 / "a single line".
  nameText(L("一句", "A single line"), qx + qw / 2, Y3 + 32 + NAME_GAP, {
    valign: "top",
    alpha: g * named(t, c.oneLine),
  });
}
/* 04.3 The line followed to the letter, on a table of records: rows 2 and 4 are corrections of the rows above them
 * (the same code and date, a new value), and deduplicating by code and date strikes exactly those rows. What happens
 * to the corrections joins under their name as its qualifier: on its own word in Chinese, and with the name in
 * English, which says the deletion before it names them. */
export function deleteStage(s, t, c, g) {
  const TW = 560,
    TH = 226,
    keepName = L("要留下的更正", "Corrections that had to stay"),
    // The table stands centred and makes room on its right as the corrections are named there, gliding with the
    // words under it and the strikes on it as one unit.
    room = glideShare(t, c.corrections - 0.1, (40 + measure(keepName)) / 2, 0.8),
    tx = 960 - (TW + room * (40 + measure(keepName))) / 2,
    ty = 420,
    qw = quoteWidth(),
    qy = 300;
  quoteCard(tx + TW / 2 - qw / 2, qy, { alpha: g });
  link(tx + TW / 2, qy + 32, tx + TW / 2, ty, { alpha: g, draw: { t, at: c.follow + 0.05 } });
  nameText(L("照这句话执行", "To the letter"), tx + TW / 2 + NAME_GAP, (qy + 32 + ty) / 2, {
    align: "left",
    alpha: g * named(t, c.follow),
  });
  card(tx, ty, TW, TH, { alpha: g });
  const rx = tx + 60,
    rw = TW - 120,
    ry = ty + 37,
    step = 38;
  recordRows(rx, ry, rw, [0, 1, 3], { step, alpha: g });
  // The corrections stand brighter once they are named, each with a ring at its start; they are struck when the line
  // is said to delete them, each strike drawn on at the tip pace by its own length, and step back.
  const v1 = valueCell(rx, rw)[1],
    named2 = g * named(t, c.corrections),
    struck = drawnShare({ t, at: c.deleted + 0.05 }, v1 + 10 - (rx - 8));
  recordRows(rx, ry, rw, [2, 4], {
    step,
    alpha: g * mix(1, 0.5, struck),
    color: blend(P.muted, P.ink, named2),
  });
  stroke(
    () => {
      for (const r of [2, 4]) {
        ctx.moveTo(rx - 22 + 7, ry + r * step);
        ctx.arc(rx - 22, ry + r * step, 7, 0, Math.PI * 2);
      }
    },
    { color: P.ink, alpha: named2, width: 2.5 },
  );
  stroke(
    () => {
      for (const r of [2, 4]) {
        ctx.moveTo(rx - 8, ry + r * step);
        ctx.lineTo(mix(rx - 8, v1 + 10, struck), ry + r * step);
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
    [L("被删除", "deleted")],
    [L(c.deletedName, c.deleted)],
    tx + TW + 40,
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
export function replaceStage(s, t, c, g) {
  const cw = requestWidth(),
    qw = quoteWidth(),
    gone = L("没人再回头看", "No one goes back"),
    summary = [L("总结", "The summary")],
    takes = [L("顶替了原话", "takes their place")],
    nameW = Math.max(measure(summary[0]), measure(takes[0], NOTE)),
    col = Math.max(cw, qw),
    left = 960 - (col + 40 + Math.max(measure(gone), nameW)) / 2,
    start = 960 - (cw + 160 + qw + 40 + measure(summary[0])) / 2;
  const step = glideShare(t, c.replace + 0.05, 270, 0.6),
    take = glideShare(
      t,
      c.replace + 0.35,
      Math.hypot(start + cw + 160 - left - (col - qw) / 2, 160),
      0.7,
    ),
    // The original steps down at once and aside as the summary rises, so neither card passes over the other. Its move
    // aside is a glide over its own way, across its step, that gives its pace up to the step's: it gathers pace as the
    // step slows, so the card and its name never move faster than a glide, where the two moves, the one aside timed by
    // the summary's way, moved them at up to 469 px/s in Chinese and 547 in English.
    aside = yieldingShare(t, c.replace + 0.35, left + (col - cw) / 2 - start, 0.7, (at) =>
      crossYield(at, c.replace + 0.05, 270, 0.6),
    ),
    fade = soon(t, c.noOne + 0.05, 1);
  const ox = mix(start, left + (col - cw) / 2, aside),
    oy = mix(400, 670, step),
    qx = mix(start + cw + 160, left + (col - qw) / 2, take),
    qy = mix(560, 400, take);
  // Before it takes the place, the summary is drawn from the original: a link carries its reading along.
  link(start + cw, 400, start + cw + 160 + qw / 2, 528, {
    route: "hv",
    alpha: g * (1 - ramp(t, c.replace - 0.15, 0.25)),
    flow: flowClock(t),
  });
  requestCard(ox, oy, { alpha: g * (1 - fade), ink: mix(1, 0.58, step), frame: g, dash: fade });
  nameText(L("原话", "Original words"), ox + cw / 2, oy + 54 + NAME_GAP, {
    valign: "top",
    alpha: g * named(t, c.original),
  });
  nameText(gone, ox + cw + 40, oy, { align: "left", alpha: g * named(t, c.noOne) });
  quoteCard(qx, qy, { alpha: g });
  termRow(t, summary, [c.first3c], takes, [c.replace], qx + qw + 40, qy - labelSize(LABEL) / 2, {
    alpha: g,
    inline: false,
  });
  // Faster to read: a check below the summary, which travels with it; the check and its words centre on the card
  // together. The check's ink runs from 12.75 px left of its point to 13.85 px right, and the words start 26 px right.
  const fast = g * named(t, c.fast),
    quick = L("读得快", "Reading faster"),
    fx = qx + qw / 2 - (26 - 12.75 + measure(quick)) / 2,
    fy = qy + 32 + NAME_GAP + 16;
  check(fx, fy, 22, { color: P.ink, alpha: fast });
  nameText(quick, fx + 26, fy, { align: "left", alpha: fast });
}
