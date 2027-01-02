/* 08.1-08.3 one requirement's life, from the request to the handover: the rail of its journey stands as the chapter
 * card leaves, and the request is named at its start; the request is written into a Change and worked in a Work Lane
 * of its own, held on record and checked again before each write; halfway through, one Agent's session ends and the
 * next takes over by reading, in ETHOS's order, fresh facts, the Change and the attestations on record. */

import { ctx } from "filmkit/canvas.js";
import { link } from "../../drawing/links.js";
import { dot, fill, labelSize, measure, stroke } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { agent, clock, seal } from "../../drawing/symbols.js";
import { bubble, folderIcon } from "../../drawing/workspace.js";
import { writeGate } from "../../drawing/lanes.js";
import { en, L } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { listIn } from "../../naming/lists.js";
import { NOTE } from "filmkit/naming/names.js";
import { nameText, rejectedName, termRow, termRowLayout } from "../../naming/names.js";
import { railNames } from "../../naming/placement.js";
import { FRAME_AXIS, FRAME_WIDTH, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { cues } from "../../timing/cues.js";
import { mix, ramp, soon } from "filmkit/timing/easing.js";
import { glideShare, glideSteps } from "../../timing/pauses.js";
import { nameWidth } from "../p07/example.js";
import { RAIL_Y, docMark, journeyRail, ordinal, railFlow, work } from "./rail.js";
/* The requirement's document at the start of the rail, where the request is named. */
const REQ = [120, 150],
  REQ_X = 250,
  REQ_RAIL_GAP = 8,
  FLOW_X = REQ_X + 70,
  RAIL_END = 1680,
  RAIL_CLEAR = 2,
  STATION_END = 1556,
  STATION_GAP = 30,
  SHEET_GAP = 14;
const requirement = (alpha) =>
  docMark(REQ_X - REQ[0] / 2, RAIL_Y - REQ[1] / 2, REQ[0], REQ[1], { alpha, rows: 4 });
/* The files under version control, two sheets abreast at the rail's end, drawn as one mark: their outlines, fills,
 * folds and ruled rows are one stroke each, as a group of platforms is, so the pair takes the one name it is given
 * rather than each sheet waiting for a name of its own (16 December: the left sheet waited 10.67 s). Drawn from the
 * cut, the journey's two ends carry one weight, so the picture stands on the frame's centre at every instant between
 * them: with the file's one sheet standing there only from its name, the frame's ink stood 282 px left of centre on
 * 15 December, and no seating of the stations could reach it, the box being on the centre already. */
const FILE_ROWS = 4;
function versionedFiles(x, alpha) {
  if (alpha < 0.01) return;
  const c = Math.min(22, REQ[0] * 0.2),
    sheets = [-1, 1].map((side) => [
      x + (side * (REQ[0] + SHEET_GAP)) / 2 - REQ[0] / 2,
      RAIL_Y - REQ[1] / 2,
    ]);
  const outline = ([sx, sy]) => {
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + REQ[0] - c, sy);
    ctx.lineTo(sx + REQ[0], sy + c);
    ctx.lineTo(sx + REQ[0], sy + REQ[1]);
    ctx.lineTo(sx, sy + REQ[1]);
    ctx.closePath();
  };
  fill(() => sheets.forEach(outline), { color: P.row, alpha });
  stroke(() => sheets.forEach(outline), { color: P.ink, alpha, width: 2 });
  stroke(
    () =>
      sheets.forEach(([sx, sy]) => {
        ctx.moveTo(sx + REQ[0] - c, sy);
        ctx.lineTo(sx + REQ[0] - c, sy + c);
        ctx.lineTo(sx + REQ[0], sy + c);
      }),
    { color: P.ink, alpha, width: 1.5 },
  );
  stroke(
    () =>
      sheets.forEach(([sx, sy]) => {
        for (let i = 0; i < FILE_ROWS; i++) {
          const ry = sy + REQ[1] * (0.3 + (i * 0.55) / FILE_ROWS);
          ctx.moveTo(sx + REQ[0] * 0.14, ry);
          ctx.lineTo(sx + REQ[0] * (i % 2 ? 0.62 : 0.82), ry);
        }
      }),
    { color: P.muted, alpha: alpha * 0.8, width: 2 },
  );
}
/* The stations of 08.1 and 08.2 along the rail stand at one pitch from the request to the file, in both editions, so
 * the journey reads at an even step. Each name stands on one line. The English file's name is wider than the share of
 * the pitch that railNames gives a name between two neighbours, so it is set as its one line: as railStations pitches
 * a rail, it and its one neighbour's name keep half of each name's width and more than a gap between their stations
 * (about 58 px between their inks). The Work Lane's span runs between its folder and its gate within one pitch, and
 * its two records stand above it a fifth of a pitch from either end, so their names stand apart. */
