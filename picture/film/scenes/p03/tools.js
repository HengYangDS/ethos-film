/* 03.6-03.7 ETHOS keeps its own code to the kernel, turns to mature tools for the rest where they are shown to reduce
 * maintenance, risk and the burden on adopters, and writes its own only for a demonstrated gap and a net benefit; it
 * leaves the systems already in use as they are, works on the user's own machine and owns in one place what every
 * repository shares. */

import { ctx } from "filmkit/canvas.js";
import { FLOW_EVERY, flowAlong, flowClock, link } from "../../drawing/links.js";
import { box, labelSize, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { kernelIcon, terminalIcon } from "../../drawing/workspace.js";
import { en, L } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { NAME_GAP, NOTE, TERM_STACK } from "filmkit/naming/names.js";
import {
  LEADING,
  growName,
  nameText,
  rejectedName,
  termRow,
  termRowLayout,
} from "../../naming/names.js";
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { drawShare, drawStart, glideShare } from "../../timing/pauses.js";
/* 03.6 ETHOS's own code does the kernel's one job: from the cut its code is a panel of lines round the kernel, named as
 * ETHOS's code; on the words that give the kernel its one job the panel draws in to the kernel and its lines go, so
 * the kernel alone is what ETHOS's code does, named under it. For everything else it turns to tools: on those words in
 * Chinese, and on the word "tools" in English, two tools, larger outlines of one size below the kernel, mirrored about
 * its axis, each holding its content (Git's branch in one, a tool's features in the other), are linked from the kernel
 * and named as everything else between them; Git is named on its word and the pair as mature tools under them, and
 * what they are shown to reduce, in the voice's words, joins under that name on its words. Then the conditions for
 * ETHOS's own tools (gapTool). The panel's names ride its top and bottom edges as it draws in, so each stays one gap
 * from what it names. */
/* 03.6 The kernel at KY with the code panel (PANEL_W by PANEL_H) round it, its code lines CODE_GAP clear of the kernel
 * and CODE_MARGIN inside the panel's edge; the two tools of one size at FRAME_AXIS ± TOOL_DX about TOOL_Y, the gap's
 * tool GAP_W by GAP_H at GAP_Y. */
const TOOLS = {
    KY: 420,
    KR: 36,
    PANEL_W: 560,
    PANEL_H: 240,
    CODE_GAP: 20,
    CODE_MARGIN: 26,
    TOOL_DX: 340,
    TOOL_Y: 610,
    TOOL_W: 280,
    TOOL_H: 160,
    TOOL_LABEL_DY: 46,
    GIT_DX: 20,
    NAME_DY: 31,
  },
  TOOL_XS = [FRAME_AXIS - TOOLS.TOOL_DX, FRAME_AXIS + TOOLS.TOOL_DX];
export function stageTools(t, a, c) {
  if (a <= 0) return;
  const { KY, KR, PANEL_W, PANEL_H, CODE_GAP, CODE_MARGIN, TOOL_Y, TOOL_W, TOOL_H } = TOOLS,
    KX = FRAME_AXIS,
    // The panel draws in over the time until the tools are said, so the kernel stands alone only a moment.
    gather = glideShare(
      t,
      c.oneJob + 0.05,
      (PANEL_W - 2 * KR) / 2,
      Math.max(0.9, c.elseAt - c.oneJob - 0.2),
    ),
    PW = mix(PANEL_W, 2 * KR, gather),
    PH = mix(PANEL_H, 2 * KR, gather),
    code = a * (1 - gather),
    turnTo = a * ramp(t, c.elseAt - 0.15, 0.4),
    tooled = a * ramp(t, c.toolsAt - 0.15, 0.4),
    // The tools stand 160 px tall about y 610, so the four lines of names and reductions under them end at y 850:
    // while they stand without the gap's tool over the kernel, the English picture stands 80 px under the content's
    // centre, inside the 8% the balance check allows 70% through a thought, where under 178 px tools about y 640 it
    // stood 101 px under it. The links from the kernel end on the tools' tops, 65 px above the name between them, so
    // that name stays out of the links' reach and names the tool Git does not.
    tools = TOOL_XS.map((x) => [x, TOOL_Y, TOOL_W, TOOL_H]);
  // ETHOS's own code: a panel whose rows of code stand either side of the kernel, drawing in with the panel.
  box(KX - PW / 2, KY - PH / 2, PW, PH, { stroke: P.ink, alpha: code, radius: 16, width: 2.5 });
  stroke(
    () =>
      [-0.34, -0.17, 0, 0.17, 0.34].forEach((k, i) => {
        const y = KY + k * PH,
          inner = KR + CODE_GAP,
          outer = PW / 2 - CODE_MARGIN;
        if (outer <= inner) return;
        ctx.moveTo(KX - outer, y);
        ctx.lineTo(KX - inner - (outer - inner) * [0, 0.3, 0.5, 0.15, 0.4][i], y);
        ctx.moveTo(KX + inner, y);
        ctx.lineTo(KX + outer - (outer - inner) * [0.35, 0, 0.2, 0.45, 0.1][i], y);
      }),
    { color: P.muted, alpha: code * 0.8, width: 2.5 },
  );
  kernelIcon(KX, KY, KR, { alpha: a, color: P.ink, turn: 0.1 * voiceTime(t) });
  nameText(word("its-own-code"), KX, KY - Math.max(PH / 2, KR) - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.tCut + 0.15),
  });
  const under = KY + Math.max(PH / 2, KR) + NAME_GAP;
  nameText(word("the-kernel-s-one-job"), KX, under, {
    valign: "top",
    alpha: a * named(t, c.oneJob),
  });
  // Everything else: the kernel's links reach out on the words that turn to it, and the tools arrive together at their
  // ends, on those words in Chinese and on "tools" in English.
  tools.forEach(([x, y, w, h], i) => {
    box(x - w / 2, y - h / 2, w, h, { stroke: P.ink, alpha: tooled, radius: 18, width: 2.5 });
    link(KX + (i ? 1 : -1) * KR * 0.87, KY, x, y - h / 2, {
      route: "hv",
      alpha: turnTo,
      draw: { t, at: c.elseAt + 0.05 },
      flow: flowClock(t, 0.5 * i),
      flowEvery: FLOW_EVERY,
    });
  });
  nameText(word("everything-else"), KX, tools[0][1], { alpha: turnTo });
  // Git's branch in the first tool, a tool's features in the second.
  const [gx, gy] = tools[0];
  stroke(
    () => {
      ctx.moveTo(gx - 70, gy - 30);
      ctx.lineTo(gx - 70, gy + 30);
      ctx.moveTo(gx - 70, gy + 8);
      ctx.quadraticCurveTo(gx - 70, gy - 16, gx - 40, gy - 20);
    },
    { color: P.ink, alpha: tooled, width: 3 },
  );
  // The second tool's features stand in its upper part, over the room for their name: on the words that say no
  // required behavior is lost, they are named under them, inside the tool, in the voice's words (zh-R19-01,
  // EN-R19-04). The name stands inside the outline, so the pair's extent and the names under it stay as they were.
  const [fx, fy] = tools[1];
  stroke(
    () =>
      [-46, -18, 10].forEach((dy, k) => {
        ctx.moveTo(fx - 80, fy + dy);
        ctx.lineTo(fx - 80 + [160, 110, 140][k], fy + dy);
      }),
    { color: P.muted, alpha: tooled * 0.8, width: 2.5 },
  );
  nameText(word("required-behavior"), fx, fy + TOOLS.TOOL_LABEL_DY, {
    size: NOTE,
    alpha: a * named(t, c.kept),
  });
  // Two tools of one size each need a name of their own: the name between them names one, and Git names the other.
  // English says Git late in its clause, so its name leads its word by a second and a half less a frame, within its
  // clause, and stands a fifth of a second after the tools arrive on "tools".
  nameText("Git", gx + TOOLS.GIT_DX, gy, { alpha: a * named(t, L(c.git, c.git - 1.45)) });
  // The tools' name hangs one gap under the pair, centred between them and clear of both corners: in English its
  // relative clause, which on one line would run under Git's corner, joins under it as its smaller gloss on its words.
  const toolsName = termRow(
    t,
    [word("mature-tools")],
    [c.mature],
    en ? [word("that-already-exist")] : [],
    [c.exist],
    KX,
    tools[0][1] + tools[0][3] / 2 + TOOLS.NAME_DY,
    { alpha: a, align: "center" },
  );
  // What the tools are shown to reduce qualifies them too, under their name: one NAME_GAP in English, where the
  // frame audit's stack floor reads the gloss and the name; TERM_STACK in Chinese, whose gloss stands centred on the
  // name as a qualifier under its term (the audit's column reads only a wrapped label). Chinese says the
  // three reductions in one phrase, set on one line as a qualifier stands under its term. English says the words that
  // make them a condition, set as one more line, then names each reduction: as one gloss they ran 4.4 times as wide as
  // the name over them (EN-R17-08), so they stand as a list of three on one line under it, each on its own words, the
  // middle one on the axis under the lines above and the others 48 px clear of it either side, at even gaps.
  // As four names they stood where Chinese holds one, so with the four that name ETHOS's own tool the stage showed
  // fourteen names at once, two over the twelve a viewer reads (the engine's name load), and the list left whole when
  // the voice turned to ETHOS's own tools, before its stage did (EN-R20-04). They are one qualifier of the mature
  // tools, so they are one name: the words that lead them and the three reductions, each joining in its place on its
  // own words, on two lines that break after the first reduction. The stage then holds eleven names, and the
  // reductions stay with their tools until the stage leaves.
  if (!en)
    nameText("减少总体的维护量、运行风险和使用方的负担", KX, toolsName.bottom + TERM_STACK, {
      valign: "top",
      size: NOTE,
      color: P.muted,
      alpha: a * named(t, c.reduce),
    });
  else {
    const parts = [
      "shown to reduce",
      " total maintenance",
      ", operational risk",
      ", burden on adopters",
    ];
    growName(t, parts, [c.reduce, c.upkeep, c.risk, c.burden], KX, toolsName.bottom + NAME_GAP, {
      valign: "top",
      align: "center",
      size: NOTE,
      color: P.muted,
      width: measure(parts.slice(0, 3).join(""), NOTE) - 1,
      alpha: a,
      build: true,
    });
  }
  gapTool(t, a, c);
}
/* 03.6, last: ETHOS writes tools of its own only for a demonstrated gap, and only for a net benefit. Over the kernel
 * and the name of its code, in the band the panel's name left, the dashed outline of a tool, since the film keeps
 * dashes for what is missing, and three lines of ETHOS's own code, drawn as the panel's were, written into it one after
 * another on the words that say it writes its own. The outline arrives with its name, so the lines are always written
 * into it: Chinese names the gap first and the outline arrives on those words; English names its own tools first and
 * the outline arrives with them. The conditions join under that name as its qualifiers, each on its own words: the net
 * benefit under the gap in Chinese, the gap and then the net benefit under the tools in English. Each stands as a name
 * of its own, so each is judged by its own words and no caption cue is mostly repeated: as one name, "Its own tools
 * only to fill a demonstrated gap" repeated 82% of its cue. The outline and its names stand one gap apart, centred
 * together. The bounded responsibility the contract asks of such a tool is said between the gap and the net benefit and
 * stands between them, on its own words. Chinese names no tool before its conditions and says the three with equal
 * weight, so they stand as one list in one size and ink (zh-R20-03); English names the tool, and its three conditions
 * stand under that name as its qualifiers. */
