/* 07.3-07.4 rule four itself: its heading with the complete mark as its glyph, nothing added; every obligation finds
 * its one owner; ETHOS holds its own repository to the same obligations, a replacement is never weaker, the declared
 * check catching every duplicate the script caught, and a Change closes on what it delivered. */

import { ctx } from "filmkit/canvas.js";
import { flowClock, link } from "../../drawing/links.js";
import { ethosMark, markExtent } from "../../drawing/mark.js";
import { fill, labelSize, measure, stroke } from "filmkit/drawing/strokes.js";
import { check } from "../../drawing/symbols.js";
import { kernelIcon, ledger, repoIcon, terminalIcon } from "../../drawing/workspace.js";
import { en, L } from "../../edition.js";
import { GLYPH_GAP, KICK_Y, RULE_Y, ruleHeadingLayout } from "../../framing/rules.js";
import { named } from "filmkit/naming/lists.js";
import { listIn } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { LEADING, nameText, rejectedName, termRow, termRowLayout } from "../../naming/names.js";
import { CONTENT_CY, rowNameTop } from "../../naming/placement.js";
import { FRAME_AXIS, FRAME_CY, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { cues } from "../../timing/cues.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { crossYield, glideShare, pacedWay } from "../../timing/pauses.js";
import { card, recordRows } from "../p04/marks.js";
import { SCRIPT, listRows, nameWidth, taskList } from "./example.js";
/* Rule four's table: the key at LEG, the duties at DUTY and the owners at OWN; the columns' axes at C1_X and C2_X,
 * the three repositories of the second column at REPO_PITCH about C2_X, the kernel's radius, the repositories' size,
 * the key's gap and run, and the gap links keep from the marks they join. */
const LEG = 770,
  DUTY = 410,
  OWN = 580,
  C1_X = 690,
  C2_X = 1230,
  REPO_PITCH = 110,
  KERNEL = 34,
  REPO = [96, 76],
  KEY_GAP = 16,
  KEY_RUN = 96,
  LINK_GAP = 12;
/* 07.4's own repository stage: the kernel at KERNEL_X with radius KERNEL_R and reach KERNEL_REACH, the ledger on the
 * frame's axis, the other repositories at REPO_GROUP_X at one pitch, its own repository at OWN_Y and the group at
 * GROUP_Y; the links turn at LINK_TURN_X and leave the kernel KERNEL_LINK_OUT right of its centre. */
const KERNEL_X = 620,
  KERNEL_R = 60,
  KERNEL_REACH = 52,
  KERNEL_LINK_OUT = 72,
  LINK_TURN_X = 1124,
  OWN_REPO = [180, 110],
  OWN_Y = 330,
  GROUP_Y = 690,
  GROUP_W = 100,
  GROUP_H = 76,
  OWN_LEDGER = [100, 130],
  REPO_GROUP_X = 1210,
  REPO_GROUP_PITCH = 120,
  REPO_GROUP = [0, 1, 2].map((i) => REPO_GROUP_X + i * REPO_GROUP_PITCH);
/* The replacement's row and the duplicates card: the script and the duplicates either side of the frame's axis at
 * ROW_HALF, the duplicates' records inset DUP_INSET inside their card and DUP_ROW_UP above its centre; links stop
 * MARK_GAP short of their marks, and the duplicates' link rises UP_INSET inside the check's right edge. */
const ROW_HALF = 260,
  DUP_INSET = 30,
  DUP_ROW_UP = 18,
  MARK_GAP = 10,
  UP_INSET = 30;
/* The official Change and the record: the Change at CHANGE_X, the bracket BRACKET_W wide and BRACKET_H either side of
 * its rows; the record's ledger CLOSING_LEDGER at least RECORD_MIN_DX right of the Change, its link stopping
 * LEDGER_GAP short of it, and the refusal REFUSAL_DROP below the names' line. */
const CHANGE_X = 700,
  CLOSING_LEDGER = [110, 140],
  RECORD_MIN_DX = 540,
  BRACKET_W = 14,
  BRACKET_INSET = 18,
  BRACKET_GAP = 2,
  BRACKET_H = 21,
  LEDGER_GAP = 7,
  LINK_INSET = 4,
  REFUSAL_DROP = 100;
/* Repositories of one group drawn as one mark: their stores one fill, their outlines and branch glyphs one stroke, so
 * one name names the group. `checks` ticks each with a check of its own, again in one stroke. */
export function repoGroup(xs, y, w, h, { alpha = 1, checks = 0 } = {}) {
  if (alpha < 0.01) return;
  fill(() => xs.forEach((x) => ctx.roundRect(x - w / 2, y - h / 2, w, h, 12)), {
    color: P.row,
    alpha,
  });
  stroke(
    () =>
      xs.forEach((x) => {
        ctx.roundRect(x - w / 2, y - h / 2, w, h, 12);
        const gx = x - w / 2 + 22,
          gy = y - h / 2 + 18;
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + 26);
        ctx.moveTo(gx, gy + 18);
        ctx.quadraticCurveTo(gx, gy + 8, gx + 14, gy + 6);
      }),
    { color: P.ink, alpha, width: 2.5 },
  );
  if (checks > 0.01)
    stroke(
      () =>
        xs.forEach((x) => {
          const cx = x + w * 0.16,
            cy = y + 4,
            k = 26;
          ctx.moveTo(cx - k * 0.5, cy);
          ctx.lineTo(cx - k * 0.12, cy + k * 0.38);
          ctx.lineTo(cx + k * 0.55, cy - k * 0.42);
        }),
      { color: P.ink, alpha: alpha * checks, width: 3.5 },
    );
}
/* Rule four's heading: its glyph is the complete mark. At rest it stands in the rules' shared place (framing/rules.js)
 * with the rule's illustration below; it settles there from its opening state, where it stands alone in the middle of
 * the band, larger, while the rule is spoken. The complete mark at the rule one heading's size of 560 would reach above
 * the action-safe area at the top, so the glyph at rest is 240. Opening, the glyph stands on the frame's axis with the
 * rule's number and then its statement centred under it, one column: beside the large mark the statement's single line
 * of type carried a third of the picture's weight, so a heading centred by its box stood with its mass 217 px left of
 * x 960 in English on 15 December, and one centred by its mass would have stood its box 200 px right. The opening
 * glyph is 600, so the column, as narrow as the Chinese statement, still covers a tenth of the band: at 500 it covered
 * 6% to 9% of it for 3.8 s. */
