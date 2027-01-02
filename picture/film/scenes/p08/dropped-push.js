/* 08.5 the dropped push: the journey's rail runs on towards a platform, the work on its way. The connection drops
 * midway: a cross stands in the rail, the work stops short of it and the stretch beyond turns dashed. A second push
 * rises from the work, dashed, and stops at a stop sign; it is not safe because the first may already have landed, and
 * the platform, where it would have landed, arrives on the rail with the first push's name and shows that unknown.
 * ETHOS is designed so that the rail, a long write, is bracketed from below: before it, a note of what it is about to
 * do, standing under the long write's name; after it, a report on the uncertain stretch, whether the write is still
 * running and whether anything was written, leading to the one safe next action. The rail stands whole from the
 * stage's first frame, its two ends mirrored about the frame's axis, so the picture's reach holds the centre whatever
 * joins it; where the platform will stand, the rail draws back as it arrives, and it runs on past it to its end. The
 * report's link rises in the clear ground between the cut's name and the platform's names, and the platform stands
 * beyond it, both placed by those names' widths; an English gloss breaks into two lines under the platform, so the
 * platform stands no further from the axis than its names need. The stop sign stands above the work it stops. The cut
 * stands near the middle, 50 px left of the axis, so the stretches either side of it differ in length and are not read
 * as a pair of one length that each wait for a name. The names under the rail hang from one line, and so do those of
 * the row below. */