/* The gap's tool: its outline GAP_W by GAP_H at GAP_Y, the code lines GAP_LINE_X in from its left edge, the first
 * GAP_LINE_Y above its centre at GAP_LINE_PITCH, and the conditions one NAME_GAP right of its edge. */
const GAP_W = 150,
  GAP_H = 84,
  GAP_Y = 215,
  GAP_LINE_X = 26,
  GAP_LINE_Y = 18,
  GAP_LINE_PITCH = 18,
  GAP_LINE_WIDTHS = [92, 60, 78];
function gapTool(t, a, c) {
  const [[term, termAt], ...quals] = en
      ? [
          [word("it-writes-its-own-tools"), c.ownTools],
          [word("only-to-fill-a-demonstrated-gap"), c.gap],
          [word("within-a-bounded-responsibility"), c.bounded],
          [word("only-when-that-brings-a-net-benefit"), c.benefit],
        ]
      : [
          [word("prove-a-gap"), c.gap],
          [word("bounded-responsibility"), c.bounded],
          [word("worthwhile"), c.benefit],
        ],
    size = en ? NOTE : LABEL,
    wide = Math.max(measure(term), ...quals.map(([v]) => measure(v, size))),
    left = FRAME_AXIS - (GAP_W + NAME_GAP + wide) / 2,
    step = labelSize(size) * LEADING,
    height = en
      ? labelSize(LABEL) + TERM_STACK + labelSize(NOTE) + step * (quals.length - 1)
      : labelSize(LABEL) + step * quals.length;
  box(left, GAP_Y - GAP_H / 2, GAP_W, GAP_H, {
    stroke: P.muted,
    alpha: a * named(t, termAt),
    radius: 14,
    width: 2.5,
    dash: [10, 8],
  });
  // Each line is its own stroke, drawn on at the tip pace from its own start, one after another. A line whose words end
  // their thought sets off as much sooner as it needs to be whole by the quiet (drawStart), as the Chinese lines do on
  // 才自己写, and the lines before it keep at least 0.05 s ahead of it, so they are still written in order. A line's
  // ink rises as it sets off: keyed to its words instead, the third Chinese line had drawn 33 px on when its ink rose
  // from under 25 levels to 60 within one frame, a pop (filmkit 0.22).
  const widths = GAP_LINE_WIDTHS,
    starts = widths.map((w, i) => drawStart(c.ownTools + 0.05 + 0.12 * i, w));
  for (let i = starts.length - 2; i >= 0; i--)
    starts[i] = Math.min(starts[i], starts[i + 1] - 0.05);
  widths.forEach((w, i) => {
    const x = left + GAP_LINE_X,
      y = GAP_Y - GAP_LINE_Y + GAP_LINE_PITCH * i;
    line(x, y, x + w * drawShare(t, starts[i], w), y, {
      color: P.muted,
      alpha: a * 0.8 * ramp(t, starts[i] - 0.05, 0.2),
      width: 2.5,
    });
  });
  const x = left + GAP_W + NAME_GAP,
    head = nameText(term, x, GAP_Y - height / 2, {
      align: "left",
      valign: "top",
      alpha: a * named(t, termAt),
    });
  quals.forEach(([v, at], i) =>
    nameText(v, x, en ? head.bottom + TERM_STACK + i * step : GAP_Y - height / 2 + (i + 1) * step, {
      align: "left",
      valign: "top",
      ...(en ? { size: NOTE, color: P.muted } : {}),
      alpha: a * named(t, at),
    }),
  );
  // Chinese says what it does under those conditions last, 才自己写: it names the tool being written, under its outline
  // and apart from the conditions' column, so it does not read as a fourth condition.
  if (!en)
    nameText("才自己写", left + GAP_W / 2, GAP_Y + GAP_H / 2 + NAME_GAP, {
      valign: "top",
      alpha: a * named(t, c.ownTools),
    });
}
/* 03.7 ETHOS does not take over the systems already in use: ETHOS at the centre with its name from the cut, and the
 * systems' four places around it, one mark drawn with the heading that names them on its words; each system is named in
 * its place as it is said, and left as it is. ETHOS stands on the user's own machine, depending on no vendor; on the words that connect
 * them the systems are linked to ETHOS's sides, and becoming part of ETHOS's own record is refused. */
