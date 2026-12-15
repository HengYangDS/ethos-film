/* 08.5 the dropped push: the journey's rail runs on towards a platform, the work on its way. The connection drops
 * midway: a cross stands in the rail, the work stops short of it and the stretch beyond turns dashed. A second push
 * leaves the work, dashed, and stops at a question; it is in doubt because the first may already have landed, and the
 * platform, where it would have landed, arrives at the rail's end with the first push's name and shows that unknown.
 * ETHOS is designed so that the rail, a long write, is bracketed from below: before it, a note of what it is about to
 * do, linked up to the rail's start; after it, a report on the uncertain stretch, whether the write is still running
 * and whether anything was written, leading to the one safe next action. The rail stands whole on the frame's axis
 * from the stage's first frame, its two ends mirrored about that axis, and the stretch beyond the cut runs to the
 * rail's end until the platform is named, then draws back to the platform's near edge. The platform stands inside the
 * rail's reach rather than at its end, and nearer the axis in English, where the note that answers it is longer, so
 * the picture holds the centre both while the platform stands alone with its doubt and once the note has joined it;
 * the question the second push stops at stands left of it, out of the platform's way. The
 * cut stands near the middle, 50 px left of the axis, so the stretches either side of it differ by 14% in length and
 * are not read as a pair of one length that each wait for a name, and the cut's name stays clear of the report's link
 * to the uncertain stretch. The names under the rail hang from one line, and so do those of the row below. */

import { flowClock, link } from "../../drawing/links.js";
import { dot, measure, ring } from "../../drawing/strokes.js";
import { cross, stopSign } from "../../drawing/symbols.js";
import { named } from "../../naming/lists.js";
import { NAME_GAP, NOTE, nameText, termRow } from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { P } from "../../palette.js";
import { L } from "../../timeline.js";
import { cueFrom, cues } from "../../timing/cues.js";
import { mix, ramp } from "../../timing/easing.js";
import { drawShare, glideShare } from "../../timing/pauses.js";
import { verdictMark } from "../p04/marks.js";
import { RAIL_Y, docMark, journeyRail, platforms, railFlow, work } from "./rail.js";

/* The rail from its start, its two ends mirrored about the frame's axis, the platform inside its reach, the cut near
 * the middle and the work's place on either side of its travel. */