const GLYPH = 240,
  OPENING = 600,
  FULL = { datum: 1, passages: 1, boundary: 1 };
function ruleHeading(t, { kick, kickAt, rule, ruleAt, settleAt, alpha }) {
  const rest = ruleHeadingLayout(kick, rule, GLYPH, FULL),
    // Opening, the glyph, the number and the statement stand in one column centred on the axis and on y 500, the
    // glyph's gap to the text the heading's own.
    e = markExtent(OPENING, FULL),
    text =
      RULE_Y +
      labelSize(LABEL) * (1 + LEADING * (rest.lines.length - 1)) -
      (KICK_Y - labelSize(NOTE) / 2),
    top = CONTENT_CY - (e.bottom - e.top + GLYPH_GAP + text) / 2,
    open = {
      mx: FRAME_AXIS - (e.left + e.right) / 2,
      my: top - e.top,
      dy: top + e.bottom - e.top + GLYPH_GAP + labelSize(NOTE) / 2 - KICK_Y,
      kick: FRAME_AXIS - measure(kick, NOTE) / 2,
      rule: FRAME_AXIS - Math.max(...rest.lines.map((v) => measure(v))) / 2,
    };
  // While the rule is spoken the column drifts slowly up, as one, toward the glyph's place in voice time, keeping the
  // axis. It settles on the next words by the structural glide: the column rises as one and its parts move across
  // early, and the lines rise the rest of their way late, so they stand clear of the glyph's lower arm before they
  // rise past it into the heading's row. `place(g, oy)` gives, at the share g of the settle from a column drifted oy,
  // the glyph's datum, its size, the lines' left ends and their offset from the heading's rows.
  const place = (g, oy) => {
    const across = 1 - (1 - g) ** 2,
      rise = rest.my - open.my - oy,
      dy = open.dy + oy + rise * across - (open.dy + oy + rise) * g * g;
    return {
      mx: mix(open.mx, rest.mx, across),
      my: open.my + oy + rise * across,
      size: mix(OPENING, GLYPH, across),
      kick: mix(open.kick, rest.tx, across),
      rule: mix(open.rule, rest.tx, across),
      dy,
    };
  };
  // The settle is timed by the part that moves fastest: a corner of the shrinking glyph or the start of a line.
  const parts = [
      ...[e.left, e.right].flatMap((x) =>
        [e.top, e.bottom].map((y) => (p) => [
          p.mx + (x * p.size) / OPENING,
          p.my + (y * p.size) / OPENING,
        ]),
      ),
      (p) => [p.kick, KICK_Y + p.dy],
      (p) => [p.rule, RULE_Y + p.dy],
    ],
    way = Math.max(...parts.map((part) => pacedWay((g) => part(place(g, 0))))),
    drift = 0.12 * clamp((voiceTime(t) - voiceTime(kickAt)) / 4),
    p = place(glideShare(t, settleAt + 0.05, way, 0.9), drift * (rest.my - open.my));
  ethosMark(p.mx, p.my, p.size, { alpha });
  nameText(kick, p.kick, KICK_Y + p.dy, {
    align: "left",
    size: NOTE,
    color: P.muted,
    alpha: alpha * named(t, kickAt),
  });
  nameText(rest.lines, p.rule, RULE_Y + p.dy, {
    align: "left",
    valign: "top",
    alpha: alpha * named(t, ruleAt),
  });
}
/* 07.3. Rule four's heading stands in the middle of the band while the rule is spoken, its glyph the complete mark
 * with nothing added, and the rule's restatement joins on its words, at the name size: every obligation linked to
 * exactly one owner, standing at the foot of the band from its words as the key of the table that builds above it.
 * On its first words the heading settles at the top, and the table builds on its words: the obligation that is the
 * same for every repository in the first column, owned by ETHOS (the kernel, so the mark keeps its single place in the
 * heading), and each repository's own checks in the second, owned by the repositories. Heading and key frame the
 * columns from the start, centred on the frame. The table of the two columns builds as one unit: while its first
 * column stands alone it stands on the frame's axis under the heading, and on the words that bring the second owner
 * the table glides to its place, the two columns at one distance either side of the axis. */