const PITCH = (STATION_END - REQ_X) / 4;
const XS = () => [0, 1, 2, 3, 4].map((k) => REQ_X + k * PITCH),
  STATION_WRAP = () => L(240, 340);
const STATIONS = () => [
  word("researcher-s-request"),
  word("official-change"),
  word("work-lane"),
  word("one-more-check"),
  en ? [word("file-under-version-control")] : word("file-under-version-control"),
];
/* How far the stations' picture stands right of its drawn place: from the request's name to the rail's end or the
 * file's name, whichever reaches further, it is centred on the frame. A name wraps as railNames wraps it. */
function stationsShift() {
  const names = STATIONS(),
    xs = XS(),
    width = Math.min(STATION_WRAP(), PITCH - STATION_GAP),
    left = Math.min(REQ_X - REQ[0] / 2, xs[0] - nameWidth(names[0], width) / 2),
    right = Math.max(RAIL_END + RAIL_CLEAR, xs[4] + nameWidth(names[4], width) / 2);
  return FRAME_AXIS - (left + right) / 2;
}
const LEASE_Y = 405,
  LEASE_WRAP = 230,
  LEASE_GAP = 30,
  LEASE_TOP = 30,
  LEASE_NAME_DY = 34,
  LEASE_LINK_GAP = 6;
/* The stations' marks on the rail and the work's stops between them: the Change's document, the lane's folder and its
 * gate, each centred on its station. */
const CHANGE = [150, 170],
  FOLDER = [72, 58],
  GATE_W = 110,
  GATE_TRAVEL = 70,
  FOLDER_REACH = 44,
  GATE_REACH = 40,
  WORK_CLEAR = 22,
  WORK_GAP = 26,
  GATE_STOP = 30,
  GATE_BACK = 24,
  STATION_NAMES_DY = 85;
/* 08.1-08.2. The rail of the journey, the requirement's document at its start and the work the requirement has become
 * appear across the band as the chapter card, which names the requirement's life, leaves, so the picture stands
 * balanced and firm on the first word; on the request's first words its
 * document is named, and a point travels the rail in voice time. The work then travels the rail station by station on
 * the words that name each:
 * into the Change, into its own Work Lane, whose holder and term stand above it on record, up to the gate before a
 * tracked file, which checks again and opens on the words that let the write go ahead. The request and its Change are
 * named in 08.1, and the lane, the file and its check in 08.2, so each thought's stations build as a list of their own
 * and are whole again by its end. */
