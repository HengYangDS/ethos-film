/* Part 06, rule three (06.3-06.5): keep authority separate from views. Rule three's heading stands in the rules' shared
 * place, its text alone, with what authority means under the statement as a note; the mark is the rule's stage. In 06.3
 * the mark stands under the heading, centred on the frame, and its boundary closes on the rule's words: inside it, what
 * a judgment may rest on builds as a list of six. From 06.4, once the heading has gone, the mark stands large at the
 * left with the views that are derived from it for people to read beyond its opening, the opening sentence among them;
 * the cut on the views' first word moves it there, as the gate and the branch move at the cut into 06.2. A view
 * computed earlier does not show that the branch inside has moved on; it helps people see but never counts as
 * authority, acting on it can overwrite someone else's work, and when authority is ambiguous or stale the judgment
 * cannot pass. */

import { ctx } from "filmkit/canvas.js";
import { commitRow } from "../../drawing/history.js";
import { FLOW_EVERY, flowClock, link, linkPoints } from "../../drawing/links.js";
import { ethosMark, markExtent } from "../../drawing/mark.js";
import { labelSize, lengthOf, measure, stroke } from "filmkit/drawing/strokes.js";
import { drawnShare, ring } from "../../drawing/strokes.js";
import { cross, documentIcon, stopSign } from "../../drawing/symbols.js";
import { bubble, terminalIcon } from "../../drawing/workspace.js";
import { en, L } from "../../edition.js";
import { ruleHeading, ruleHeadingLayout } from "../../framing/rules.js";
import { named } from "filmkit/naming/lists.js";
import { beats, listIn, listLevel } from "../../naming/lists.js";
import { NAME_GAP, NOTE, TERM_STACK } from "filmkit/naming/names.js";
import { LEADING, nameText, termRow, termRowLayout } from "../../naming/names.js";
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { cueFrom } from "../../timing/cues.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";
import { card } from "../p04/marks.js";
import { claimPanel } from "../claim.js";
const FULL = { datum: 1, passages: 1, boundary: 1 };
/* Rule three's heading: its number, its statement and, under the statement in the note style, what authority means. */
const RULE = () => ({
  number: word("rule-three"),
  statement: word("keep-authority-separate-from-views"),
  note: word("what-a-judgment-may-rest-on"),
});
/* The heading drawn in the rules' shared place, without a glyph; the note joins it on its own words. It stands from the
 * thought's first words, its number arriving over the example it names, and stays while the mark is the rule's
 * stage. The statement leads its words by a fifth of a second, within their clause, so it names the mark that comes in
 * on the rule's name within 0.6 s. */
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
/* The mark's two places, each its origin (x, y) and its size. In 06.3 it stands under the heading, centred on the frame
 * by its ink, its boundary one line height clear of the heading's note and its lower arc about 90 px above the
 * caption's ink at y 956 (at 840 it ended 52 px above it, zh-R19-05, so it is 0.93 of that). From 06.4 the heading has
 * gone and the views derived from the mark for people to read stand under it, so the mark keeps one place there,
 * smaller and lifted, its lower arc clear of the row and the panel. */
const AUTHORITY_SIZE = 782,
  VIEWS_SIZE = 760,
  VIEWS_Y = 352;
function authorityPlace() {
  const { number, statement } = RULE(),
    h = ruleHeadingLayout(number, statement, 0, {}),
    noteBottom = h.bottom + TERM_STACK + labelSize(NOTE),
    e = markExtent(AUTHORITY_SIZE, FULL);
  return {
    x: FRAME_AXIS - (e.left + e.right) / 2,
    y: noteBottom + labelSize(LABEL) * LEADING - e.top,
    size: AUTHORITY_SIZE,
  };
}
/* The views beyond the opening: a summary, a dashboard, status output and an Agent's report, one row of icons under
 * the mark with their names beneath, each in a cell of equal pitch about the frame's axis, so the mark, the row and the
 * panel stand on the centre the mass rule asks for. The row is reached by one fork out of the opening: right from the
 * mouth, since the arc curves in below it and a vertical there would run along the ink, then down past the boundary's
 * lower ink, then along one bus under the mark with a stub down into each icon. The heading stands above the row's left
 * end, on its names' edge. Under the row the opening sentence stands as the claim panel, centred: a link from the
 * report's bubble would have to cross the row, and the panel's datum ties it to the film's claims wherever it returns.
 * The four cells hold the mark's width, so no word of the views widens the picture, and the mark keeps its place from
 * 06.4 into 06.5. */