export function ruleFour(s, t, a) {
  if (a <= 0) return;
  const [kickAt, ruleAt, everyAt, oneAt, sharedAt, ethosAt, eachAt, ownAt] = cues(s, [
    ["第四条准则", "rule four"],
    ["义务消失", "retire a mechanism"],
    ["每一项义务", "Every obligation"],
    ["只有一个归属", "exactly one owner"],
    ["对所有仓库都一样的义务", "the same for every repository"],
    ["归 ETHOS", "belongs to ETHOS"],
    ["每个仓库", "each repository"],
    ["只声明自己特有的检查", "declares only the checks"],
  ]);
  // The statement stands on one line in both editions, authored so, past the width at which headings wrap. The heading
  // settles on the restatement's first words, so the restatement arriving at the foot is never read as a line of the
  // column above it, and it is settled before the table's first words.
  ruleHeading(t, {
    kick: word("rule-four"),
    kickAt,
    rule: en
      ? [word("retire-a-mechanism-when-its-obligation-disappears")]
      : word("retire-a-mechanism-when-its-obligation-disappears"),
    ruleAt,
    settleAt: everyAt,
    alpha: a,
  });
  const heads = [everyAt, oneAt],
    duties = [sharedAt, ownAt],
    owners = [ethosAt, eachAt],
    // The columns' axes: the first on the frame's axis while it stands alone, then both either side of it. They
    // glide across on the owners' word while the links' flows run down them, so the flows give their pace up to the
    // glide (timing/pauses.js crossYield): the two paces join at right angles.
    glideAt = eachAt + 0.05,
    glideWay = FRAME_AXIS - C1_X,
    glideLeast = 0.9,
    shift = mix(glideWay, 0, glideShare(t, glideAt, glideWay, glideLeast)),
    yielded = crossYield(t, glideAt, glideWay, glideLeast),
    C1 = C1_X + shift,
    C2 = C2_X + shift,
    flow = flowClock(t) - yielded,
    G = [C2 - REPO_PITCH, C2, C2 + REPO_PITCH],
    // The owners' names share one baseline under the taller of their marks.
    ownerTop = rowNameTop([OWN + KERNEL, OWN + REPO[1] / 2]),
    e = a * named(t, ethosAt),
    r = a * named(t, eachAt),
    o = a * named(t, ownAt);
  // The restatement, an obligation linked to one owner, named by the two concepts rather than the sentence that states
  // the rule, at the name size and both at full ink. It stands at the foot from its first words, centred on the frame
  // as the table's key, so it is never read as a line of the heading's statement and never carried away from it, and
  // it holds the picture on the centre while the columns above it build.
  const every = word("obligation-2"),
    one = word("exactly-one-owner"),
    keyWidth = measure(every) + 2 * KEY_GAP + KEY_RUN + measure(one),
    kx = FRAME_AXIS - keyWidth / 2,
    ky = LEG;
  nameText(every, kx, ky, {
    align: "left",
    alpha: a * named(t, heads[0]),
    set: "07.3:heads",
  });
  link(kx + measure(every) + KEY_GAP, ky, kx + measure(every) + KEY_GAP + KEY_RUN, ky, {
    alpha: a * named(t, heads[1]),
    draw: { t, at: heads[1] + 0.05 },
  });
  nameText(one, kx + keyWidth - measure(one), ky, {
    align: "left",
    alpha: a * named(t, heads[1]),
    set: "07.3:heads",
  });
  // The obligation the same for every repository, owned by ETHOS, on one line. English names the second duty as a
  // noun, the repository's own checks.
  const d1 = nameText(word("the-same-for-every-repository"), C1, DUTY, {
    width: 400,
    alpha: a * listIn(t, duties, 0),
    set: "07.3:duties",
  });
  link(C1, d1.bottom + LINK_GAP, C1, OWN - KERNEL - LINK_GAP, {
    alpha: e,
    draw: { t, at: ethosAt + 0.05 },
    flow,
  });
  kernelIcon(C1, OWN, KERNEL, { alpha: e, color: P.ink });
  nameText("ETHOS", C1, ownerTop, {
    valign: "top",
    alpha: a * listIn(t, owners, 0),
    set: "07.3:owners",
  });
  // Each repository's own checks, owned by the repositories.
  const d2 = nameText(word("its-own-checks"), C2, DUTY, {
    width: 330,
    alpha: a * listIn(t, duties, 1),
    set: "07.3:duties",
  });
  link(C2, d2.bottom + LINK_GAP, C2, OWN - REPO[1] / 2 - LINK_GAP, {
    alpha: o,
    draw: { t, at: ownAt + 0.05 },
    flow: flowClock(t, 0.5) - yielded,
  });
  repoGroup(G, OWN, REPO[0], REPO[1], { alpha: r, checks: o });
  nameText(word("each-repository"), C2, ownerTop, {
    valign: "top",
    alpha: a * listIn(t, owners, 1),
    set: "07.3:owners",
  });
}
/* ETHOS's own repository, ticked by the obligations it ships. */
function ownRepo(x, y, alpha, ticked) {
  repoIcon(x, y, OWN_REPO[0], OWN_REPO[1], { alpha });
  check(x + 30, y + 10, 40, { alpha: alpha * ticked, width: 4 });
}
/* 07.4, first: ETHOS, as its kernel, judges its own repository on its words; the same obligations it ships stand
 * between on theirs, linked on to every other repository, and each repository is ticked by them. The two branches,
 * its own repository above and every other one below, stand on one axis, and the picture is centred on the frame. The
 * obligations' name stands on one line, since broken by measure the English would leave "obligations" alone on its
 * last line, and the branches turn 25 px clear of its end. */