export function lane(s, t, a) {
  if (a <= 0) return;
  const [reqAt, changeAt, laneAt, holdAt, untilAt, fileAt, checkAt, writeAt] = cues(s, [
    ["研究员的要求", "The researcher's request"],
    ["正式变更", "official Change"],
    ["工作通道", "Work Lane"],
    ["由谁持有", "who holds that lane"],
    ["持有到什么时候", "until when"],
    ["受版本管理的文件", "file under version control"],
    ["再查一次", "checks once more"],
    ["能否写入", "whether the write may go ahead"],
  ]);
  const ats = [reqAt, changeAt, laneAt, checkAt, fileAt],
    lists = [
      [reqAt, changeAt],
      [laneAt, fileAt, checkAt],
    ].map((v) => v.sort((p, q) => p - q)),
    level = (i) => {
      const list = lists.find((v) => v.includes(ats[i]));
      return a * listIn(t, list, list.indexOf(ats[i]));
    },
    shown = (i) => a * named(t, ats[i]),
    xs = XS(),
    [x0, x1, x2, x3, x4] = xs;
  ctx.save();
  ctx.translate(stationsShift(), 0);
  journeyRail(REQ_X + REQ[0] / 2 + REQ_RAIL_GAP, RAIL_END, { alpha: a });
  railFlow(t, FLOW_X, RAIL_END, { alpha: a * soon(t, reqAt + 0.05, 0.4) });
  requirement(a);
  docMark(x1 - CHANGE[0] / 2, RAIL_Y - CHANGE[1] / 2, CHANGE[0], CHANGE[1], {
    alpha: shown(1),
    rows: 5,
  });
  folderIcon(x2 - FOLDER[0] / 2, RAIL_Y - FOLDER[1] / 2, FOLDER[0], FOLDER[1], {
    alpha: shown(2),
  });
  // The lane's own track from its folder to its gate, drawn on its words over the rail.
  link(x2 + FOLDER_REACH, RAIL_Y, x3 - GATE_REACH, RAIL_Y, {
    color: P.ink,
    width: 3,
    alpha: shown(2),
    draw: { t, at: laneAt + 0.05 },
    end: false,
  });
  writeGate(x3, RAIL_Y, GATE_W, {
    alpha: shown(3),
    open: glideShare(t, writeAt + 0.05, GATE_TRAVEL, 0.6),
  });
  versionedFiles(x4, a);
  railNames(STATIONS(), xs, RAIL_Y + STATION_NAMES_DY, {
    alpha: level,
    set: "08.2:stations",
    wrap: STATION_WRAP(),
  });
  // Who holds the lane and until when, on record above it, each linked from the lane on its words; the English names
  // wrap within the distance between them, less a gap, and the Chinese ones stand on one line each, one and a half
  // times their size apart: a fifth of the way in from each end they stood 39 px apart, 1.32 times.
  const lease = [holdAt, untilAt],
    hx = mix(x2, x3, 0.18),
    ux = mix(x2, x3, 0.82),
    leaseWrap = L(LEASE_WRAP, Math.min(LEASE_WRAP, ux - hx - LEASE_GAP)),
    h = a * named(t, holdAt),
    u = a * named(t, untilAt);
  agent(hx, LEASE_Y, { size: 0.9, alpha: h });
  clock(ux, LEASE_Y, 20, { hand: 0.62, alpha: u });
  // Each holds its record above the lane, as the lane's own track holds it, so neither ends in a point.
  link(hx, RAIL_Y - LEASE_LINK_GAP, hx, LEASE_Y + LEASE_TOP, {
    alpha: h,
    draw: { t, at: holdAt + 0.05 },
    end: false,
  });
  link(ux, RAIL_Y - LEASE_LINK_GAP, ux, LEASE_Y + LEASE_TOP, {
    alpha: u,
    draw: { t, at: untilAt + 0.05 },
    end: false,
  });
  nameText(word("who-holds-that-lane"), hx, LEASE_Y - LEASE_NAME_DY, {
    valign: "bottom",
    width: leaseWrap,
    alpha: a * listIn(t, lease, 0),
    set: "08.2:lease",
  });
  nameText(word("until-when"), ux, LEASE_Y - LEASE_NAME_DY, {
    valign: "bottom",
    width: leaseWrap,
    alpha: a * listIn(t, lease, 1),
    set: "08.2:lease",
  });
  // The work travels on: into the Change, into the lane, up to the gate, and through it once the write may go ahead,
  // each leg by the film's structural glide.
  const wx = glideSteps(
    t,
    x0 + REQ[0] / 2 + WORK_CLEAR,
    [
      [changeAt, x1 + CHANGE[0] / 2 + WORK_CLEAR],
      [laneAt, x2 + FOLDER[0] / 2 + WORK_GAP],
      [fileAt, x3 - GATE_STOP - GATE_BACK],
      [writeAt, x3 + GATE_STOP + WORK_GAP],
    ],
    0.9,
  );
  work(wx, RAIL_Y, a);
  ctx.restore();
}
/* The sources the Agent taking over reads, in ETHOS's order: each a term with what it tells, and its mark. */
const SOURCES = () => [
  [word("fresh-facts"), word("the-repository-as-it-is-now")],
  [word("the-change"), word("what-is-to-be-done-and-what-counts-as-done")],
  [word("attestations-2"), word("what-has-been-done-and-which-proofs-have-passed")],
];
/* The cells stand wide enough for the longest of what the sources tell — the English "what has been done and which
 * proofs have passed", 560 px at its size — on one line, so no telling is a wrap that leaves a short line or ends on a
 * lead word. Two stand on one line either side of the frame's axis and the third centred beneath them: the sources
 * light in the order they are read, and a single row of three would have stood two of its cells left of centre for the
 * seven seconds before the last. */
