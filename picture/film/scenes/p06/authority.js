import { ctx } from "filmkit/canvas.js";
import { commitRow } from "../../drawing/history.js";
import { FLOW_EVERY, flowClock, link, linkPoints } from "../../drawing/links.js";
import { ethosMark, markExtent } from "../../drawing/mark.js";
import { labelSize, lengthOf, measure, stroke } from "filmkit/drawing/strokes.js";
import { drawnShare, ring } from "../../drawing/strokes.js";
import { cross, documentIcon, stopSign } from "../../drawing/symbols.js";
import { bubble, terminalIcon } from "../../drawing/workspace.js";
import { ruleHeading, ruleHeadingLayout } from "../../framing/rules.js";
import { named } from "filmkit/naming/lists.js";
import { beats, listIn, listLevel } from "../../naming/lists.js";
import { NAME_GAP, NOTE, TERM_STACK } from "filmkit/naming/names.js";
import { LEADING, nameText, termRow, termRowLayout } from "../../naming/names.js";
import { LABEL, P } from "../../palette.js";
import { L } from "filmkit/timeline.js";
import { cueFrom } from "../../timing/cues.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";
import { card } from "../p04/marks.js";
import { claimPanel } from "../claim.js";
const FULL = { datum: 1, passages: 1, boundary: 1 };
const RULE = () => ({
  number: L("第三条准则", "Rule three"),
  statement: L("把权威依据和视图分开", "Keep authority separate from views"),
  note: L("一次判断可以凭借的东西", "What a judgment may rest on"),
});
export function ruleThreeHeading(t, c, g) {
  const { number, statement, note } = RULE(),
    h = ruleHeading(t, {
      number,
      numberAt: c.number,
      statement,
      statementAt: c.statement - 0.2,
      alpha: g,
    });
  nameText(note, h.tx, h.bottom + TERM_STACK, {
    align: "left",
    valign: "top",
    size: NOTE,
    color: P.muted,
    alpha: g * named(t, c.restOn),
  });
}
const AUTHORITY_SIZE = 782,
  VIEWS_SIZE = 760,
  VIEWS_Y = 352;
function authorityPlace() {
  const { number, statement } = RULE(),
    h = ruleHeadingLayout(number, statement, 0, {}),
    noteBottom = h.bottom + TERM_STACK + labelSize(NOTE),
    e = markExtent(AUTHORITY_SIZE, FULL);
  return {
    x: 960 - (e.left + e.right) / 2,
    y: noteBottom + labelSize(LABEL) * LEADING - e.top,
    size: AUTHORITY_SIZE,
  };
}
const VIEW_CELLS = L([525, 815, 1105, 1395], [494, 829, 1178, 1436]),
  VIEW_ICON_Y = 712,
  VIEW_ICON_HALF = [28, 24, 26, 22],
  VIEW_NAME_Y = 776,
  VIEW_BUS_Y = 664,
  VIEW_HEAD_Y = 600,
  VIEW_PANEL_Y = 858,
  VIEW_DROP = 48,
  AXIS = 960;
const ALONE_ICON_Y = 688,
  ALONE_NAME_Y = ALONE_ICON_Y + (VIEW_NAME_Y - VIEW_ICON_Y),
  JUDGMENT_Y = 852;
const VIEWS = () =>
  L(
    ["摘要", "看板", "状态输出", "Agent 的汇报"],
    ["Summaries", "Dashboards", "Status output", "An Agent's report"],
  );
const GREEN = () => L(["那片绿灯"], ["that green dashboard"]),
  VIEWS_NAME = () => L("给人看的视图", "Views");
const KEPT = () => L("视图", "A view"),
  ROLE = () => L(["帮人看清楚"], ["helps people see"]),
  JUDGMENT = () => L(["判断就不能通过"], ["The judgment cannot pass"]),
  CONDITIONS = () => L(["不明确", "，或者预想的状态已经过时"], ["ambiguous", " or stale"]);
