import { datumMark } from "../claim.js";
import { paper } from "../p02/drift.js";
import { ctx } from "filmkit/canvas.js";
import { flowAlong, flowClock, link } from "../../drawing/links.js";
import { dot, line, measure, stroke, text } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { agent, check, person } from "../../drawing/symbols.js";
import { kernelIcon, recoverIcon } from "../../drawing/workspace.js";
import { named } from "filmkit/naming/lists.js";
import { listIn, speaking } from "../../naming/lists.js";
import { NAME_GAP } from "filmkit/naming/names.js";
import { growName, nameText, rejectedName } from "../../naming/names.js";
import { railNames, railStations, rowNameTop } from "../../naming/placement.js";
import { P } from "../../palette.js";
import { L, en } from "filmkit/timeline.js";
import { ease, mix, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { drawShare, drawTime, glideShare, glideTime } from "../../timing/pauses.js";
const endPoint = (x, y, drawn, alpha) => {
  const r = 7 * ease((drawn - 0.9) / 0.1);
  if (r > 0.3) dot(x, y, r, { color: P.ink, alpha });
};
function pathLine(x0, x1, y, gaps, { alpha = 1, split = Infinity } = {}) {
  const ends = [
      x0,
      ...gaps.flatMap((g) => [
        [g].flat()[0] - ([g].flat()[1] ?? 28),
        [g].flat()[0] + ([g].flat()[1] ?? 28),
      ]),
      x1,
    ],
    pieces = [];
  for (let k = 0; k < ends.length; k += 2) pieces.push([ends[k], ends[k + 1]]);
  stroke(
    () =>
      pieces.forEach(([a, b]) => {
        if (Math.min(b, split) <= a) return;
        ctx.moveTo(a, y);
        ctx.lineTo(Math.min(b, split), y);
      }),
    { color: P.ink, alpha, width: 3 },
  );
  if (split < x1)
    stroke(
      () =>
        pieces.forEach(([a, b]) => {
          if (b <= Math.max(a, split)) return;
          ctx.moveTo(Math.max(a, split), y);
          ctx.lineTo(b, y);
        }),
      { color: P.ink, alpha: alpha * 0.85, width: 3, dash: [9, 9] },
    );
}
const STATION_NAMES = () =>
  L(["一个问题", "一个仓库", "使用中的效果"], ["A problem", "A repository", "In use"]);
const NAME_PATH_Y = () => 600;
function station(x, y, i, alpha, glyph = alpha) {
  if (alpha < 0.01) return;
  dot(x, y, 28, { color: P.ground, alpha });
  ring(x, y, 28, { color: P.ink, alpha, width: 2.5 });
  if (glyph < 0.01) return;
  if (i === 0) text("?", x, y + 1, 30, { role: "mark", align: "center", alpha: glyph, bold: true });
  if (i === 1) {
    line(x - 6, y - 12, x - 6, y + 12, { color: P.ink, alpha: glyph, width: 2.5 });
    stroke(
      () => {
        ctx.moveTo(x - 6, y + 4);
        ctx.quadraticCurveTo(x - 6, y - 6, x + 8, y - 8);
      },
      { color: P.ink, alpha: glyph, width: 2.5 },
    );
  }
  if (i === 2) person(x, y + 6, { size: 0.55, alpha: glyph });
}
export function stageName(s, t, a, c) {
  if (a <= 0) return;
  // The chapter opens on the first word: the name and its five initials, one mark of rings, stand together.
  const g = a,
    open = g * ramp(t, c.first - 0.4, 0.4),
    // The pitch leaves the English words 1.7 times their size or more between neighbours: at 200 px "Human-Agent" stood
    // 36 px from "Operational" and "Evidence-grounded" 43 px from "Trust".
    xs = [530, 745, 960, 1175, 1390],
    LY = 430,
    LR = 40,
    Y = NAME_PATH_Y(),
    X0 = (xs[0] + xs[1]) / 2,
    X1 = (xs[3] + xs[4]) / 2,
    lights = [c.w1, c.w2, c.w3, c.w4, c.w5];
  nameText("ETHOS", 960, 350, { alpha: g * named(t, c.first - 0.25) });
  stroke(
    () =>
      xs.forEach((x) => {
        ctx.moveTo(x + LR, LY);
        ctx.arc(x, LY, LR, 0, Math.PI * 2);
      }),
    { color: P.ink, alpha: open, width: 2.5 },
  );
  "ETHOS".split("").forEach((letter, i) => {
    const lit = en ? speaking(t, lights, i) : ramp(t, lights[i] - 0.1, 0.4);
    ring(xs[i], LY, LR + 8, { color: P.ink, alpha: open * lit * 0.6, width: 3 });
    text(letter, xs[i], LY + 1, 40, {
      role: "mark",
      align: "center",
      bold: true,
      alpha: open * mix(0.75, 1, lit),
    });
  });
  // A different path, drawn on its words from the datum, the claim's point, at its start, and named at its end; it
  // draws out as a stroke drawing on (drawShare), from just before its ink arrives, so the path nears its name within
  // half a second of standing, and its end point lands as it arrives.
  const drawn = drawShare(t, c.otherPath - 0.2, X1 - X0 - 14, 0.9),
    reach = mix(X0 + 14, X1, drawn),
    on = a * ramp(t, c.otherPath - 0.15, 0.4);
  datumMark(X0, Y, 14, on);
  line(X0 + 14, Y, reach, Y, { color: P.ink, alpha: on, width: 3 });
  endPoint(X1, Y, drawn, on);
  // Once it is drawn, points run along it.
  flowAlong(
    [
      [X0 + 14, Y],
      [X1, Y],
    ],
    flowClock(t),
    6,
    { upto: drawn, color: P.ink, alpha: on },
  );
  nameText(L("另一条路", "A different path"), X1 + 7 + NAME_GAP, Y, {
    align: "left",
    alpha: a * named(t, c.otherPath),
  });
  const spoken = [...lights].sort((p, q) => p - q);
  railNames(
    L(
      ["证据", "信任", "人和 Agent", "工作", "打理"],
      ["Evidence-grounded", "Trust", "Human-Agent", "Operational", "Stewardship"],
    ),
    xs,
    LY + LR,
    {
      gap: NAME_GAP,
      alpha: (i) => a * listIn(t, spoken, spoken.indexOf(lights[i])),
      set: "initials",
    },
  );
}
const PATH_LEN = 1080,
  PROMISE_PITCH = 80,
  PATH_Y = 380,
  PATH_RISE = 90;
const softMax = (a, b, s = 80) => (a + b + Math.hypot(a - b, s)) / 2;
export function stagePath(t, a, c) {
  if (a <= 0) return;
  // The path draws out from under the travellers as the stage opens, at full ink from the cut that brings it, so the
  // picture is never thin while the travellers ink in; they stand on its start, so it is one mark with them, named by
  // their heading, until its own name stands at its end on its words. It draws out as a stroke drawing on (drawShare)
  // over 1.8 s, and over 2 s in English, whose longer heading its tip must pass alone before the picture glides; once
  // the picture glides, the tip and the travellers each move at half the drawing's pace. Its end point lands at its
  // end as the stroke arrives (endPoint).
  const nameAt = c.reliable,
    from = c.pCut + 0.18,
    whole = from + drawTime(PATH_LEN, L(1.8, 2.0)),
    drawn = drawShare(t, from, PATH_LEN, L(1.8, 2.0)),
    on = a * ramp(t, from - 0.4, 0.4),
    endName = L("可靠的路", "One reliable path"),
    // The travellers' heading: Chinese builds it as the voice names them, the people and then the Agents with them;
    // English names them in one phrase as the stage opens.
    party = L(["人", "和可以互相替换的 Agent"], ["People and interchangeable Agents"]),
    travellers = party.join(""),
    // While the Chinese heading names only the people, the person ends what stands, 70 px right of the path's start;
    // the Agent arrives with its name, and the picture glides to the whole heading as they join it.
    alone = Math.max(60, measure(party[0])),
    heading = en
      ? measure(travellers)
      : mix(
          alone,
          measure(travellers),
          glideShare(t, c.agents + 0.05, (measure(travellers) - alone) / 2, 0.7),
        ),
    // Where the path starts: the picture spans from it to the end of the travellers' heading, which starts 10 px
    // right of it, or to the path's end and, once it is said, the name there, whichever reaches further, and stands
    // centred. The two reaches meet by a soft maximum, so the picture sets off gently as the path passes the heading.
    // Once the path's name is said the picture makes room for it, gliding by half its reach. English says it while the
    // path still draws out and the picture glides with it: there the room is part of what the picture glides to from
    // the start, one glide at half the tip's pace that ends as the path is whole, where a glide of its own on the
    // name's words moved the travellers at both paces at once (582 px/s).
    room = (NAME_GAP + measure(endName)) / 2,
    named2 = nameAt - 0.1 < whole ? 1 : glideShare(t, nameAt - 0.1, room, 0.6),
    // The travellers stand on the path a little way in from its start, their heading on the person's left edge.
    HEAD = 280,
    SHIFT = 0,
    startFor = (share) =>
      960 + SHIFT - softMax(HEAD + heading, PATH_LEN * share + 7 + 2 * room * named2) / 2,
    X0 = startFor(drawn),
    PY = mix(PATH_Y + PATH_RISE, PATH_Y, glideShare(t, c.three + 0.05, PATH_RISE, 0.7)),
    X1 = X0 + PATH_LEN,
    reach = mix(X0, X1, drawn),
    // Where the path ends once it is whole: its end point and its name stand there, the point landing as the stroke
    // arrives and the name on its words, so neither is carried by the tip or by the picture's glide while the path
    // draws out. The name never stands left of the end of the travellers' heading.
    END = startFor(1) + PATH_LEN,
    nameX = Math.max(
      END + 7 + NAME_GAP,
      END - PATH_LEN + HEAD + measure(travellers) - measure(endName),
    ),
    names = STATION_NAMES(),
    xs = railStations(names, X0 + HEAD + 170, X1 - 60),
    sts = [c.st1, c.st2, c.st3];
  pathLine(
    X0,
    reach,
    PY,
    xs
      .map((x, i) => [x, 28 * ramp(t, sts[i] - 0.15, 0.4)])
      .filter(([x, half]) => half > 0 && x + 28 < reach),
    { alpha: on },
  );
  endPoint(END, PY, drawn, on);
  // Points run along the path from its start once the picture has settled: each stands at its distance from the start,
  // so the path drawing on never moves them. A point leaves by its size before a station that stands on the path and
  // enters again past it.
  flowAlong(
    [
      [X0, PY],
      [reach, PY],
    ],
    flowClock(t),
    6,
    {
      // The dots set off once the picture has stopped gliding: a dot running right on a stage gliding left at more than
      // its own pace would slow to a stand on the screen and run back (the English gate's halt at 162.27 s).
      since: flowClock(Math.max(whole, nameAt - 0.1 + glideTime(room, 0.6))),
      // The path grows, so its dots keep one period whatever its length: 1.6 s, 288 px apart, out of step with the
      // stations' pitch of about 390 px, so the dots never all shrink at the stations at once.
      every: 1.6,
      clear: xs.map((x, i) => [x, PY, 28, ramp(t, sts[i] - 0.15, 0.4)]),
      color: P.ink,
      alpha: on,
    },
  );
  nameText(endName, nameX, PY, {
    align: "left",
    alpha: a * named(t, nameAt),
  });
  // The travellers stand on the path's start, their shoulders and the Agent's foot 8 px over it, from the cut, as their
  // clause begins: English names them there; Chinese names the people on 给人, and the Agent arrives with its name.
  const TX = X0 + HEAD + 30;
  person(TX, PY - 38, { size: 1.3, alpha: a });
  agent(TX + 64, PY - 32, { size: 1.1, alpha: a * (en ? 1 : ramp(t, c.agents - 0.15, 0.4)) });
  growName(t, party, L([c.people, c.agents], [c.pCut + 0.15]), X0 + HEAD, PY - 102, {
    valign: "bottom",
    alpha: a,
    build: true,
  });
  // A station's ring rises as the line gives way under it over 0.4 s, and its glyph on a ramp of its own from 0.2 s
  // later, when the line has left its place: the glyph never stands on the line, and its ink rises as gently as
  // any mark's.
  xs.forEach((x, i) =>
    station(x, PY, i, a * ramp(t, sts[i] - 0.15, 0.4), a * ramp(t, sts[i] + 0.05, 0.35)),
  );
  railNames(names, xs, PY + 28, {
    gap: NAME_GAP,
    alpha: (i) => a * listIn(t, sts, i),
    set: "stations",
  });
  // The three promises, each a ring with its mark and its name, hanging under the path: their markers stand on its
  // centre, the names running right from them, so the list reads as the path's own promise and not as a station's.
  const ps = [c.p1, c.p2, c.p3],
    edge = (X0 + X1) / 2,
    IX = edge,
    rowY = (i) => PY + 185 + PROMISE_PITCH * i;
  ps.forEach((at, i) => {
    const on = a * ramp(t, at - 0.15, 0.4),
      y = rowY(i);
    if (on < 0.01) return;
    dot(IX, y, 22, { color: P.ground, alpha: on });
    ring(IX, y, 22, { color: P.ink, alpha: on, width: 2.5 });
    if (i === 0) check(IX, y + 1, 18, { color: P.ink, alpha: on, width: 3 });
    if (i === 1) text("?", IX, y + 1, 26, { role: "mark", align: "center", alpha: on, bold: true });
    if (i === 2) recoverIcon(IX, y, 11, { color: P.ink, alpha: on });
  });
  ps.forEach((at, i) =>
    nameText(
      L(
        ["原意不丢", "不确定的地方说清楚", "能恢复"],
        ["Meaning is kept", "Uncertainty is stated", "The result can be recovered"],
      )[i],
      IX + 22 + NAME_GAP,
      rowY(i),
      { align: "left", alpha: a * listIn(t, ps, i), set: "promises" },
    ),
  );
  rejectedName(L("多加一层治理", "More governance"), edge, rowY(2) + 1.5 * PROMISE_PITCH, {
    align: "left",
    alpha: a * named(t, c.gov),
    mark: ramp(t, c.notPromise + 0.1, 0.4),
  });
}
export function stageAims(t, a, c) {
  if (a <= 0) return;
  const names = STATION_NAMES(),
    kernelName = L("仅有这个内核", "The kernel alone"),
    // The refused claim breaks before its predicate in English, so no line ends on an auxiliary.
    claim = L(["整条路已经走通"], ["The whole path", "has been delivered"]),
    claimWide = Math.max(...claim.map((v) => measure(v))),
    base = railStations(names, 850, 1390),
    // The rejected name's cross stands 16 px after its words and is 26 px wide.
    docsName = L("它自己的文档", "Its own documents"),
    pathName = L("整条路", "The whole path"),
    left = Math.min(600, 700 - measure(kernelName) / 2),
    open = Math.max(
      1440 + 7 + NAME_GAP + measure(pathName),
      base[2] + measure(names[2]) / 2,
      1186 + measure(docsName) / 2,
    ),
    right = Math.max(open, 1282 + claimWide + 42),
    dx = 960 - (2 * left + open + right) / 4;
  const PY = 430,
    X0 = 600 + dx,
    X1 = 1440 + dx,
    KX = 700 + dx,
    split = 800 + dx,
    xs = base.map((x) => x + dx);
  pathLine(X0, X1, PY, xs, { alpha: a, split });
  dot(X1, PY, 7, { color: P.ink, alpha: a });
  xs.forEach((x, i) => station(x, PY, i, a));
  railNames(names, xs, PY + 28, { gap: NAME_GAP, alpha: () => a, set: "aims stations" });
  nameText(pathName, X1 + 7 + NAME_GAP, PY, { align: "left", alpha: a * named(t, c.aimsCut) });
  nameText(L("设计目标", "Design aim"), xs[1], PY - 28 - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.aims),
  });
  const namesTop = rowNameTop([640 + 46, 590 + 92]);
  // The kernel alone, under the path's start, holding up only that part of it.
  const kernel = a * ramp(t, c.alone - 0.15, 0.4);
  kernelIcon(KX, 640, 46, { alpha: kernel, color: P.ink, turn: 0.12 * voiceTime(t) });
  link(KX, 594, KX, PY + 3, { alpha: kernel, draw: { t, at: c.alone + 0.05 }, end: false });
  nameText(kernelName, KX, namesTop, {
    valign: "top",
    alpha: a * named(t, c.alone),
  });
  // Its own documents, and what they will not claim.
  const docs = a * ramp(t, c.docs - 0.15, 0.4);
  paper(1150 + dx, 590, 72, 92, { alpha: docs, rows: 4 });
  nameText(docsName, 1186 + dx, namesTop, {
    valign: "top",
    alpha: a * named(t, c.docs),
  });
  rejectedName(claim, 1260 + NAME_GAP + dx, 636, {
    align: "left",
    alpha: a * named(t, c.wholePath),
    mark: 1,
  });
}