const CELL_PITCH = 560,
  CELL_W = 580,
  TOP_Y = 679,
  MID_Y = 815,
  SOURCE_TERM_DY = 36,
  TELL_GAP = 10,
  ORDINAL_DX = 72,
  MARK_DX = 22;
function sourceMark(i, x, y, alpha) {
  if (i === 0) {
    ring(x, y, 18, { color: P.ink, alpha, width: 2.5 });
    dot(x, y, 6, { color: P.ink, alpha });
  } else if (i === 1) docMark(x - 18, y - 24, 36, 48, { alpha, rows: 2 });
  else seal(x, y, 20, { alpha, color: P.ink });
}
/* 08.3. Halfway along, the work stands under its Agent on the rail; the Agent's session ends on its words and the
 * Agent dims, and the Agent that takes over arrives on its words as the work passes to it. The last one's memory is
 * refused between them. The handover stands centred on the frame, the rail reaching about as far either side of it;
 * the three sources the new Agent reads, in ETHOS's order, then stand under the rail, two on one line either side of
 * the frame's axis and the third centred beneath them, each in its place from its own words, so nothing moves as the
 * next one joins and the picture stays about the centre wherever the reading has got to. Each source's term stands on
 * its mark's line from its first word, and what it tells hangs beneath. */
/* The handoff stage's geometry, which the release stage's flow continues across their cut: the two Agents' places
 * before the stage is centred on the frame, the lean of its marks right of that centring, the rail's reach left of
 * the first Agent and past the second, and the gap the link to the work opens at the second. The rail's ends and the
 * longest stretch a point crosses derive from them and are shared with the release stage. */
const HANDOFF_FIRST = 560,
  HANDOFF_SECOND = 820,
  HANDOFF_LEAN = 20,
  HANDOFF_REACH = 320,
  HANDOFF_PAST = 340,
  HANDOFF_GAP = 60,
  AGENT_Y = 410,
  AGENT_LINK_DY = 28,
  AGENT_NAME_DY = 46,
  RAIL_LINK_GAP = 20,
  WORK_NAME_DY = 30,
  MEMORY_BUBBLE_DY = 86,
  MEMORY_NAME_DY = 130,
  HANDOFF_OFF = FRAME_AXIS - (HANDOFF_FIRST + HANDOFF_SECOND) / 2 + HANDOFF_LEAN,
  HANDOFF_AX = HANDOFF_FIRST + HANDOFF_OFF,
  HANDOFF_BX = HANDOFF_SECOND + HANDOFF_OFF;
export const HANDOFF_RAIL = [
    HANDOFF_AX - HANDOFF_REACH,
    FRAME_WIDTH - (HANDOFF_AX - HANDOFF_REACH),
  ],
  HANDOFF_LONGEST = HANDOFF_BX + HANDOFF_PAST - (HANDOFF_AX - HANDOFF_REACH);