/* 03.7 The systems' places: two columns at FRAME_AXIS ± SYSTEMS.DX and two rows at SYSTEMS.YS, each a box SYSTEMS.W by
 * SYSTEMS.H, the heading at SYSTEMS.HEAD_Y, the machine icon MACHINE_W by MACHINE_H at MACHINE_Y with its name
 * MACHINE_RISE above the icon's foot, and the refused record at REJECT_Y. */
const SYSTEMS = {
  KY: 480,
  KR: 40,
  // Each place holds its longest name with room to spare: the Chinese 运行那些 Agent 的应用 and the English "Apps their
  // Agents run in".
  W: L(370, 400),
  H: 84,
  DX: L(440, 490),
  YS: [380, 600],
  HEAD_Y: 290,
  MACHINE_W: 180,
  MACHINE_H: 76,
  MACHINE_Y: 560,
  MACHINE_RISE: 6,
  REJECT_Y: 800,
  LINK_MID: 100,
  LINK_DY: 12,
  NAME_W: 560,
};
export function stageSystems(t, a, c) {
  if (a <= 0) return;
  const { KY, KR, W, H, DX, YS, HEAD_Y, MACHINE_W, MACHINE_H, MACHINE_Y, MACHINE_RISE, REJECT_Y } =
      SYSTEMS,
    KX = FRAME_AXIS,
    spots = YS.flatMap((y) => [FRAME_AXIS - DX, FRAME_AXIS + DX].map((x) => [x, y])),
    ats = [c.sys1, c.sys2, c.sys3, c.sys4],
    q = flowClock(t),
    joined = a * ramp(t, c.connect - 0.15, 0.4);
  // The places and their heading arrive a third of a second ahead of the heading's words, within its clause.
  const places = a * ramp(t, c.systems - 0.45, 0.4);
  nameText(word("the-systems-adopters-already-have"), KX, HEAD_Y, { alpha: places });
  kernelIcon(KX, KY, KR, { alpha: a, color: P.ink, turn: 0.1 * voiceTime(t) });
  nameText("ETHOS", KX, KY - KR - NAME_GAP, { valign: "bottom", alpha: a * named(t, c.sCut) });
  stroke(() => spots.forEach(([x, y]) => ctx.roundRect(x - W / 2, y - H / 2, W, H, 14)), {
    color: P.ink,
    alpha: places,
    width: 2.5,
  });
  spots.forEach(([x, y], i) => {
    nameText(
      [
        word("model-of-their-business"),
        word("automated-checks"),
        word("apps-their-agents-run-in"),
        word("issue-tracker"),
      ][i],
      x,
      y,
      { alpha: a * named(t, ats[i]), set: "systems" },
    );
    // Connected, each system is linked to a side of ETHOS, round its name; it stays what it is.
    const right = x > KX,
      side = right ? 1 : -1;
    link(
      x - side * (W / 2),
      y,
      KX + side * KR * 0.87,
      KY + (y < KY ? -SYSTEMS.LINK_DY : SYSTEMS.LINK_DY),
      {
        route: "hvh",
        mid: KX + side * SYSTEMS.LINK_MID,
        alpha: joined,
        draw: { t, at: c.connect + 0.05 + 0.15 * i },
        flow: q,
      },
    );
  });
  // The user's own machine, under ETHOS, depending on no vendor: its name centred under it from its first word, the
  // qualifier joining under the name, each line on the machine's axis.
  const machine = a * ramp(t, c.machine - 0.15, 0.4);
  terminalIcon(KX - MACHINE_W / 2, MACHINE_Y, MACHINE_W, MACHINE_H, { alpha: machine });
  termRow(
    t,
    [word("adopters-own-machines")],
    [c.machine],
    [word("without-depending-on-any-one-vendor")],
    [c.vendor],
    KX,
    MACHINE_Y + MACHINE_H + NAME_GAP - MACHINE_RISE,
    { width: SYSTEMS.NAME_W, alpha: a, align: "center" },
  );
  // The negation comes before the words it refuses in both editions ("不会因此纳入" / "does not make"), so the
  // cross arrives with the name: in Chinese the stage cuts soon after the words, too soon for a cross that followed them.
  rejectedName(word("part-of-ethos-s-own-record"), KX, REJECT_Y, {
    alpha: a * named(t, c.truth),
    mark: ramp(t, c.truth - 0.05, 0.35),
  });
}
/* 03.7 What every repository shares, ETHOS owns in one place: three repositories, cards of one size, standing on one
 * shared layer from the cut, a point running along it, the layer named within the clause that gives it to ETHOS; what
 * is each repository's own arrives inside it as a shape of its own, each at the same place in its card. The repositories
 * stand at equal gaps, the row and the layer under it centred on the frame, so the middle card stands on the axis of
 * the layer's name and of the heading over the row, which centres on it from its first word, its qualifier joining
 * under it. */