export function ownRepository(s, t, a) {
  if (a <= 0) return;
  const [ethosAt, ownAt, allAt, sameAt] = cues(s, [
    ["ETHOS 判断", "ETHOS judges"],
    ["自己的仓库", "its own repository"],
    ["交给所有仓库", "every other one"],
    ["同一套义务", "the same obligations"],
  ]);
  // The kernel's hexagon reaches 52 px either side of its centre; the group of repositories ends at its last outline.
  const DX = FRAME_AXIS - (KERNEL_X - KERNEL_REACH + REPO_GROUP.at(-1) + GROUP_W / 2) / 2,
    KX = KERNEL_X + DX,
    LX = FRAME_AXIS + DX,
    MID = LINK_TURN_X + DX,
    G = REPO_GROUP.map((x) => x + DX),
    OWNX = G[1],
    flow = flowClock(t),
    o = a * named(t, ownAt),
    g = a * named(t, allAt),
    l = a * named(t, sameAt),
    // The kernel's name and the obligations' share one baseline under the taller of their marks.
    top = rowNameTop([CONTENT_CY + KERNEL_R, CONTENT_CY + OWN_LEDGER[1] / 2]);
  kernelIcon(KX, CONTENT_CY, KERNEL_R, { alpha: a, color: P.ink });
  nameText("ETHOS", KX, top, { valign: "top", alpha: a * named(t, ethosAt) });
  link(KX + KERNEL_LINK_OUT, CONTENT_CY, OWNX - OWN_REPO[0] / 2 - LINK_GAP, OWN_Y, {
    route: "hvh",
    mid: MID,
    alpha: o,
    draw: { t, at: ownAt + 0.05 },
    flow,
  });
  link(LX + OWN_LEDGER[0] / 2, CONTENT_CY, G[0] - GROUP_W / 2 - LINK_GAP, GROUP_Y, {
    route: "hvh",
    mid: MID,
    alpha: l,
    draw: { t, at: sameAt + 0.05 },
    flow: flowClock(t, 0.5),
  });
  // The repository stands with the kernel from the cut, so the kernel never stands alone at the left; its name and
  // the link that judges it come on their words.
  ownRepo(OWNX, OWN_Y, a, named(t, sameAt + 0.4));
  nameText(word("its-own-repository"), OWNX, OWN_Y + OWN_REPO[1] / 2 + NAME_GAP, {
    valign: "top",
    alpha: o,
  });
  repoGroup(G, GROUP_Y, GROUP_W, GROUP_H, { alpha: g, checks: named(t, sameAt + 0.4) });
  nameText(word("every-other-repository"), G[1], GROUP_Y + GROUP_H / 2 + NAME_GAP, {
    valign: "top",
    alpha: g,
  });
  ledger(LX, CONTENT_CY, OWN_LEDGER[0], OWN_LEDGER[1], { alpha: l });
  nameText(word("the-same-obligations"), LX, top, {
    valign: "top",
    width: 300,
    alpha: l,
  });
}
/* 07.4, second: a replacement may never be weaker, said in the example's terms: the declared check, which replaced the
 * script, must catch every duplicate the script caught. The replacement, the example's declared check, stands large on
 * the frame's axis from the cut, the rule over it as its name, its term from the cut and never weaker under it on its
 * words: the stage cuts in on the words that open the rule, which are its term in English, and 换上的 before the term
 * 新做法 in Chinese, so there the term stands within its clause about a third of a second before its word, and the
 * check never waits for its name. The check's own name joins under it on its words. It is the stage's largest mark, a
 * repository with its check written in it as code and the tick it passes, so it alone covers the picture while only
 * the rule is said: English names the example's parts after the rule, two seconds and more into the stage. The script
 * and the duplicates it caught stand in a row below, the script left of the axis and the duplicates as far right of
 * it, each named on its words: what the script caught runs from it to the duplicates, and the duplicates run straight
 * up into the declared check, which must catch every one. Each mark stands in its place from its first frame, and the
 * picture stays centred across the frame while it builds: the check and its rule on the axis, then the row, whose two
 * ends are said within a second of each other. */