const X0 = 240,
  PLATFORM = [140, 76],
  PX = L(1370, 1280) - PLATFORM[0] / 2,
  CUT = 910,
  CUT_GAP = 34,
  FROM = 620,
  STOP = CUT - 70,
  ASK = [1120, 350],
  ASK_R = 28,
  // The row under the rail, a long write's note and report and the safe next action, on one centre line.
  ROW_Y = 700,
  DOC = [44, 56],
  NOTE_X = 420,
  REPORT_X = 1140,
  NEXT_X = 1510,
  STEP_R = 17;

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
  const dropped = ramp(t, dropAt - 0.1, 0.4),
    wx = mix(FROM, STOP, glideShare(t, nameAt, STOP - FROM, 0.9)),
    below = rowNameTop([RAIL_Y + PLATFORM[1] / 2, RAIL_Y + 19]),
    rowTop = rowNameTop([ROW_Y + DOC[1] / 2, ROW_Y + STEP_R]);
  // The rail: solid up to the cut, and beyond it solid until the connection drops, then dashed; its end draws back to
  // the platform's near edge as a stroke's tip draws (drawShare), and is clear of it as the platform begins to arrive.
  const end = mix(
    1692,
    PX - PLATFORM[0] / 2 - 8,
    drawShare(t, firstAt - 0.5, PLATFORM[0] + 8),
  );
  journeyRail(X0, CUT - CUT_GAP, { alpha: a });
  journeyRail(CUT - CUT_GAP, CUT + CUT_GAP, { alpha: a * (1 - dropped) });
  journeyRail(CUT + CUT_GAP, end, { alpha: a * (1 - dropped) });
  journeyRail(CUT + CUT_GAP, end, { alpha: a * dropped, dash: [12, 10] });
  railFlow(t, X0, STOP, { alpha: a * (1 - dropped) });
  cross(CUT, RAIL_Y, 22, { color: P.ink, alpha: a * dropped, width: 3.5 });
  work(wx, RAIL_Y, a);
  nameText(L("推送到一半，断线", "The connection drops"), CUT, below, {
    valign: "top",
    alpha: a * named(t, nameAt),
  });
  // What may already have landed is the first push: the platform, where it would have landed, arrives on its words
  // with its name under it, so it never stands unnamed, and its unknown mark carries the doubt on the words that say
  // it, so the platform is not read as the subject. What may have happened to it joins under its name as its gloss,
  // with the unknown mark, on those words.
  const first = a * named(t, firstAt);
  platforms(PX, [RAIL_Y], { alpha: first, w: PLATFORM[0], h: PLATFORM[1] });
  termRow(
    t,
    [L("上一次", "The first push")],
    [firstAt],
    [L("也许已经成功", "may already have succeeded")],
    [landedAt],
    PX,
    below,
    { alpha: a, align: "center", inline: false },
  );
  verdictMark("unknown", PX, RAIL_Y + 13, 15, { alpha: a * named(t, landedAt) });
  // The second push, not safe: it leaves the work and stops at a stop sign that arrives on the words that say so,
  // drawing on at most 820 px/s.
  const again = a * named(t, againAt);
  link(STOP, RAIL_Y - 26, ASK[0] - ASK_R - 8, ASK[1], {
    route: "vh",
    alpha: again,
    upto: drawShare(
      t,
      againAt + 0.05,
      Math.abs(ASK[1] - RAIL_Y + 26) + Math.abs(ASK[0] - ASK_R - 8 - STOP),
      0.7,
    ),
    dash: [8, 9],
    end: false,
  });
  stopSign(ASK[0], ASK[1], ASK_R, { alpha: a * named(t, unsafeAt), color: P.ink });
  nameText(L("直接再推送", "Pushing again"), ASK[0], ASK[1] - ASK_R - NAME_GAP, {
    valign: "bottom",
    alpha: again,
  });
  // The rail is a long write.
  nameText(L("耗时的写入", "A long write"), (X0 + STOP) / 2, RAIL_Y - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, writeAt),
  });
  // Before it, a note of what it is about to do, linked up to the rail's start.
  const note = a * named(t, noteAt);
  link(NOTE_X, ROW_Y - DOC[1] / 2 - 10, NOTE_X, RAIL_Y + 6, {
    alpha: note,
    draw: { t, at: noteAt + 0.05 },
  });
  docMark(NOTE_X - DOC[0] / 2, ROW_Y - DOC[1] / 2, DOC[0], DOC[1], { alpha: note, rows: 3 });
  termRow(
    t,
    [L("先记下", "First notes")],
    [noteAt],
    [L("要做什么", "what it is about to do")],
    [whatAt],
    NOTE_X,
    rowTop,
    { alpha: a, align: "center", inline: false },
  );
  // After it, a report on the uncertain stretch: the two things it reports stand under it as a list, one to a line,
  // each joining on its own words.
  const report = a * named(t, afterAt),
    reports = [
      L("是否仍在运行", "whether it is still running"),
      L("是否已经写入", "whether anything was written"),
    ];
  link(REPORT_X, ROW_Y - DOC[1] / 2 - 10, REPORT_X, RAIL_Y + 6, {
    alpha: report,
    draw: { t, at: afterAt + 0.05 },
  });
  docMark(REPORT_X - DOC[0] / 2, ROW_Y - DOC[1] / 2, DOC[0], DOC[1], { alpha: report, rows: 3 });
  termRow(
    t,
    [L("之后说清楚", "Afterwards reports")],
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
  link(REPORT_X + DOC[0] / 2 + 10, ROW_Y, NEXT_X - STEP_R - 10, ROW_Y, {
    alpha: next,
    draw: { t, at: nextAt + 0.05 },
    flow: flowClock(t),
  });
  ring(NEXT_X, ROW_Y, STEP_R, { color: P.ink, alpha: next, width: 2.5 });
  dot(NEXT_X, ROW_Y, 7, { color: P.ink, alpha: next });
  nameText(L("下一步做什么才安全", "The one safe next action"), NEXT_X, rowTop, {
    valign: "top",
    alpha: next,
  });
}