export function handoff(s, t, a) {
  if (a <= 0) return;
  const [halfAt, endsAt, overAt, memoryAt, factsAt, nowAt, changeAt, doneAt, attestAt, passedAt] =
    cues(s, [
      ["做到一半", "Halfway through"],
      ["会话结束了", "session ends"],
      ["接手的 Agent", "the Agent that takes over"],
      ["前一个的记忆", "the last one's memory"],
      ["刚观察到的事实", "fresh facts"],
      ["现在是什么样子", "as it is now"],
      ["再读正式变更", "reads the Change"],
      ["做到什么样才算完", "what counts as done"],
      ["已有的存证", "attestations already"],
      ["哪些核验已经通过", "which proofs have passed"],
    ]);
  const sources = SOURCES(),
    terms = [factsAt, changeAt, attestAt],
    tells = [nowAt, doneAt, passedAt];
  // The two upper tells differ in width, so the pair stands a quarter of that difference left of its even pitch and
  // the lit pair's own extent centres on the frame's axis.
  const shift = (measure(sources[1][1], NOTE) - measure(sources[0][1], NOTE)) / 4,
    cells = [
      [FRAME_AXIS - CELL_PITCH / 2 - shift, TOP_Y],
      [FRAME_AXIS + CELL_PITCH / 2 - shift, TOP_Y],
      [FRAME_AXIS, MID_Y],
    ];
  // The handover stands on the frame's centre: the two Agents' pair is centred on it, and the sources' row below is
  // placed about the same axis, so neither half of the stage leans. The marks lean left of the rail they stand on, so
  // the stage stands 20 px right of that centring.
  const AX = HANDOFF_AX,
    BX = HANDOFF_BX,
    AY = AGENT_Y,
    // The rail runs a little further left of the first Agent than right of the second, so it is cut symmetric about
    // the frame's axis and the picture stands centred through the handover before any source has arrived.
    [railStart, railEnd] = HANDOFF_RAIL,
    ended = ramp(t, endsAt - 0.15, 1.2),
    passed = glideShare(t, overAt + 0.05, HANDOFF_SECOND - HANDOFF_FIRST, 0.9),
    b = a * named(t, overAt),
    m = a * named(t, memoryAt),
    WX = mix(AX, BX, passed);
  journeyRail(railStart, BX + HANDOFF_GAP, { alpha: a });
  journeyRail(BX + HANDOFF_GAP, railEnd, { alpha: a });
  railFlow(t, railStart, railEnd, { alpha: a, longest: HANDOFF_LONGEST });
  // The work halfway, under the Agent working on it; the link passes to the next Agent with the work.
  work(WX, RAIL_Y, a);
  nameText(word("halfway-through"), WX, RAIL_Y + WORK_NAME_DY, {
    valign: "top",
    alpha: a * named(t, halfAt),
  });
  agent(AX, AY, { size: 1.1, alpha: a * (1 - 0.5 * ended) });
  ring(AX, AY, 34, { color: P.line, alpha: a * ended, width: 2, dash: [6, 6] });
  link(AX, AY + AGENT_LINK_DY, AX, RAIL_Y - RAIL_LINK_GAP, { alpha: a * (1 - passed) });
  nameText(word("session-ends"), AX, AY - AGENT_NAME_DY, {
    valign: "bottom",
    alpha: a * named(t, endsAt),
  });
  agent(BX, AY, { size: 1.1, alpha: b });
  link(BX, AY + AGENT_LINK_DY, BX, RAIL_Y - RAIL_LINK_GAP, { alpha: b * passed, upto: passed });
  // The English sets what the Agent does as its name's qualifier: on one line the name would crowd the session's.
  const taker = [word("the-agent")],
    takes = en ? [word("that-takes-over")] : [];
  termRow(
    t,
    taker,
    [overAt],
    takes,
    [overAt],
    BX,
    AY - AGENT_NAME_DY - termRowLayout(taker, takes, Infinity, false).height,
    { alpha: a, align: "center", inline: false },
  );
  // The last one's memory, held between them under the rail and refused.
  bubble((AX + BX) / 2, RAIL_Y + MEMORY_BUBBLE_DY, 18, { alpha: m, color: P.muted });
  rejectedName(word("the-last-one-s-memory"), (AX + BX) / 2, RAIL_Y + MEMORY_NAME_DY, {
    alpha: m,
    mark: ramp(t, memoryAt + 0.3, 0.4),
  });
  // What the Agent taking over reads, in order, each standing in its place from its own words.
  sources.forEach(([term, tell], i) => {
    const [x, y] = cells[i],
      r = a * named(t, terms[i]),
      told = a * listIn(t, tells, i),
      tellTop = y + SOURCE_TERM_DY + labelSize(LABEL) + TELL_GAP;
    ordinal(i + 1, x - ORDINAL_DX, y, r);
    sourceMark(i, x - MARK_DX, y, r);
    nameText(term, x, y + SOURCE_TERM_DY, {
      valign: "top",
      width: CELL_W,
      alpha: a * listIn(t, terms, i),
      set: "08.3:order",
    });
    nameText(tell, x, tellTop, {
      align: "center",
      valign: "top",
      width: CELL_W,
      size: NOTE,
      color: P.muted,
      alpha: told,
      set: "08.3:tells",
    });
  });
}