import { flowClock, link } from "../../drawing/links.js";
import { dot, measure } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { cross, stopSign } from "../../drawing/symbols.js";
import { named } from "filmkit/naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { growTexts, nameText, termRow } from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { nameWidth } from "../p07/example.js";
import { FRAME_WIDTH, LABEL, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { cueFrom, cues } from "../../timing/cues.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { drawShare, glideShare } from "../../timing/pauses.js";
import { verdictMark } from "../p04/marks.js";
import { RAIL_Y, docMark, journeyRail, platforms, railFlow, work } from "./rail.js";
/* The rail from its start, its two ends mirrored about the frame's axis, the platform inside its reach, the cut near
 * the middle and the work's place on either side of its travel. */
const X0 = 240,
  X1 = FRAME_WIDTH - X0,
  PLATFORM = [140, 76],
  PLATFORM_GAP = 8,
  CUT = 910,
  CUT_GAP = 34,
  FROM = 620,
  STOP = CUT - 70,
  FIRST_WRAP = 330,
  ASK_Y = 350,
  ASK_R = 28,
  ASK_GAP = 8,
  ASK_FROM = RAIL_Y - 26,
  ASK_TO = ASK_Y + ASK_R + ASK_GAP,
  CLEAR = 24,
  ROW_Y = 700,
  DOC = [44, 56],
  NOTE_X = (X0 + STOP) / 2,
  NEXT_STEP = 370,
  STEP_R = 17,
  LINK_GAP = 10,
  LINK_OVER = 6,
  WORK_RING = 19,
  UNKNOWN_DROP = 13;
const CUT_NAME = word("the-connection-drops"),
  FIRST = word("the-first-push"),
  LANDED = word("may-already-have-succeeded");
const widest = (parts, size) =>
  Math.max(
    ...growTexts(parts, FIRST_WRAP, size).map((line) =>
      measure(line.map(([, v]) => v).join(""), size),
    ),
  );
export function droppedPush(s, t, a) {
  if (a <= 0) return;
  const [nameAt, dropAt, againAt, landedAt, writeAt, noteAt, afterAt, stillAt, writtenAt, nextAt] =
    cues(s, [
      ["推送到一半断线", "the connection drops"],
      ["断线", "drops"],
      ["直接再推送", "simply pushing again"],
      ["也许已经成功", "may already have succeeded"],
      ["耗时的写入", "a long write"],
      ["先记下要做什么", "first notes"],
      ["之后说清楚", "afterwards reports"],
      ["是否仍在运行", "whether it is still running"],
      ["是否已经写入", "whether anything was written"],
      ["下一步做什么才安全", "the one safe next action"],
    ]);
  const whatAt = cueFrom(s, "要做什么", "what it is about to do", noteAt),
    unsafeAt = cueFrom(s, "并不安全", "is not safe", againAt),
    firstAt = cueFrom(s, "上一次", "The first push", againAt);
  // The report's link rises between the cut's name and the platform's, and the platform stands beyond it.
  const REPORT_X = CUT + nameWidth(CUT_NAME) / 2 + CLEAR,
    PX =
      REPORT_X + CLEAR + Math.max(PLATFORM[0], widest([FIRST], LABEL), widest([LANDED], NOTE)) / 2,
    NEXT_X = REPORT_X + NEXT_STEP,
    near = PX - PLATFORM[0] / 2 - PLATFORM_GAP,
    far = PX + PLATFORM[0] / 2 + PLATFORM_GAP;
  const dropped = ramp(t, dropAt - 0.1, 0.4),
    wx = mix(FROM, STOP, glideShare(t, nameAt, STOP - FROM, 0.9)),
    below = rowNameTop([RAIL_Y + PLATFORM[1] / 2, RAIL_Y + WORK_RING]),
    rowTop = rowNameTop([ROW_Y + DOC[1] / 2, ROW_Y + STEP_R]);
  // The rail: solid up to the cut, and beyond it solid until the connection drops, then dashed. Where the platform
  // will stand, the rail draws back to the platform's near edge as a stroke's tip draws (drawShare), and is clear of it
  // as the platform begins to arrive; past the platform it runs on to its end.
  const end = mix(far, near, drawShare(t, firstAt - 0.5, far - near));
  journeyRail(X0, CUT - CUT_GAP, { alpha: a });
  journeyRail(CUT - CUT_GAP, CUT + CUT_GAP, { alpha: a * (1 - dropped) });
  for (const [from, to] of [
    [CUT + CUT_GAP, end],
    [far, X1],
  ]) {
    journeyRail(from, to, { alpha: a * (1 - dropped) });
    journeyRail(from, to, { alpha: a * dropped, dash: [12, 10] });
  }
  railFlow(t, X0, STOP, { alpha: a * (1 - dropped) });
  cross(CUT, RAIL_Y, 22, { color: P.ink, alpha: a * dropped, width: 3.5 });
  work(wx, RAIL_Y, a);
  nameText(CUT_NAME, CUT, below, {
    valign: "top",
    alpha: a * named(t, nameAt),
  });
  // What may already have landed is the first push: the platform, where it would have landed, arrives on its words
  // with its name under it, so it never stands unnamed, and its unknown mark carries the doubt on the words that say
  // it, so the platform is not read as the subject. What may have happened to it joins under its name as its gloss,
  // with the unknown mark, on those words.
  const first = a * named(t, firstAt);
  platforms(PX, [RAIL_Y], { alpha: first, w: PLATFORM[0], h: PLATFORM[1] });
  termRow(t, [FIRST], [firstAt], [LANDED], [landedAt], PX, below, {
    alpha: a,
    align: "center",
    inline: false,
    width: FIRST_WRAP,
  });
  verdictMark("unknown", PX, RAIL_Y + UNKNOWN_DROP, 15, { alpha: a * named(t, landedAt) });
  // The second push, not safe: it rises from the work and stops at a stop sign that arrives on the words that say so,
  // drawing on at most 820 px/s.
  const again = a * named(t, againAt);
  link(STOP, ASK_FROM, STOP, ASK_TO, {
    alpha: again,
    upto: drawShare(t, againAt + 0.05, ASK_FROM - ASK_TO, 0.7),
    dash: [8, 9],
    end: false,
  });
  stopSign(STOP, ASK_Y, ASK_R, { alpha: a * named(t, unsafeAt), color: P.ink });
  nameText(word("pushing-again"), STOP, ASK_Y - ASK_R - NAME_GAP, {
    valign: "bottom",
    alpha: again,
  });
  // The rail is a long write.
  nameText(word("a-long-write"), NOTE_X, RAIL_Y - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, writeAt),
  });
  // Before it, a note of what it is about to do, linked up to the rail's start.
  const note = a * named(t, noteAt);
  link(NOTE_X, ROW_Y - DOC[1] / 2 - LINK_GAP, NOTE_X, RAIL_Y + LINK_OVER, {
    alpha: note,
    draw: { t, at: noteAt + 0.05 },
  });
  docMark(NOTE_X - DOC[0] / 2, ROW_Y - DOC[1] / 2, DOC[0], DOC[1], { alpha: note, rows: 3 });
  termRow(
    t,
    [word("first-notes")],
    [noteAt],
    [word("what-it-is-about-to-do")],
    [whatAt],
    NOTE_X,
    rowTop,
    { alpha: a, align: "center", inline: false },
  );
  // After it, a report on the uncertain stretch: the two things it reports stand under it as a list, one to a line,
  // each joining on its own words.
  const report = a * named(t, afterAt),
    reports = [word("whether-it-is-still-running"), word("whether-anything-was-written")];
  link(REPORT_X, ROW_Y - DOC[1] / 2 - LINK_GAP, REPORT_X, RAIL_Y + LINK_OVER, {
    alpha: report,
    draw: { t, at: afterAt + 0.05 },
  });
  docMark(REPORT_X - DOC[0] / 2, ROW_Y - DOC[1] / 2, DOC[0], DOC[1], { alpha: report, rows: 3 });
  termRow(
    t,
    [word("afterwards-reports")],
    [afterAt],
    reports,
    [stillAt, writtenAt],
    REPORT_X,
    rowTop,
    {
      alpha: a,
      align: "center",
      inline: false,
      build: true,
      width: Math.max(...reports.map((v) => measure(v, NOTE))),
    },
  );
  // And the one safe next action: the open step, led to from the report.
  const next = a * named(t, nextAt);
  link(REPORT_X + DOC[0] / 2 + LINK_GAP, ROW_Y, NEXT_X - STEP_R - LINK_GAP, ROW_Y, {
    alpha: next,
    draw: { t, at: nextAt + 0.05 },
    flow: flowClock(t),
  });
  ring(NEXT_X, ROW_Y, STEP_R, { color: P.ink, alpha: next, width: 2.5 });
  dot(NEXT_X, ROW_Y, 7, { color: P.ink, alpha: next });
  nameText(word("the-one-safe-next-action"), NEXT_X, rowTop, {
    valign: "top",
    alpha: next,
  });
}