/* The check is 460 px wide, so with the rule over it the first state covers a tenth of the band, as it must for the
 * two seconds and more that Chinese says the rule before the script joins it. */
const DUPLICATES = [200, 104],
  ROW_GAP = 18,
  CHECK = [460, 240];
/* The line the row's names end on at the lowest: the caption's ink begins at about y 956, and with the scene's camera
 * the names then end about 85 px above it. They ended 54 px above it, 32 px further from their own figure than now, so
 * the caption read as the figure's third row (zh-R19-05). */
const ROW_NAMES_BOTTOM = 864;
/* The replacement: the declared check (example.js) drawn large, its check as four lines of code under the repository's
 * branch and its tick right of them, at the declared check's place for its tick. */
function replacementCheck(x, y, alpha) {
  if (alpha < 0.01) return;
  const [w, h] = CHECK,
    x0 = x - w / 2 + 34;
  repoIcon(x, y, w, h, { alpha });
  stroke(
    () =>
      [0.42, 0.3, 0.38, 0.24].forEach((k, i) => {
        ctx.moveTo(x0, y - 28 + 32 * i);
        ctx.lineTo(x0 + w * k, y - 28 + 32 * i);
      }),
    { color: P.muted, alpha: alpha * 0.8, width: 2.5 },
  );
  check(x + w * 0.2, y + 8, h * 0.38, { alpha, width: 4 });
}
export function replacement(s, t, a) {
  if (a <= 0) return;
  const [cutAt, weakAt, scriptAt, dupAt, checkAt, catchAt] = cues(s, [
    ["换上的新做法", "A replacement"],
    ["不能比旧的弱", "may never be weaker"],
    ["脚本查出的重复", "the script caught"],
    ["查出的重复", "every duplicate"],
    ["声明的检查都要查出来", "the declared check"],
    ["都要查出来", "must catch every duplicate"],
  ]);
  const term = [word("a-replacement")],
    qual = [word("may-never-be-weaker")],
    em = labelSize(LABEL),
    ruleHeight = termRowLayout(term, qual, Infinity, false).height,
    // The figure stands still from the cut, so its first lasting state, the rule over the check, and its last, which
    // reaches from the rule's top to the row's names, stand with their centres 136 px apart. Centred whole on the
    // content's centre line, the first stood 178 px above the frame's centre for 1.7 s in English (EN-R17-04). The
    // figure is seated so that the two states stand about the frame's centre line, midway between their centres, and no
    // lower than keeps the row's names clear of the caption (ROW_NAMES_BOTTOM): about 80 px above the centre and
    // 40 px below it.
    first = ruleHeight + NAME_GAP + CHECK[1],
    height = first + NAME_GAP + em + ROW_GAP + SCRIPT[1] + NAME_GAP + em,
    top = Math.min(FRAME_CY - (first + height) / 4, ROW_NAMES_BOTTOM - height),
    CY = top + ruleHeight + NAME_GAP + CHECK[1] / 2,
    RY = CY + CHECK[1] / 2 + NAME_GAP + em + ROW_GAP + SCRIPT[1] / 2,
    SX = FRAME_AXIS - ROW_HALF,
    DX = FRAME_AXIS + ROW_HALF,
    rowTop = rowNameTop([RY + SCRIPT[1] / 2, RY + DUPLICATES[1] / 2]),
    n = a * named(t, cutAt),
    sIn = a * named(t, scriptAt),
    dIn = a * named(t, dupAt);
  termRow(t, term, [cutAt], qual, [weakAt], FRAME_AXIS, top, { alpha: a, align: "center" });
  replacementCheck(FRAME_AXIS, CY, n);
  nameText(word("the-declared-check"), FRAME_AXIS, CY + CHECK[1] / 2 + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, checkAt),
  });
  terminalIcon(SX - SCRIPT[0] / 2, RY - SCRIPT[1] / 2, SCRIPT[0], SCRIPT[1], { alpha: sIn });
  nameText(word("the-script-2"), SX, rowTop, { valign: "top", alpha: sIn });
  // The duplicates: a card of two records that are one and the same, as 04.5's exact repeat.
  const [w, h] = DUPLICATES;
  card(DX - w / 2, RY - h / 2, w, h, { alpha: dIn });
  recordRows(DX - w / 2 + DUP_INSET, RY - DUP_ROW_UP, w - 2 * DUP_INSET, [0, 1], { alpha: dIn });
  nameText(word("every-duplicate"), DX, rowTop, { valign: "top", alpha: dIn });
  // What the script caught runs from it to the duplicates, on the later of their words; the duplicates run straight up
  // into the declared check, 30 px inside its right edge, on the words that say it must catch them, once they stand.
  link(SX + SCRIPT[0] / 2 + MARK_GAP, RY, DX - w / 2 - MARK_GAP, RY, {
    alpha: Math.min(sIn, dIn),
    draw: { t, at: Math.max(scriptAt, dupAt) + 0.05 },
    flow: flowClock(t),
  });
  const UP = FRAME_AXIS + CHECK[0] / 2 - UP_INSET;
  link(UP, RY - h / 2 - MARK_GAP, UP, CY + CHECK[1] / 2 + MARK_GAP, {
    alpha: Math.min(n, dIn),
    draw: { t, at: Math.max(catchAt, dupAt) + 0.1 },
    flow: flowClock(t, 0.5),
  });
}
/* 07.4, third: an official Change closes on what it delivered: its delivered rows are ticked and bracketed under their name,
 * its unfinished rows go on record in a ledger beside it, and passing them for done is refused. The Change and the
 * record hang their names from one baseline. The Change stands from its words where it and its delivered rows,
 * arriving a moment later, stand balanced on the frame (English, whose delivered rows come more than a second later,
 * stands the Change alone centred until 'what it delivered' and glides there with its rows); on the words
 * that bring the record
 * the picture glides, as one unit, to where the whole is centred by its outer edges, the Change on the left and the
 * record on the right. The record's ledger stands a fixed run right of the Change, or further where the delivered
 * rows' name would come within two gaps of its edge, so that name, one gap from its own bracket, reads with the
 * bracket alone. The Change is the stage's largest mark: with the short names of its parts it alone keeps the picture
 * from thinning out before the record arrives, and it stands wide, its list 400 px across with its rows reaching
 * further, so with its name it covers a tenth of the band while it stands alone, where the thought's late instant
 * falls in both editions. */