/* The cells' centres: in Chinese an equal pitch of 290 px; in English the dashboard's name and qualifier together are
 * about 410 px wide, so the cells stand where the four names, measured, leave 56 px between each pair, 25 px right of
 * the axis, so that the row centres on it while the views arrive along the whole bus and once all four stand. */
const VIEW_CELLS = L([525, 815, 1105, 1395], [494, 829, 1178, 1436]),
  VIEW_ICON_Y = 712,
  VIEW_ICON_HALF = [28, 24, 26, 22],
  VIEW_NAME_Y = 776,
  VIEW_BUS_Y = 664,
  VIEW_HEAD_Y = 600,
  // The views' heading starts this far left of the first cell, and each stub ends this far above its icon.
  VIEW_HEAD_LEFT = 58,
  VIEW_PANEL_Y = 858,
  VIEW_DROP = 48,
  VIEW_STUB_GAP = 6;
/* A view kept on alone in 06.5 stands higher than the row, so that under its name and role the judgment and its
 * conditions, each its own line, end inside the safe area at y 920: the judgment's top at 852 puts the conditions'
 * bottom near 916, and the view's role ends 36 px above the judgment, the stage's lines in two groups. */
const ALONE_ICON_Y = 688,
  ALONE_NAME_Y = ALONE_ICON_Y + (VIEW_NAME_Y - VIEW_ICON_Y),
  // With one line missing under it, the view's name stands this much lower, on the content centre.
  ALONE_LOWER = 30,
  JUDGMENT_Y = 852;
const VIEWS = () => [
  word("summaries-2"),
  word("dashboards"),
  word("status-output"),
  word("an-agent-s-report"),
];
const GREEN = () => [word("that-green-dashboard")],
  VIEWS_NAME = () => word("views");
/* What 06.5's refusal says of the view kept on alone, under the name it takes there, and the judgment with its
 * conditions. Both editions name it in the voice's word, 视图 and "A view", the subject of the rule it states, with the
 * dashboard's icon as its example (EN-R17-05). */
const KEPT = () => word("a-view"),
  ROLE = () => [word("helps-people-see")],
  JUDGMENT = () => [word("the-judgment-cannot-pass")],
  CONDITIONS = () => [word("ambiguous"), word("or-stale")];
/* The mark's place from 06.4: centred on the frame by its ink and lifted, so the row and the panel stand under it. */
function viewsPlace() {
  const e = markExtent(VIEWS_SIZE, FULL);
  return { x: FRAME_AXIS - (e.left + e.right) / 2, y: VIEWS_Y, size: VIEWS_SIZE };
}
/* Where the views hang from the mark at `place`: the mouth's centre, the fork's vertical and the row's cells. */
function viewsOf({ x, y, size }) {
  const k = size / 512,
    mouth = [x + 125.6 * k, y];
  return { mouth, drop: mouth[0] + VIEW_DROP, cells: VIEW_CELLS };
}
/* The six sources of authority, three above the passages and three below, centred in the bowl on the mark's ink
 * centre, which in 06.3 is the frame's axis and the heading's: a centred list, so its rows have no points before them.
 * Each is named in the narration's words, as a noun, so the list names the inputs rather than re-setting the sentence
 * that reads them. */
const SOURCES = () => [
  word("current-instruction"),
  word("repository-contents"),
  word("accepted-change"),
  word("fresh-facts"),
  word("applicable-policy"),
  word("valid-attestations"),
];
/* The rows' offsets from the origin for the mark at AUTHORITY_SIZE: each clear of the boundary and the passages,
 * three either side of the datum at one pitch, the nearest at 94. */
