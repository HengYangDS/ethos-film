import { ctx } from "filmkit/canvas.js";
import { FLOW_EVERY, flowAlong, flowClock, link } from "../../drawing/links.js";
import { box, labelSize, line, measure, stroke } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { kernelIcon, terminalIcon } from "../../drawing/workspace.js";
import { named } from "filmkit/naming/lists.js";
import { NAME_GAP, NOTE, TERM_STACK } from "filmkit/naming/names.js";
import { LEADING, growName, nameText, rejectedName, termRow, termRowLayout } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { drawShare, drawStart, glideShare } from "../../timing/pauses.js";
export function stageTools(t, a, c) {
  if (a <= 0) return;
  const KX = 960,
    KY = 420,
    KR = 36,
    // The panel draws in over the time until the tools are said, so the kernel stands alone only a moment.
    gather = glideShare(
      t,
      c.oneJob + 0.05,
      (560 - 2 * KR) / 2,
      Math.max(0.9, c.elseAt - c.oneJob - 0.2),
    ),
    PW = mix(560, 2 * KR, gather),
    PH = mix(240, 2 * KR, gather),
    code = a * (1 - gather),
    turnTo = a * ramp(t, c.elseAt - 0.15, 0.4),
    tooled = a * ramp(t, c.toolsAt - 0.15, 0.4),
    // The tools stand 160 px tall about y 610, so the four lines of names and reductions under them end at y 850:
    // while they stand without the gap's tool over the kernel, the English picture stands 80 px under the content's
    // centre, inside the 8% the balance check allows 70% through a thought, where under 178 px tools about y 640 it
    // stood 101 px under it. The links from the kernel end on the tools' tops, 65 px above the name between them, so
    // that name stays out of the links' reach and names the tool Git does not.
    tools = [
      [620, 610, 280, 160],
      [1300, 610, 280, 160],
    ];
  // ETHOS's own code: a panel whose rows of code stand either side of the kernel, drawing in with the panel.
  box(KX - PW / 2, KY - PH / 2, PW, PH, { stroke: P.ink, alpha: code, radius: 16, width: 2.5 });
  stroke(
    () =>
      [-0.34, -0.17, 0, 0.17, 0.34].forEach((k, i) => {
        const y = KY + k * PH,
          inner = KR + 20,
          outer = PW / 2 - 26;
        if (outer <= inner) return;
        ctx.moveTo(KX - outer, y);
        ctx.lineTo(KX - inner - (outer - inner) * [0, 0.3, 0.5, 0.15, 0.4][i], y);
        ctx.moveTo(KX + inner, y);
        ctx.lineTo(KX + outer - (outer - inner) * [0.35, 0, 0.2, 0.45, 0.1][i], y);
      }),
    { color: P.muted, alpha: code * 0.8, width: 2.5 },
  );
  kernelIcon(KX, KY, KR, { alpha: a, color: P.ink, turn: 0.1 * voiceTime(t) });
  nameText(L("ETHOS 自己的代码", "Its own code"), KX, KY - Math.max(PH / 2, KR) - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.tCut + 0.15),
  });
  const under = KY + Math.max(PH / 2, KR) + NAME_GAP;
  nameText(L("内核这一件事", "The kernel's one job"), KX, under, {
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
  nameText(L("别的功能", "Everything else"), KX, tools[0][1], { alpha: turnTo });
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
  nameText(L("不丢该有的功能", "required behavior"), fx, fy + 46, {
    size: NOTE,
    alpha: a * named(t, c.kept),
  });
  // Two tools of one size each need a name of their own: the name between them names one, and Git names the other.
  // English says Git late in its clause, so its name leads its word by a second and a half less a frame, within its
  // clause, and stands a fifth of a second after the tools arrive on "tools".
  nameText("Git", gx + 20, gy, { alpha: a * named(t, L(c.git, c.git - 1.45)) });
  // The tools' name hangs one gap under the pair, centred between them and clear of both corners: in English its
  // relative clause, which on one line would run under Git's corner, joins under it as its smaller gloss on its words.
  const toolsName = termRow(
    t,
    [L("现成、成熟的工具", "Mature tools")],
    [c.mature],
    L([], ["that already exist"]),
    [c.exist],
    KX,
    tools[0][1] + tools[0][3] / 2 + 31,
    { alpha: a, align: "center" },
  );
  // What the tools are shown to reduce qualifies them too, under their name at the qualifiers' pitch. Chinese says the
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
  const pitch = labelSize(NOTE) * (LEADING - 1);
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
    growName(t, parts, [c.reduce, c.upkeep, c.risk, c.burden], KX, toolsName.bottom + pitch, {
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
const GAP_W = 150,
  GAP_H = 84,
  GAP_Y = 215;
function gapTool(t, a, c) {
  const [[term, termAt], ...quals] = L(
      [
        ["证实有缺口", c.gap],
        ["职责有明确边界", c.bounded],
        ["确实划算", c.benefit],
      ],
      [
        ["It writes its own tools", c.ownTools],
        ["only to fill a demonstrated gap", c.gap],
        ["within a bounded responsibility", c.bounded],
        ["only when that brings a net benefit", c.benefit],
      ],
    ),
    size = en ? NOTE : LABEL,
    wide = Math.max(measure(term), ...quals.map(([v]) => measure(v, size))),
    left = 960 - (GAP_W + NAME_GAP + wide) / 2,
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
  const widths = [92, 60, 78],
    starts = widths.map((w, i) => drawStart(c.ownTools + 0.05 + 0.12 * i, w));
  for (let i = starts.length - 2; i >= 0; i--)
    starts[i] = Math.min(starts[i], starts[i + 1] - 0.05);
  widths.forEach((w, i) => {
    const x = left + 26,
      y = GAP_Y - 18 + 18 * i;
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
export function stageSystems(t, a, c) {
  if (a <= 0) return;
  const KX = 960,
    KY = 480,
    KR = 40,
    // Each place holds its longest name with room to spare: the Chinese 运行那些 Agent 的应用 and the English "Apps their
    // Agents run in".
    W = L(370, 400),
    H = 84,
    spots = [
      [L(520, 470), 380],
      [L(1400, 1450), 380],
      [L(520, 470), 600],
      [L(1400, 1450), 600],
    ],
    ats = [c.sys1, c.sys2, c.sys3, c.sys4],
    q = flowClock(t),
    joined = a * ramp(t, c.connect - 0.15, 0.4);
  // The places and their heading arrive a third of a second ahead of the heading's words, within its clause.
  const places = a * ramp(t, c.systems - 0.45, 0.4);
  nameText(L("原有的系统", "The systems adopters already have"), KX, 290, { alpha: places });
  kernelIcon(KX, KY, KR, { alpha: a, color: P.ink, turn: 0.1 * voiceTime(t) });
  nameText("ETHOS", KX, KY - KR - NAME_GAP, { valign: "bottom", alpha: a * named(t, c.sCut) });
  stroke(() => spots.forEach(([x, y]) => ctx.roundRect(x - W / 2, y - H / 2, W, H, 14)), {
    color: P.ink,
    alpha: places,
    width: 2.5,
  });
  spots.forEach(([x, y], i) => {
    nameText(
      L(
        ["描述业务用的模型", "持续集成", "运行那些 Agent 的应用", "问题跟踪系统"],
        [
          "Model of their business",
          "Automated checks",
          "Apps their Agents run in",
          "Issue tracker",
        ],
      )[i],
      x,
      y,
      { alpha: a * named(t, ats[i]), set: "systems" },
    );
    // Connected, each system is linked to a side of ETHOS, round its name; it stays what it is.
    const right = x > KX,
      side = right ? 1 : -1;
    link(x - side * (W / 2), y, KX + side * KR * 0.87, KY + (y < KY ? -12 : 12), {
      route: "hvh",
      mid: KX + side * 100,
      alpha: joined,
      draw: { t, at: c.connect + 0.05 + 0.15 * i },
      flow: q,
    });
  });
  // The user's own machine, under ETHOS, depending on no vendor: its name centred under it from its first word, the
  // qualifier joining under the name, each line on the machine's axis.
  const machine = a * ramp(t, c.machine - 0.15, 0.4);
  terminalIcon(KX - 90, 560, 180, 76, { alpha: machine });
  termRow(
    t,
    [L("自己的机器", "Adopters' own machines")],
    [c.machine],
    [L("不依赖哪一家平台", "without depending on any one vendor")],
    [c.vendor],
    KX,
    560 + 76 + NAME_GAP - 6,
    { width: 560, alpha: a, align: "center" },
  );
  // The negation comes before the words it refuses in both editions ("不会因此纳入" / "does not make"), so the
  // cross arrives with the name: in Chinese the stage cuts soon after the words, too soon for a cross that followed them.
  rejectedName(L("纳入 ETHOS 自己的记录", "Part of ETHOS's own record"), KX, 800, {
    alpha: a * named(t, c.truth),
    mark: ramp(t, c.truth - 0.05, 0.35),
  });
}
const REPO_W = 260,
  REPO_GAP = 140;
export function stageLayer(t, a, c) {
  if (a <= 0) return;
  const total = 3 * REPO_W + 2 * REPO_GAP,
    x0 = 960 - total / 2,
    x1 = x0 + total,
    repos = [0, 1, 2].map((i) => [x0 + REPO_W / 2 + i * (REPO_W + REPO_GAP), REPO_W]),
    RH = 150,
    RY = 520,
    LY = RY + RH / 2 + 50;
  repos.forEach(([x, w]) =>
    box(x - w / 2, RY - RH / 2, w, RH, { stroke: P.ink, alpha: a, radius: 14, width: 2.5 }),
  );
  stroke(
    () =>
      repos.forEach(([x, w]) => {
        const gx = x - w / 2 + 34,
          gy = RY - RH / 2 + 26;
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx, gy + 30);
        ctx.moveTo(gx, gy + 20);
        ctx.quadraticCurveTo(gx, gy + 8, gx + 16, gy + 6);
      }),
    { color: P.ink, alpha: a, width: 2.5 },
  );
  box(x0, LY - 36, x1 - x0, 72, { stroke: P.ink, alpha: a, radius: 16, width: 2.5 });
  stroke(
    () =>
      repos.forEach(([x]) => {
        ctx.moveTo(x, RY + RH / 2);
        ctx.lineTo(x, LY - 36);
      }),
    { color: P.ink, alpha: a, width: 2.5 },
  );
  flowAlong(
    [
      [x0 + 30, LY + 22],
      [x1 - 30, LY + 22],
    ],
    flowClock(t),
    6,
    { single: true, color: P.ink, alpha: a },
  );
  // The layer is named on its own words: Chinese says them as the stage opens, and the English stage cuts in on them
  // (what.js), so the repositories never stand unnamed.
  nameText(L("共有的部分，归 ETHOS", "ETHOS owns in one place"), (x0 + x1) / 2, LY - 6, {
    alpha: a * named(t, c.owns),
  });
  // What is each repository's own: a shape of its own inside it, each centred on the same point of its card, right of
  // the card's centre and clear of its branch.
  const own = a * ramp(t, c.own - 0.15, 0.4),
    [ax, bx, cx] = repos.map(([x]) => x + 30),
    SY = RY + 8;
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
  box(cx - 24, SY - 24, 48, 48, { stroke: P.ink, alpha: own, radius: 6, width: 3 });
  const term = [L("每个仓库", "Each repository")],
    qual = [L("自己特有的事", "only what is its own")],
    { height } = termRowLayout(term, qual, 520, false);
  termRow(t, term, [c.each], qual, [c.own], (x0 + x1) / 2, RY - RH / 2 - NAME_GAP - height, {
    width: 520,
    alpha: a,
    align: "center",
  });
}