function viewsPlace() {
  const e = markExtent(VIEWS_SIZE, FULL);
  return { x: 960 - (e.left + e.right) / 2, y: VIEWS_Y, size: VIEWS_SIZE };
}
function viewsOf({ x, y, size }) {
  const k = size / 512,
    mouth = [x + 125.6 * k, y];
  return { mouth, drop: mouth[0] + VIEW_DROP, cells: VIEW_CELLS };
}
const SOURCES = () =>
  L(
    [
      "用户当下的指令",
      "仓库里的真实内容",
      "已经采纳的正式变更",
      "刚观察到的事实",
      "适用的规定",
      "仍然有效的存证",
    ],
    [
      "Current instruction",
      "Repository contents",
      "Accepted Change",
      "Fresh facts",
      "Applicable policy",
      "Valid attestations",
    ],
  );
const SOURCE_ROWS = [-160, -127, -94, 94, 127, 160];
function sources(t, c, g, { x, y, size }) {
  const e = markExtent(size, FULL),
    axis = x + (e.left + e.right) / 2,
    k = size / AUTHORITY_SIZE;
  SOURCES().forEach((v, i) =>
    nameText(v, axis, y + SOURCE_ROWS[i] * k, {
      size: NOTE,
      alpha: g * listIn(t, c.sources, i),
      set: "sources",
    }),
  );
}
function boundaryMark(t, c, g, { x, y, size }) {
  const k = size / 512;
  ethosMark(x, y, size, { datum: g, hole: 1, passages: 1, boundary: 0, alpha: g });
  ethosMark(x, y, size, {
    datum: 0,
    passages: 0,
    boundary: 1,
    alpha: g * ramp(t, c.markCut + STAGE_CUT - 0.05, 0.45),
  });
  beats(t, x, y, 21 * k, [c.inEthos], { alpha: g });
  nameText(L("权威依据", "Authority"), x - 14 * k - NAME_GAP, y, {
    align: "right",
    alpha: g * ramp(t, c.authorityNamed - 0.35, 0.4),
  });
}
export function authorityStage(s, t, c, g) {
  const at = authorityPlace();
  boundaryMark(t, c, g, at);
  sources(t, c, g, at);
}
function viewIcon(i, x, y, a) {
  if (i === 0) documentIcon(x - 22, y - 28, 44, 56, { alpha: a, rows: 2, fold: false });
  else if (i === 1) {
    card(x - 30, y - 24, 60, 48, { alpha: a, color: P.ink });
    stroke(
      () => {
        for (let k = 0; k < 3; k++) {
          const cx = x - 16 + k * 16;
          ctx.moveTo(cx - 5, y);
          ctx.lineTo(cx - 1, y + 5);
          ctx.lineTo(cx + 6, y - 5);
        }
      },
      { color: P.ink, alpha: a, width: 2.5 },
    );
  } else if (i === 2) terminalIcon(x - 32, y - 26, 64, 52, { alpha: a });
  else bubble(x, y, 22, { alpha: a, color: P.ink });
}
function views(
  t,
  c,
  g,
  place,
  { only = null, role = null, at = null, iconAt = null, lower = 0 } = {},
) {
  const ats = c.views,
    names = VIEWS().map((v, i) => (role && i === 1 ? role.name : v)),
    v = viewsOf(place),
    set = only === null ? "views" : (role?.name ?? "view");
  names.forEach((name, i) => {
    if (only !== null && only !== i) return;
    const when = at ?? ats[i],
      cx = only === null ? v.cells[i] : AXIS,
      [iconY, nameY] = only === null ? [VIEW_ICON_Y, VIEW_NAME_Y] : [ALONE_ICON_Y, ALONE_NAME_Y];
    viewIcon(i, cx, iconY, g * ramp(t, (iconAt ?? when) - 0.15, 0.4));
    if (i === 1)
      termRow(
        t,
        [name],
        [when],
        role ? role.text : GREEN(),
        [role ? role.at : c.thatGreen],
        cx,
        nameY + lower,
        {
          align: "center",
          inline: only === null,
          alpha: g * (only === null ? listLevel(t, ats, i) : 1),
          set,
          width: 280,
        },
      );
    else
      nameText(name, cx, nameY, {
        align: "center",
        valign: "top",
        alpha: g * listIn(t, ats, i),
        set,
      });
  });
}
export function viewsStage(s, t, c, g) {
  const place = viewsPlace(),
    v = viewsOf(place),
    first = g * ramp(t, c.views[0] - 0.15, 0.4);
  boundaryMark(t, c, g, place);
  link(v.mouth[0], v.mouth[1], v.drop, VIEW_BUS_Y, {
    route: "hv",
    alpha: first,
    end: false,
    flow: flowClock(t, 0),
    flowSince: flowClock(c.derived + 0.2, 0),
    flowEvery: FLOW_EVERY,
  });
  link(VIEW_CELLS[0], VIEW_BUS_Y, VIEW_CELLS[3], VIEW_BUS_Y, { alpha: first, end: false });
  c.views.forEach((at, i) => {
    const on = g * ramp(t, at - 0.15, 0.4);
    if (on > 0.01)
      link(VIEW_CELLS[i], VIEW_BUS_Y, VIEW_CELLS[i], VIEW_ICON_Y - VIEW_ICON_HALF[i] - 6, {
        alpha: on,
      });
  });
  views(t, c, g, place);
  nameText(VIEWS_NAME(), v.cells[0] - 58, VIEW_HEAD_Y, {
    align: "left",
    valign: "bottom",
    alpha: g * named(t, c.areViews),
  });
  const report = g * named(t, c.sentence);
  claimPanel(t, 960, VIEW_PANEL_Y, { alpha: report, ats: [c.said, c.allPass] });
  beats(t, v.cells[3], VIEW_ICON_Y, 34, [c.suchReport], { alpha: g });
}
const BRANCH_SIZE = 980;
function branchOf({ x, y, size }) {
  const k = size / BRANCH_SIZE,
    step = 70 * k,
    bx = x - 180 * k;
  return { bx, by: y - 126 * k, step, end: bx + 4 * step, says: x };
}
function innerBranch(a, place, moved, says = null, landed = ramp(moved, 0.6, 0.4)) {
  const b = branchOf(place);
  commitRow(b.bx, b.step, b.by, 4, { alpha: a, single: true });
  stroke(
    () => {
      ctx.moveTo(b.bx + 3 * b.step + 9, b.by);
      ctx.lineTo(mix(b.bx + 3 * b.step + 9, b.end - 9, moved), b.by);
    },
    { color: P.ink, alpha: a * ramp(moved, 0, 0.1), width: 2.5 },
  );
  ring(b.end, b.by, 9, { color: P.ink, alpha: a * landed, width: 3 });
  if (says)
    nameText(says, b.says, b.by - 22 - NAME_GAP + 8, {
      valign: "bottom",
      alpha: a,
    });
}
export function staleViewStage(s, t, c, g) {
  const place = viewsPlace(),
    v = viewsOf(place),
    cx = AXIS,
    top = ALONE_ICON_Y - VIEW_ICON_HALF[1] - 6,
    cut = c.first5 + STAGE_CUT,
    back = { cut, at: Math.max(c.computed, cut + 0.25) };
  boundaryMark(t, c, g, place);
  // The Chinese name is the clause itself, whose words have begun by the cut, so it stands from the cut; the English
  // name is its one word. What the view does not show is said under it on its own words: the Chinese name is the clause
  // the condition completes, so the condition waits for "看不出来" (16 December: it stood 2.5 s ahead of its clause).
  views(t, c, g, place, {
    only: 1,
    at: back.at,
    // The condition waits for its words, so the name stands alone under the view for 2.4 s; it stands lower by that
    // much so the stage's ink stays on the content centre while one line is missing (16 December: 59 px above).
    lower: 30,
    role: {
      name: L("视图算出来以后", "Computed"),
      text: L(["看不出来"], ["Not shown"]),
      at: L(c.notShown, back.at),
    },
  });
  link(v.mouth[0], v.mouth[1], cx, top, {
    route: "hvh",
    mid: v.drop,
    alpha: g,
    draw: { t, at: back.cut },
  });
  // The new commit lands over 0.45 s as the line reaches it.
  innerBranch(
    g * named(t, c.changes),
    place,
    drawnShare({ t, at: c.changes + 0.05, least: 0.7 }, branchOf(place).step - 18),
    L("情况可能又变了", "The facts can change"),
    ramp(t, c.changes + 0.35, 0.45),
  );
  beats(t, cx, ALONE_ICON_Y, 36, [c.notShown, c.turnedGreen], { alpha: g });
}
export function notAuthorityStage(s, t, c, g) {
  const place = viewsPlace(),
    v = viewsOf(place),
    b = branchOf(place),
    cx = AXIS,
    top = ALONE_ICON_Y - VIEW_ICON_HALF[1] - 6;
  boundaryMark(t, c, g, place);
  // The view is named from the cut, on the stage's first words, and its role joins under it on its own words. The
  // dashboard stands as 06.5 left it, at full ink through the cut; the name is new in this stage's set, so it rises on
  // the cut like the stage it stands in rather than appearing at full ink in one frame (16 December: 232 ink within a
  // frame).
  views(t, c, g, place, {
    only: 1,
    at: c.first5b + STAGE_CUT + 0.15,
    iconAt: c.first5b - 0.3,
    role: {
      name: KEPT(),
      text: ROLE(),
      at: cueFrom(s, "帮人看清楚", "helps people see", c.first5b),
    },
  });
  innerBranch(g, place, 1);
  // Taken as authority: a dashed relation from the view back into the boundary, struck at the opening; acting on the
  // view carries it on to the new commit, which it would overwrite. Each reach draws on at the tip pace by its own
  // length (drawnShare). It leaves the view going right, turns up clear of the boundary's ink, and enters through the
  // opening.
  const refused = g * named(t, c.never),
    way = lengthOf(linkPoints(cx, top, b.end, b.by + 22, { route: "hvh", mid: v.drop })),
    reach =
      drawnShare({ t, at: c.never + 0.05 }, way, 0.45) +
      drawnShare({ t, at: c.act + 0.05 }, way, 0.55),
    // What is refused is named in the narration's words: one line in Chinese, and in English two, broken by measure.
    counts = L("不是权威依据", "Never counts as authority");
  link(cx, top, b.end, b.by + 22, {
    route: "hvh",
    mid: v.drop,
    alpha: refused,
    dash: [8, 9],
    upto: reach,
  });
  // The cross stands on the relation as it leaves the view, its words under it, clear of the view.
  const crossX = cx + 145;
  cross(crossX, top, 20, { color: P.ink, alpha: refused, width: 3 });
  nameText(counts, crossX, top + 30, {
    valign: "top",
    width: 200,
    color: P.muted,
    alpha: refused,
  });
  const over = g * named(t, c.overwrite);
  cross(b.end, b.by, 14, { color: P.ink, alpha: over, width: 3 });
  // The English sets what is overwritten as the name's qualifier: on one line the name would reach the boundary.
  const overwrite = L(["覆盖别人的工作"], ["Overwrite"]),
    whose = L([], ["someone else's work"]);
  termRow(
    t,
    overwrite,
    [c.overwrite],
    whose,
    [c.overwrite],
    b.says,
    b.by - 22 - NAME_GAP + 8 - termRowLayout(overwrite, whose, Infinity, false).height,
    { alpha: g, align: "center", inline: false },
  );
  // The judgment cannot pass: a stop beside its words, its conditions its gloss under them, each condition on its own
  // words. The comma comes with the words after it, so the first condition waits for them without a trailing mark.
  const stop = g * named(t, c.cannotPass),
    judgment = JUDGMENT();
  stopSign(cx - measure(judgment[0], LABEL) / 2 - 30, JUDGMENT_Y + labelSize(LABEL) / 2, 18, {
    color: P.ink,
    alpha: stop,
  });
  termRow(t, judgment, [c.cannotPass], CONDITIONS(), [c.ambiguous, c.stale], cx, JUDGMENT_Y, {
    alpha: g,
    align: "center",
    inline: false,
    build: true,
  });
}