const SOURCE_PITCH = 33,
  SOURCE_NEAR = 94,
  SOURCE_ROWS = [
    -SOURCE_NEAR - 2 * SOURCE_PITCH,
    -SOURCE_NEAR - SOURCE_PITCH,
    -SOURCE_NEAR,
    SOURCE_NEAR,
    SOURCE_NEAR + SOURCE_PITCH,
    SOURCE_NEAR + 2 * SOURCE_PITCH,
  ];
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
/* The mark at `place`, its boundary closing round the parts the earlier rules drew, with authority named inside at the
 * datum's left. The mark arrives in the cut on the rule's name. The boundary rule three adds fades in whole from that
 * cut rather than drawing on: at the film's tip pace a ring this size takes about 2.4 s to close, so the mark would
 * stand a second unnamed while it closed. Authority is named on the statement's mention of it, so the mark stands
 * closed round its name within half a second of the cut. */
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
  nameText(word("authority"), x - 14 * k - NAME_GAP, y, {
    align: "right",
    alpha: g * ramp(t, c.authorityNamed - 0.35, 0.4),
  });
}
/* 06.3 Authority inside the boundary: from the rule's name the mark stands in its place under the heading, and its
 * boundary closes on the rule's statement, so the mark arrives with the words that name it; authority is named at the
 * datum and its six sources build as a list on their words. */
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
/* The four views' icons and names: each stands in its cell on its own words, every name hanging from one top line; the
 * dashboard's qualifier follows its name on that line in the row of four. A view kept on alone stands on the frame's
 * axis, where every line about it centres, with its qualifier under its name;
 * a view kept on alone sets `at`, the time its words bring it back, instead of its place in the list, and a `role`
 * ({name, text, at}) is what 06.5 says of it: the name it takes there, its role as the name's gloss under it, and the
 * name is its set, so each stage's dashboard is a set of its own rather than the green one or the stale one before it. */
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
      cx = only === null ? v.cells[i] : FRAME_AXIS,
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
/* 06.4 Views outside: each view arrives on its words under the mark, reached by one fork out of the opening whose stubs
 * light as the views do, the derivation's flow running down the trunk; the views are named under a heading above the
 * row's left end, the dashboard is that green one, and the opening sentence joins them as a report, its panel under the
 * row. The mark and the row stand on the frame's axis and stay there, so nothing glides as the views' words go on. */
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
      link(
        VIEW_CELLS[i],
        VIEW_BUS_Y,
        VIEW_CELLS[i],
        VIEW_ICON_Y - VIEW_ICON_HALF[i] - VIEW_STUB_GAP,
        {
          alpha: on,
        },
      );
  });
  views(t, c, g, place);
  nameText(VIEWS_NAME(), v.cells[0] - VIEW_HEAD_LEFT, VIEW_HEAD_Y, {
    align: "left",
    valign: "bottom",
    alpha: g * named(t, c.areViews),
  });
  const report = g * named(t, c.sentence);
  claimPanel(t, FRAME_AXIS, VIEW_PANEL_Y, { alpha: report, ats: [c.said, c.allPass] });
  beats(t, v.cells[3], VIEW_ICON_Y, 34, [c.suchReport], { alpha: g });
}
/* The branch inside the boundary, what the repository actually contains: four commits and, once things change, a
 * fifth, someone else's work, in the bowl above the passages; what is said of it centres over it. The fifth commit is
 * its rim alone, joined to the row by the line that reaches it, so the branch stays one mark under one name; nothing
 * lies under it for a disc to cover. `a` is the branch's ink, and its name's when `says` names it. */
/* Its offsets and its step were set on the mark at BRANCH_SIZE and scale with the mark it stands in, so the branch and
 * what is said over it keep their clearance of the bowl at any size. The branch stands left of the datum, clear of the
 * upper passage; what is said over it centres on the datum, the bowl's centre, where the bowl is widest at its height. */
/* The branch's commit row: a line to a commit stops this far short of its centre, the ring's radius; the link ends
 * and what is said of the branch stand 22 px above it, its name one gap above that with a small nudge. */
const BRANCH_SIZE = 980,
  COMMIT_GAP = 9,
  BRANCH_UP = 22,
  BRANCH_NAME_ADJUST = 8;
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
      ctx.moveTo(b.bx + 3 * b.step + COMMIT_GAP, b.by);
      ctx.lineTo(mix(b.bx + 3 * b.step + COMMIT_GAP, b.end - COMMIT_GAP, moved), b.by);
    },
    { color: P.ink, alpha: a * ramp(moved, 0, 0.1), width: 2.5 },
  );
  ring(b.end, b.by, 9, { color: P.ink, alpha: a * landed, width: 3 });
  if (says)
    nameText(says, b.says, b.by - BRANCH_UP - NAME_GAP + BRANCH_NAME_ADJUST, {
      valign: "bottom",
      alpha: a,
    });
}
/* 06.5 A stale view: 06.4's views leave whole at the cut, and the dashboard returns alone under the mark, computed
 * again from inside: its link draws out of the opening from the cut and the view arrives at its end on the words that
 * compute it, under the name and with what it does not show said under it; inside, the branch arrives with what is said
 * of it, then moves on as the change is said, and the view still shows what it showed, without showing the change. */