/* The layer's row: three cards REPO_W wide at REPO_GAP, RH tall about RY, over the layer band LAYER_H tall LAYER_GAP
 * under them; the branch glyph sits BRANCH_INSET in from its card's corner, each own mark OWN_DX right of its card's
 * centre at OWN_DY below it, and the names wrap at NAME_W. */
const REPO_W = 260,
  REPO_GAP = 140,
  RH = 150,
  RY = 520,
  LAYER_H = 72,
  LAYER_GAP = 50,
  LAYER_FLOW_INSET = 30,
  LAYER_FLOW_DY = 22,
  LAYER_NAME_DY = 10,
  BRANCH_INSET = [34, 26],
  OWN_DX = 30,
  OWN_DY = 8,
  OWN_BOX = 48,
  NAME_W = 520;
export function stageLayer(t, a, c) {
  if (a <= 0) return;
  const total = 3 * REPO_W + 2 * REPO_GAP,
    x0 = FRAME_AXIS - total / 2,
    x1 = x0 + total,
    repos = [0, 1, 2].map((i) => [x0 + REPO_W / 2 + i * (REPO_W + REPO_GAP), REPO_W]),
    LY = RY + RH / 2 + LAYER_GAP;
  repos.forEach(([x, w]) =>
    box(x - w / 2, RY - RH / 2, w, RH, { stroke: P.ink, alpha: a, radius: 14, width: 2.5 }),
  );
  stroke(
    () =>
      repos.forEach(([x, w]) => {
        const gx = x - w / 2 + BRANCH_INSET[0],
          gy = RY - RH / 2 + BRANCH_INSET[1];
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + 30);
        ctx.moveTo(gx, gy + 20);
        ctx.quadraticCurveTo(gx, gy + 8, gx + 16, gy + 6);
      }),
    { color: P.ink, alpha: a, width: 2.5 },
  );
  box(x0, LY - LAYER_H / 2, x1 - x0, LAYER_H, { stroke: P.ink, alpha: a, radius: 16, width: 2.5 });
  stroke(
    () =>
      repos.forEach(([x]) => {
        ctx.moveTo(x, RY + RH / 2);
        ctx.lineTo(x, LY - LAYER_H / 2);
      }),
    { color: P.ink, alpha: a, width: 2.5 },
  );
  flowAlong(
    [
      [x0 + LAYER_FLOW_INSET, LY + LAYER_FLOW_DY],
      [x1 - LAYER_FLOW_INSET, LY + LAYER_FLOW_DY],
    ],
    flowClock(t),
    6,
    { single: true, color: P.ink, alpha: a },
  );
  // The layer is named on its own words: Chinese says them as the stage opens, and the English stage cuts in on them
  // (what.js), so the repositories never stand unnamed.
  nameText(word("ethos-owns-in-one-place"), (x0 + x1) / 2, LY - LAYER_NAME_DY, {
    alpha: a * named(t, c.owns),
  });
  // What is each repository's own: a shape of its own inside it, each centred on the same point of its card, right of
  // the card's centre and clear of its branch.
  const own = a * ramp(t, c.own - 0.15, 0.4),
    [ax, bx, cx] = repos.map(([x]) => x + OWN_DX),
    SY = RY + OWN_DY;
  ring(ax, SY, 26, { color: P.ink, alpha: own, width: 3 });
  stroke(
    () => {
      ctx.moveTo(bx, SY - 24);
      ctx.lineTo(bx + 28, SY + 24);
      ctx.lineTo(bx - 28, SY + 24);
      ctx.closePath();
    },
    { color: P.ink, alpha: own, width: 3 },
  );
  box(cx - OWN_BOX / 2, SY - OWN_BOX / 2, OWN_BOX, OWN_BOX, {
    stroke: P.ink,
    alpha: own,
    radius: 6,
    width: 3,
  });
  const term = [word("each-repository")],
    qual = [word("only-what-is-its-own")],
    { height } = termRowLayout(term, qual, NAME_W, false);
  termRow(t, term, [c.each], qual, [c.own], (x0 + x1) / 2, RY - RH / 2 - NAME_GAP - height, {
    width: NAME_W,
    alpha: a,
    align: "center",
  });
}