export function closing(s, t, a) {
  if (a <= 0) return;
  const [changeAt, deliveredAt, recordAt, passAt] = cues(s, [
    ["一项正式变更", "An official Change"],
    ["交付了什么", "what it delivered"],
    ["没做完的留下记录", "unfinished work stays on the record"],
    ["冒充做完了", "passing for done"],
  ]);
  // The delivered rows and the record are named by what they hold, not by the sentence that states the rule.
  const DELIVERED = word("what-it-delivered"),
    RECORD = word("unfinished-work"),
    DY = 440,
    W = 400,
    H = 340,
    // The list's four rows, spread to fill a list this large, the bracket round the first two, their name at its
    // middle, and the unfinished rows' link between the last two.
    ROWS = { first: 0.24, span: 0.62, reach: 0.4 },
    rowsY = listRows(DY, H, 4, ROWS.first, ROWS.span),
    BX = W / 2 + BRACKET_INSET,
    left = Math.min(CHANGE_X - W / 2, CHANGE_X - nameWidth(word("an-official-change")) / 2),
    DELIVERED_WIDTH = L(330, 300),
    delivered =
      CHANGE_X + BX + BRACKET_W + BRACKET_GAP + NAME_GAP + nameWidth(DELIVERED, DELIVERED_WIDTH),
    // The record's ledger, 110 px wide, stands RECORD_DX right of the Change: 540 px, or as far as keeps two gaps of
    // ground between the delivered rows' name and the ledger's edge.
    RECORD_DX = Math.max(
      RECORD_MIN_DX,
      delivered - CHANGE_X + 2 * NAME_GAP + CLOSING_LEDGER[0] / 2,
    ),
    right = Math.max(
      CHANGE_X + RECORD_DX + CLOSING_LEDGER[0] / 2,
      CHANGE_X + RECORD_DX + nameWidth(RECORD, 300) / 2,
      delivered,
    ),
    // Where the Change stands from its words: where it and its delivered rows, arriving a moment later, are centred.
    centred = FRAME_AXIS - (left + delivered) / 2,
    // English: the Change alone, centred by its list and its name, until its delivered rows' words.
    alone = FRAME_AXIS - (left + Math.max(CHANGE_X + W / 2, CHANGE_X + (CHANGE_X - left))) / 2,
    first = mix(
      L(centred, alone),
      centred,
      glideShare(t, deliveredAt + 0.05, L(0, centred - alone), 0.7),
    ),
    // The picture's offset: that place, then, on the record's words, where the whole is centred.
    whole = FRAME_AXIS - (left + right) / 2,
    S = mix(first, whole, glideShare(t, recordAt + 0.05, whole - centred, 0.9)),
    LX = CHANGE_X + S,
    RX = CHANGE_X + RECORD_DX + S,
    RY = (rowsY[2] + rowsY[3]) / 2,
    top = rowNameTop([DY + H / 2, RY + CLOSING_LEDGER[1] / 2]);
  const c = a * named(t, changeAt),
    d = a * named(t, deliveredAt),
    r = a * named(t, recordAt),
    p = a * named(t, passAt);
  taskList(LX, DY, W, H, { alpha: c, done: 2, tick: d, ...ROWS });
  nameText(word("an-official-change"), LX, top, {
    valign: "top",
    alpha: c,
  });
  // The bracket of the delivered rows, and their name beside it.
  stroke(
    () => {
      ctx.moveTo(LX + BX, rowsY[0] - BRACKET_H);
      ctx.lineTo(LX + BX + BRACKET_W, rowsY[0] - BRACKET_H);
      ctx.lineTo(LX + BX + BRACKET_W, rowsY[1] + BRACKET_H);
      ctx.lineTo(LX + BX, rowsY[1] + BRACKET_H);
    },
    { color: P.ink, alpha: d, width: 2.5 },
  );
  nameText(DELIVERED, LX + BX + BRACKET_W + BRACKET_GAP + NAME_GAP, (rowsY[0] + rowsY[1]) / 2, {
    align: "left",
    width: DELIVERED_WIDTH,
    alpha: d,
  });
  // The unfinished rows go on record.
  link(LX + BX + LINK_INSET, RY, RX - CLOSING_LEDGER[0] / 2 - LEDGER_GAP, RY, {
    alpha: r,
    draw: { t, at: recordAt + 0.05 },
    flow: flowClock(t),
  });
  ledger(RX, RY, CLOSING_LEDGER[0], CLOSING_LEDGER[1], { alpha: r });
  nameText(RECORD, RX, top, {
    valign: "top",
    width: 300,
    alpha: r,
  });
  rejectedName(word("passing-for-done"), FRAME_AXIS, top + REFUSAL_DROP, {
    alpha: p,
    mark: ramp(t, passAt + 0.3, 0.4),
  });
}