export function staleViewStage(s, t, c, g) {
  const place = viewsPlace(),
    v = viewsOf(place),
    cx = FRAME_AXIS,
    top = ALONE_ICON_Y - VIEW_ICON_HALF[1] - VIEW_STUB_GAP,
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
    lower: ALONE_LOWER,
    role: {
      name: word("computed"),
      text: [word("not-shown")],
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
    drawnShare({ t, at: c.changes + 0.05, least: 0.7 }, branchOf(place).step - 2 * COMMIT_GAP),
    word("the-facts-can-change"),
    ramp(t, c.changes + 0.35, 0.45),
  );
  beats(t, cx, ALONE_ICON_Y, 36, [c.notShown, c.turnedGreen], { alpha: g });
}
/* The cross stands right of the view's axis, its name one gap below it; the stop sign stands left of the judgment's
 * wider line, one gap clear of it. */
const CROSS_OFFSET = 145,
  CROSS_LABEL_Y = 30,
  STOP_GAP = 34;
/* 06.5 Not authority: the view helps people see, but taken as authority its relation back into the boundary is
 * struck where it leaves the view, with what is refused under the cross; acting on it would overwrite the new commit,
 * someone else's work; and when authority is ambiguous or stale, the judgment cannot pass. The view stands under the
 * mark and every line about it centres on the frame's axis; the refusal runs up the boundary's right side, clear of its
 * ink, and enters through the opening. Every name of the stage sets what is said of it as its gloss under it, as the
 * film does elsewhere (M5-24): the view's role under the dashboard, and the conditions under the judgment. */
export function notAuthorityStage(s, t, c, g) {
  const place = viewsPlace(),
    v = viewsOf(place),
    b = branchOf(place),
    cx = FRAME_AXIS,
    top = ALONE_ICON_Y - VIEW_ICON_HALF[1] - VIEW_STUB_GAP;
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
    way = lengthOf(linkPoints(cx, top, b.end, b.by + BRANCH_UP, { route: "hvh", mid: v.drop })),
    reach =
      drawnShare({ t, at: c.never + 0.05 }, way, 0.45) +
      drawnShare({ t, at: c.act + 0.05 }, way, 0.55),
    // What is refused is named in the narration's words: one line in Chinese, and in English two, broken by measure.
    counts = word("never-counts-as-authority");
  link(cx, top, b.end, b.by + BRANCH_UP, {
    route: "hvh",
    mid: v.drop,
    alpha: refused,
    dash: [8, 9],
    upto: reach,
  });
  // The cross stands on the relation as it leaves the view, its words under it, clear of the view.
  const crossX = cx + CROSS_OFFSET;
  cross(crossX, top, 20, { color: P.ink, alpha: refused, width: 3 });
  nameText(counts, crossX, top + CROSS_LABEL_Y, {
    valign: "top",
    width: 200,
    color: P.muted,
    alpha: refused,
  });
  const over = g * named(t, c.overwrite);
  cross(b.end, b.by, 14, { color: P.ink, alpha: over, width: 3 });
  // The English sets what is overwritten as the name's qualifier: on one line the name would reach the boundary.
  const overwrite = [word("overwrite")],
    whose = en ? [word("someone-else-s-work")] : [];
  termRow(
    t,
    overwrite,
    [c.overwrite],
    whose,
    [c.overwrite],
    b.says,
    b.by -
      BRANCH_UP -
      NAME_GAP +
      BRANCH_NAME_ADJUST -
      termRowLayout(overwrite, whose, Infinity, false).height,
    { alpha: g, align: "center", inline: false },
  );
  // The judgment cannot pass: a stop beside its words, its conditions its gloss under them, each condition on its own
  // words. The comma comes with the words after it, so the first condition waits for them without a trailing mark.
  const stop = g * named(t, c.cannotPass),
    judgment = JUDGMENT();
  // The sign stands left of the wider of the term and its qualifier, clear of the qualifier's line below it.
  const half = Math.max(measure(judgment[0], LABEL), measure(CONDITIONS().join(""), NOTE)) / 2;
  stopSign(cx - half - STOP_GAP, JUDGMENT_Y + labelSize(LABEL) / 2, 18, {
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
