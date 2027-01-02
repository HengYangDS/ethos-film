/* 03.1, 03.2 and 03.8: ETHOS's name and the different path it takes, the reliable path it offers people and
 * interchangeable Agents with its three promises, and, last, that path again as a design aim the kernel alone does not
 * prove. */

import { datumMark } from "../claim.js";
import { en, L } from "../../edition.js";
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
import { FRAME_AXIS, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { ease, mix, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { drawShare, drawTime, glideShare, glideTime } from "../../timing/pauses.js";
/* The point at a path's end. It stands where the stroke will end and lands as the stroke arrives, growing to its size
 * over the last tenth of the drawing as a link's point does: carried on the stroke's tip it moved at the tip's pace,
 * which only a tip may (768 px/s in 03.1, 744 in the English 03.2). */
/* The path's stations are rings of STATION_R; the path's end point grows to END_R. */
const STATION_R = 28,
  END_R = 7;
const endPoint = (x, y, drawn, alpha) => {
  const r = END_R * ease((drawn - 0.9) / 0.1);
  if (r > 0.3) dot(x, y, r, { color: P.ink, alpha });
};
/* A path from x0 to x1 at y, in pieces that leave the rings of the stations at `gaps` clear, so no line runs under a
 * station's glyph; `dash` draws it dashed from `split` on. A gap is a station's x, clear by the ring's 28 px either
 * side, or [x, half] while its station arrives: the line gives way from the station's centre as the ring's ink rises,
 * so no stretch of it leaves within a frame (zh-R20-02). */
function pathLine(x0, x1, y, gaps, { alpha = 1, split = Infinity } = {}) {
  const ends = [
      x0,
      ...gaps.flatMap((g) => [
        [g].flat()[0] - ([g].flat()[1] ?? STATION_R),
        [g].flat()[0] + ([g].flat()[1] ?? STATION_R),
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
/* The path's three stations: a problem, a repository, real use, each a ring with its glyph. */
const STATION_NAMES = () => [word("a-problem"), word("a-repository"), word("in-use")];
/* The height of 03.1's path: it stands low enough that its name keeps clear of the last initial's word. */
const NAME_PATH_Y = () => 600;
/* `glyph` is the glyph's own ink where it arrives later than its ring. */
function station(x, y, i, alpha, glyph = alpha) {
  if (alpha < 0.01) return;
  dot(x, y, STATION_R, { color: P.ground, alpha });
  ring(x, y, STATION_R, { color: P.ink, alpha, width: 2.5 });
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
/* 03.1 ETHOS takes a different path: the chapter opens on the first word with the name and its five initials, five
 * rings drawn as one mark; the path draws out on its words from the datum, the claim's point, and is named at its end.
 * Each initial lights on the words it stands for and its word stands under it as it is said: in Chinese the words of
 * the meaning, said in another order than the letters', so the list builds in the order it is spoken. The path runs
 * centred under the letters, from the gap after the first to the gap before the last, and its name hangs past its end,
 * so the picture stays centred with it; it stands low enough that that name keeps clear of the last initial's word. */
const NAME = { Y: 350, LY: 430, LR: 40, PITCH: 215, HALO: 8, DATUM_R: 14 };
export function stageName(s, t, a, c) {
  if (a <= 0) return;
  // The chapter opens on the first word: the name and its five initials, one mark of rings, stand together.
  const g = a,
    open = g * ramp(t, c.first - 0.4, 0.4),
    // The pitch leaves the English words 1.7 times their size or more between neighbours: at 200 px "Human-Agent" stood
    // 36 px from "Operational" and "Evidence-grounded" 43 px from "Trust".
    xs = [-2, -1, 0, 1, 2].map((k) => FRAME_AXIS + k * NAME.PITCH),
    LY = NAME.LY,
    LR = NAME.LR,
    Y = NAME_PATH_Y(),
    X0 = (xs[0] + xs[1]) / 2,
    X1 = (xs[3] + xs[4]) / 2,
    lights = [c.w1, c.w2, c.w3, c.w4, c.w5];
  nameText("ETHOS", FRAME_AXIS, NAME.Y, { alpha: g * named(t, c.first - 0.25) });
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
    ring(xs[i], LY, LR + NAME.HALO, { color: P.ink, alpha: open * lit * 0.6, width: 3 });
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
  const drawn = drawShare(t, c.otherPath - 0.2, X1 - X0 - NAME.DATUM_R, 0.9),
    reach = mix(X0 + NAME.DATUM_R, X1, drawn),
    on = a * ramp(t, c.otherPath - 0.15, 0.4);
  datumMark(X0, Y, NAME.DATUM_R, on);
  line(X0 + NAME.DATUM_R, Y, reach, Y, { color: P.ink, alpha: on, width: 3 });
  endPoint(X1, Y, drawn, on);
  // Once it is drawn, points run along it.
  flowAlong(
    [
      [X0 + NAME.DATUM_R, Y],
      [X1, Y],
    ],
    flowClock(t),
    6,
    { upto: drawn, color: P.ink, alpha: on },
  );
  nameText(word("a-different-path"), X1 + END_R + NAME_GAP, Y, {
    align: "left",
    alpha: a * named(t, c.otherPath),
  });
  const spoken = [...lights].sort((p, q) => p - q);
  railNames(
    [
      word("evidence-grounded"),
      word("trust"),
      word("human-agent"),
      word("operational"),
      word("stewardship"),
    ],
    xs,
    LY + LR,
    {
      gap: NAME_GAP,
      alpha: (i) => a * listIn(t, spoken, spoken.indexOf(lights[i])),
      set: "initials",
    },
  );
}
/* 03.2 One reliable path for people and interchangeable Agents: the travellers from the cut, standing a little way in
 * from the path's start, clear of its first station, and named as they are said; the path draws out from under them to
 * its end as the stage opens, as 03.1's path drew out, its name standing at that end on its words, and its three
 * stations arrive on their words. On the words that say it promises three things the path rises and the promises build
 * under it, each with its mark; more governance stands under them, refused. Each state stands centred on what it shows:
 * the travellers alone, by what of their heading stands; then the path draws out under them, and once its end passes
 * the heading's end the picture glides left as it moves right, so the travellers and the path, with the name at its end
 * once it is said, stand centred together throughout. The travellers' heading starts on the person's left edge. The
 * promises hang from the path itself, their markers' column on its centre with their names running right, so the list
 * reads as the path's own promise and not as any station's heading, and the picture's ink stays on the content's
 * centre as the list builds; the refusal shares that column, one and a half pitches after the last promise, so it reads
 * as set apart from the list rather than as a fourth promise. The path stands PATH_RISE px under its last place from
 * the cut and rises that far on the promises' words: its travellers, its name and its stations are named by then, and
 * from the place where they alone are centred they rose 183 px while the voice spoke (zh-R19-04). It cannot stand at
 * one height throughout: under the promises the path must stand at 380 for the refusal to keep 96 px above the
 * caption, and there the path alone would stand 156 px above the content's centre line for the 11 s before the
 * promises, past the 8% a thought's late instant allows. From PATH_RISE under it the path alone stands 66 px above
 * that line, within the limit, and the rise is under 100 px. */
/* 03.2's path: PATH_LEN long, its three stations at HEAD in from the start and STATION_INSET inside its end, the
 * travellers at TRAVELLER_DX in from the start, their heading HEADING_DY over it, the promises PROMISE_Y under it at
 * PROMISE_PITCH, and the refusal one and a half pitches after them. */
const PATH_LEN = 1080,
  PROMISE_PITCH = 80,
  PATH_Y = 380,
  PATH_RISE = 90,
  HEAD = 280,
  SHIFT = 0,
  STATION_INSET = 60,
  STATION_FIRST = 170,
  TRAVELLER_DX = 30,
  PERSON_DY = 38,
  AGENT_DX = 64,
  AGENT_DY = 32,
  HEADING_DY = 102,
  HEADING_MIN = 60,
  PROMISE_Y = 185,
  PROMISE_R = 22,
  REFUSAL_PITCH = 1.5;
/* The larger of two reaches, joined over about `s` px so that a picture centred on it never sets off at speed when
 * one reach passes the other. */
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
    endName = word("one-reliable-path"),
    // The travellers' heading: Chinese builds it as the voice names them, the people and then the Agents with them;
    // English names them in one phrase as the stage opens.
    party = en
      ? [word("people-and-interchangeable-agents")]
      : [word("people"), word("and-interchangeable-agents")],
    travellers = party.join(""),
    // While the Chinese heading names only the people, the person ends what stands, 70 px right of the path's start;
    // the Agent arrives with its name, and the picture glides to the whole heading as they join it.
    alone = Math.max(HEADING_MIN, measure(party[0])),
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
    startFor = (share) =>
      FRAME_AXIS +
      SHIFT -
      softMax(HEAD + heading, PATH_LEN * share + END_R + 2 * room * named2) / 2,
    X0 = startFor(drawn),
    PY = mix(PATH_Y + PATH_RISE, PATH_Y, glideShare(t, c.three + 0.05, PATH_RISE, 0.7)),
    X1 = X0 + PATH_LEN,
    reach = mix(X0, X1, drawn),
    // Where the path ends once it is whole: its end point and its name stand there, the point landing as the stroke
    // arrives and the name on its words, so neither is carried by the tip or by the picture's glide while the path
    // draws out. The name never stands left of the end of the travellers' heading.
    END = startFor(1) + PATH_LEN,
    nameX = Math.max(
      END + END_R + NAME_GAP,
      END - PATH_LEN + HEAD + measure(travellers) - measure(endName),
    ),
    names = STATION_NAMES(),
    xs = railStations(names, X0 + HEAD + STATION_FIRST, X1 - STATION_INSET),
    sts = [c.st1, c.st2, c.st3];
  pathLine(
    X0,
    reach,
    PY,
    xs
      .map((x, i) => [x, STATION_R * ramp(t, sts[i] - 0.15, 0.4)])
      .filter(([x, half]) => half > 0 && x + STATION_R < reach),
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
      clear: xs.map((x, i) => [x, PY, STATION_R, ramp(t, sts[i] - 0.15, 0.4)]),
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
  const TX = X0 + HEAD + TRAVELLER_DX;
  person(TX, PY - PERSON_DY, { size: 1.3, alpha: a });
  agent(TX + AGENT_DX, PY - AGENT_DY, {
    size: 1.1,
    alpha: a * (en ? 1 : ramp(t, c.agents - 0.15, 0.4)),
  });
  growName(t, party, L([c.people, c.agents], [c.pCut + 0.15]), X0 + HEAD, PY - HEADING_DY, {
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
  railNames(names, xs, PY + STATION_R, {
    gap: NAME_GAP,
    alpha: (i) => a * listIn(t, sts, i),
    set: "stations",
  });
  // The three promises, each a ring with its mark and its name, hanging under the path: their markers stand on its
  // centre, the names running right from them, so the list reads as the path's own promise and not as a station's.
  const ps = [c.p1, c.p2, c.p3],
    edge = (X0 + X1) / 2,
    IX = edge,
    rowY = (i) => PY + PROMISE_Y + PROMISE_PITCH * i;
  ps.forEach((at, i) => {
    const on = a * ramp(t, at - 0.15, 0.4),
      y = rowY(i);
    if (on < 0.01) return;
    dot(IX, y, PROMISE_R, { color: P.ground, alpha: on });
    ring(IX, y, PROMISE_R, { color: P.ink, alpha: on, width: 2.5 });
    if (i === 0) check(IX, y + 1, 18, { color: P.ink, alpha: on, width: 3 });
    if (i === 1) text("?", IX, y + 1, 26, { role: "mark", align: "center", alpha: on, bold: true });
    if (i === 2) recoverIcon(IX, y, 11, { color: P.ink, alpha: on });
  });
  ps.forEach((at, i) =>
    nameText(
      [word("meaning-is-kept"), word("uncertainty-is-stated"), word("the-result-can-be-recovered")][
        i
      ],
      IX + PROMISE_R + NAME_GAP,
      rowY(i),
      { align: "left", alpha: a * listIn(t, ps, i), set: "promises" },
    ),
  );
  rejectedName(word("more-governance"), edge, rowY(2) + REFUSAL_PITCH * PROMISE_PITCH, {
    align: "left",
    alpha: a * named(t, c.gov),
    mark: ramp(t, c.notPromise + 0.1, 0.4),
  });
}
/* 03.8 The design aim: the path with its stations, named the whole path at its end as 03.2 names it, its stretch beyond
 * the kernel dashed and named as an aim; the kernel holds up only the path's start, and ETHOS's own documents say the
 * kernel alone does not prove the whole path has been delivered: that claim, with its subject, stands refused beside
 * them, named on its words and carrying its cross from its first frame, since the voice refuses it before it names it.
 * The stations stand centred on the dashed stretch, 50 px inside its ends, and the aim is named over the middle one,
 * the stretch's centre; the solid start is centred on the kernel. The kernel's and the documents' names stand on one
 * baseline, under the taller of the two. The path, its stations and its name stand from the thought's first words, the
 * whole path, so the repositories of 03.7 never hold into the thought (EN-R16-06); the aim, the documents and the
 * kernel join on their words, and the refused claim at its end. The picture stands midway between where the path with
 * its name and the finished picture are centred: neither stands more than half their difference off the centre. */
/* 03.8's picture: the path from X0 to X1 at PY, the kernel at KX, the stretch beyond SPLIT dashed, its documents at
 * DOCS_X (DOCS_W by DOCS_H), the refused claim at CLAIM_X (CLAIM_Y), and the stations STATION_FIRST and STATION_INSET
 * inside the path's ends. */
const AIMS = {
    PY: 430,
    X0: 600,
    X1: 1440,
    KX: 700,
    SPLIT: 800,
    KERNEL_Y: 640,
    KERNEL_R: 46,
    DOCS_X: 1150,
    DOCS_Y: 590,
    DOCS_W: 72,
    DOCS_H: 92,
    CLAIM_X: 1260,
    CLAIM_Y: 636,
    CLAIM_REACH: 1282,
    CLAIM_MARK: 42,
    STATION_INSET: 50,
  },
  AIMS_STATIONS = [AIMS.SPLIT + AIMS.STATION_INSET, AIMS.X1 - AIMS.STATION_INSET];
export function stageAims(t, a, c) {
  if (a <= 0) return;
  const names = STATION_NAMES(),
    kernelName = word("the-kernel-alone"),
    // The refused claim breaks before its predicate in English, so no line ends on an auxiliary.
    claim = en
      ? [word("the-whole-path"), word("has-been-delivered")]
      : [word("the-whole-path-delivered")],
    claimWide = Math.max(...claim.map((v) => measure(v))),
    base = railStations(names, ...AIMS_STATIONS),
    // The rejected name's cross stands 16 px after its words and is 26 px wide.
    docsName = word("its-own-documents"),
    pathName = word("the-whole-path-2"),
    left = Math.min(AIMS.X0, AIMS.KX - measure(kernelName) / 2),
    open = Math.max(
      AIMS.X1 + END_R + NAME_GAP + measure(pathName),
      base[2] + measure(names[2]) / 2,
      AIMS.DOCS_X + AIMS.DOCS_W / 2 + measure(docsName) / 2,
    ),
    right = Math.max(open, AIMS.CLAIM_REACH + claimWide + AIMS.CLAIM_MARK),
    dx = FRAME_AXIS - (2 * left + open + right) / 4;
  const PY = AIMS.PY,
    X0 = AIMS.X0 + dx,
    X1 = AIMS.X1 + dx,
    KX = AIMS.KX + dx,
    split = AIMS.SPLIT + dx,
    xs = base.map((x) => x + dx);
  pathLine(X0, X1, PY, xs, { alpha: a, split });
  dot(X1, PY, END_R, { color: P.ink, alpha: a });
  xs.forEach((x, i) => station(x, PY, i, a));
  railNames(names, xs, PY + STATION_R, { gap: NAME_GAP, alpha: () => a, set: "aims stations" });
  nameText(pathName, X1 + END_R + NAME_GAP, PY, { align: "left", alpha: a * named(t, c.aimsCut) });
  nameText(word("design-aim"), xs[1], PY - STATION_R - NAME_GAP, {
    valign: "bottom",
    alpha: a * named(t, c.aims),
  });
  const namesTop = rowNameTop([AIMS.KERNEL_Y + AIMS.KERNEL_R, AIMS.DOCS_Y + AIMS.DOCS_H]);
  // The kernel alone, under the path's start, holding up only that part of it.
  const kernel = a * ramp(t, c.alone - 0.15, 0.4);
  kernelIcon(KX, AIMS.KERNEL_Y, AIMS.KERNEL_R, {
    alpha: kernel,
    color: P.ink,
    turn: 0.12 * voiceTime(t),
  });
  link(KX, AIMS.KERNEL_Y - AIMS.KERNEL_R, KX, PY + 3, {
    alpha: kernel,
    draw: { t, at: c.alone + 0.05 },
    end: false,
  });
  nameText(kernelName, KX, namesTop, {
    valign: "top",
    alpha: a * named(t, c.alone),
  });
  // Its own documents, and what they will not claim.
  const docs = a * ramp(t, c.docs - 0.15, 0.4);
  paper(AIMS.DOCS_X + dx, AIMS.DOCS_Y, AIMS.DOCS_W, AIMS.DOCS_H, { alpha: docs, rows: 4 });
  nameText(docsName, AIMS.DOCS_X + AIMS.DOCS_W / 2 + dx, namesTop, {
    valign: "top",
    alpha: a * named(t, c.docs),
  });
  rejectedName(claim, AIMS.CLAIM_X + NAME_GAP + dx, AIMS.CLAIM_Y, {
    align: "left",
    alpha: a * named(t, c.wholePath),
    mark: 1,
  });
}
