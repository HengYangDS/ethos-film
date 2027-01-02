/* 02 Where it is hard: an index of the three difficulties, and under it, while each is told, its illustration. */

import { stageClaims, stageTests } from "./beyond.js";
import { stagePerson, stageRail, stageSummaries, stageWrongGoal } from "./drift.js";
import { stageBranch, stageCheck, stageFork, stagePlatforms } from "./facts.js";
import { stageLedgers } from "./process.js";
import { ctx } from "filmkit/canvas.js";
import { measure, stroke, text } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { L } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { nameText, wrapName } from "../../naming/names.js";
import { FRAME_AXIS, FRAME_CY, P } from "../../palette.js";
import { scenes } from "filmkit/scenes/registry.js";
import { word } from "filmkit/timeline.js";
import { cues } from "../../timing/cues.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
import { glideShare, glideTime } from "../../timing/pauses.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";
import { standStages } from "../../timing/stages.js";
import { inkBox } from "../../framing/standing.js";
/* The index: a rail of three stations under its heading. While a difficulty is introduced the index stands at the
 * centre with large rings (`k` 0); while it is shown the index stands at the top with small rings (`k` 1), and the
 * illustration fills the band below. All three stations stand a ring from the index's first frame, the ones not yet
 * named at the second ink and without their numbers, so that 难处有三个 shows three places before any is filled; a
 * named station is a numbered ring with its name beneath. The rail runs between the rings, never under a number. The
 * heading never travels across the rings: it rises with the rail as it fades from the centre, and as the index lands
 * it fades in as the docked index's kicker, small and muted over the first station, where the index begins, so it
 * reads as the index's heading rather than as a second name stepped beside the first station's. The kicker fades only
 * while the rail moves slowly and overlaps the heading at the centre in both directions, so the heading never goes
 * unread.
 * `ups` are the times the index rises to tell each difficulty and `downs` the times it comes down to introduce the
 * next. `levels` gives each name's ink: the difficulty being told at full ink, the others at the second level.
 * `yielded` is how far the centred heading has given way to the name of the first difficulty told under it. */
const CENTRE_R = 100,
  DOCK_Y = 166,
  DOCK_GAP = 12,
  DOCK_R = 16,
  WRAP = 520,
  RAIL_ROOM = 30,
  HEADING_GAP = 44;
/* The longest way a mark of the index makes between the centre and the dock: the names beneath the stations rise with
 * the rail and close up to it as its rings shrink, so the index's glide is timed by their way, not the rail's. */
const INDEX_WAY = FRAME_CY - DOCK_Y + CENTRE_R - DOCK_R + NAME_GAP - DOCK_GAP,
  KICKER_FROM = 0.6;
const halfName = (v) => Math.max(...wrapName(v, WRAP).map((line) => measure(line))) / 2;
/* The index closes up to the names it shows, standing at the centre and at the dock alike: its pitch is the smallest
 * that keeps every name it shows on one line and clear of its neighbours, so the difficulty being told stands beside
 * the frame's centre instead of at the far left of a rail that runs on over cells of nothing, and the strip opens as
 * the next name joins. The centre stands wider, where the rings are large and the frame holds nothing else. A name
 * may use the rail up to its neighbours' share less the rail's own gap of 30 px (railNames), so a station's share is
 * its name's width and that gap. */
const CENTRE_MIN = 260,
  DOCK_MIN = 120;
/* The least time a name's join takes to open the strip and settle the index on it: at the film's glide pace a join of
 * the docked strip's own way finished in 0.7 s and read 507 px/s at the joining frame (14 December). The second
 * English name's join runs with the descent that follows the same pause, both clocks held by the quiet, and at 1.3 s
 * the two peaks stacked on Meaning drifts: 456 px/s over the film's 450 for 5 frames at 86.90 s (16 December). A join
 * as long as the descent's own glide carries its peak past the descent's, and the stacked speed stays under the pace. */
const JOIN_LEAST = 2.6;
/* The least quiet between a descent's settle and the next rise's set-off, so the index is seen to stop between them
 * rather than to reach one at rest for a frame: under it the two are a stutter, and the descent is left out. */
const DESCENT_ROOM = 0.25;
function pitchOf(shown, names, min, gap) {
  let p = min;
  shown.forEach((v, i) => {
    if (v > 0) p = mix(p, Math.max(p, measure(names[i]) + RAIL_ROOM), v);
  });
  [0, 1].forEach((i) => {
    const pair = shown[i] * shown[i + 1];
    if (pair > 0) p = mix(p, Math.max(p, halfName(names[i]) + halfName(names[i + 1]) + gap), pair);
  });
  return p;
}
function hardIndex(t, { heading, headAt, names, ats, levels, ups, downs, yielded = 0 }) {
  // The index stands centred on the frame wherever it rests, closed up to the names it shows. Every rise and descent
  // goes straight from one place of rest to the next, sideways as it goes: the index comes down to the wider strip of
  // the centre, introducing the difficulty whose name joins it on the way, and rises to the narrow dock. Each is one
  // glide timed by the whole way its names make, so no name moves faster than a glide. The kicker shows while the
  // index is docked: it fades in over the slow end of each rise, from KICKER_FROM of its time, as the heading leaves
  // the centre, and out over the slow start of each descent, as the heading returns there.
  const rest = (n) => ats.map((_, i) => (i < n ? 1 : 0)),
    // The pitch the index stands at with its first `n` stations named, at the centre and at the dock.
    spread = (s) => [
      pitchOf(s, names, CENTRE_MIN, NAME_GAP),
      pitchOf(s, names, DOCK_MIN, DOCK_GAP),
    ],
    othersOf = (g, i) => (i ? g[i - 1] : 0) + (i + 1 < 3 ? g[i + 1] : 0),
    // The row as the drawing gives it: the pitch of the strip, the station under each number, each name's own place (a
    // lone name hangs under the rail's centre), and the lean that stands the row's ink on the frame's centre. The
    // drawing reads it, and so does the way each rise and descent is given, so the two cannot drift apart.
    rowAt = (k, g, veil) => {
      const [centre, dock] = spread(g),
        pitch = mix(centre, dock, k),
        xs = [0, 1, 2].map((i) => FRAME_AXIS + (i - 1) * pitch),
        x = [0, 1, 2].map((i) => mix(FRAME_AXIS, xs[i], clamp(k + othersOf(g, i)))),
        rings = Math.max(
          ...[0, 1, 2].map((i) => mix(CENTRE_R, DOCK_R, k) * veil[i] + Math.abs(i - 1) * pitch),
        ),
        extent = (side) =>
          [0, 1, 2].reduce(
            (at, i) =>
              mix(at, Math.max(at, side * (x[i] - FRAME_AXIS) + halfName(names[i])), clamp(g[i])),
            rings,
          );
      return { pitch, xs, x, lean: (extent(-1) - extent(1)) / 2 };
    },
    // Opening the strip to a joining name and settling the index onto its new centre are one glide, over the way the
    // docked strip's own outer station makes either side of it, so no name is ever drawn wrapped while it joins: a
    // name's room at rest is exactly its own width (the English third name fills 489.9 px of 489.9). On 14 December
    // the third name's join opened the strip and leant the index by a 0.4 s ramp together, which took 原意会走样 to
    // 670 px/s, over the film's 450.
    joining = ats.map((at, i) => {
      // The way is what the drawing gives: every station's place and the row's lean, at the centre and at the dock.
      // Timed by the pitch alone, the lean's shift was left out, and the second English name's join carried Meaning
      // drifts sideways at 452 px/s over the film's 450 (16 December).
      let way = 0;
      [0, 1].forEach((k) => {
        const a = rowAt(k, rest(i), rest(i)),
          b = rowAt(k, rest(i + 1), rest(i + 1));
        [0, 1, 2].forEach(
          (j) => (way = Math.max(way, Math.abs(b.x[j] + b.lean - (a.x[j] + a.lean)))),
        );
      });
      return glideShare(t, at - 0.2 - glideTime(way, JOIN_LEAST), way, JOIN_LEAST);
    }),
    // A name takes ink as its join closes, so the strip is open before the name shows. The join's clock rests in the
    // quiet between thoughts, so a join begun before one carries on after it, and timed by the words alone the name
    // would fade in while its strip was still opening: on 16 December the second English name took ink at 86.5, where
    // the strip stood 312 px wide against the 359 its two names need, and the gate read their boxes as crossing.
    shown = ats.map((at, i) => Math.min(ramp(t, at - 0.15, 0.4), ramp(joining[i], 0.85, 0.15))),
    // The way a mark makes through a rise or a descent: down the height, and sideways by what the drawing gives. Two
    // sideways motions carry it: out along the strip as the lift opens its width, and the lean that shifts the whole
    // row as the strip's pitch grows. They can pull against each other, so the way counts both rather than their net.
    // A rise leaves the centre of the strip it shows and lands on that strip's dock; a descent leaves the dock of the
    // strip a name short and lands on the centre of the strip that name joins, the strip opening under its names as it
    // comes. On 16 December, timed by the strip alone, the first English rise took Meaning drifts out to its station
    // and the first descent carried it beside a strip opening under it: measured from the drawing, 260 px and 268 px
    // across, plus 44 and 39 px of lean.
    across = (n, k) => {
      const r = rowAt(k, rest(n), rest(n));
      return { stand: r.x[0] - FRAME_AXIS, lean: r.lean };
    },
    wayOf = (to, from, k0, k1) => {
      const [a, b, c] = [across(from, k0), across(to, k0), across(to, k1)],
        side =
          Math.abs(b.stand - a.stand) +
          Math.abs(b.lean - a.lean) +
          Math.abs(c.stand - b.stand) +
          Math.abs(c.lean - b.lean);
      return Math.hypot(INDEX_WAY, side);
    };
  let k = 0,
    kicker = 0;
  // A descent sets off on its words, but no later than it needs to have settled before the rise that follows: both
  // shares are added to k, so a rise begun while the descent still runs holds the index at rest for a frame, which the
  // motion gate reads as a stutter. On 16 December the Chinese words left 1.53 s between 第二个 and the rise that
  // follows 本地运行通过了, where the descent takes 1.59 s; it set off 0.16 s early, after the stage's cut.
  const descends = downs.map((at, i) => {
    const way = wayOf(i + 2, i + 1, 1, 0);
    return ups[i + 1] === undefined ? at : Math.min(at, ups[i + 1] - DESCENT_ROOM - glideTime(way));
  });
  ups.forEach((up, i) => {
    const way = wayOf(i + 1, i + 1, 0, 1),
      rise = glideShare(t, up, way);
    k += rise;
    kicker += ramp(t, up + KICKER_FROM * glideTime(way), 0.45);
    if (i >= downs.length) return;
    k -= glideShare(t, descends[i], wayOf(i + 2, i + 1, 1, 0));
    kicker -= ramp(t, descends[i] - 0.05, 0.25);
  });
  k = clamp(k);
  const Y = mix(FRAME_CY, DOCK_Y, k),
    R = mix(CENTRE_R, DOCK_R, k),
    gap = mix(NAME_GAP, DOCK_GAP, k),
    // All three stations stand from the index's first frame, on the heading's words, at the second ink until their
    // difficulty is named and its number and name join.
    appeared = ramp(t, headAt - 0.15, 0.4),
    ink = shown.map((v) => Math.max(appeared, v)),
    reach = ink.map((v) => R * v),
    { xs, x, lean } = rowAt(k, joining, ink);
  // Names hang one gap under the rail, each centred on its station; a lone name hangs under the rail's centre
  // instead, where the frame's lit mass is, as the rail's current item rather than as a label of a station (14
  // December: hung under the first station it was the only weight in an otherwise empty frame, which the picture
  // gate read as 92 px left of centre). A second name brings both back to their stations, where they balance.
  const nameXs = shown.map((v, i) => {
    const others = othersOf(joining, i),
      // A name with a neighbour named keeps inside the pitch between their stations, as the rail's names do; alone,
      // it may use the rail's wrap width, so it stands under the whole rail as its caption.
      room = Math.max(
        mix(
          WRAP,
          Math.min(...xs.filter((_, j) => j !== i).map((station) => Math.abs(xs[i] - station))) -
            RAIL_ROOM,
          clamp(others),
        ),
        // Never narrower than the name itself: the pitch keeps every shown name's room above its width, and this stops
        // a rounding of the pitch from taking a fraction of a pixel and wrapping a name that fits on one line.
        measure(names[i]),
      );
    return { x: x[i], room };
  });
  // The stations stand symmetric about x 960; the names under them are not, since one difficulty is named by a long
  // phrase and another by a short one. The index stands where its ink is: it shifts by half the difference between
  // the furthest its rings and the names it shows reach left of the centre and right of it, so the index stands on
  // the frame's centre whatever the lengths of its names. A name folds into that extent as it is named, so a join
  // never moves the row in one frame. On 14 December the English dock's third name carried the frame's box 88 px
  // right of x 960 and its mass 92 to 95 px, the three names running from 352 to 1744.
  ctx.save();
  ctx.translate(lean, 0);
  stroke(
    () =>
      [0, 1].forEach((i) => {
        ctx.moveTo(xs[i] + reach[i], Y);
        ctx.lineTo(xs[i + 1] - reach[i + 1], Y);
      }),
    // Six pixels: the smallest stroke that lights a second row of the picture gate's cells, so the rail carries the
    // weight across the empty centre that the gate reads as the frame's mass.
    { color: P.line, width: 6, alpha: appeared },
  );
  xs.forEach((x, i) => {
    // A station not yet named stands as a place of the index at a low ink, under the ink the seat check calls firm:
    // 难处有三个 shows three numbered places before any is filled, and no ring waits nameless for its name (14
    // December: the first waited 5 s and the second 57).
    const level = mix(0.58, 1, levels[i]),
      a = mix(0.3 * appeared, ink[i] * level, shown[i]);
    if (a <= 0) return;
    // A width of 3 lights the unnamed station's ring at its 0.3 ink, where 2.5 left it under the picture gate's lit
    // threshold; the three rings span the band while the three parts are named (16 December: 02.1 late covered 7.0%
    // of the band, under its 10%).
    ring(x, Y, R * ink[i], { color: P.ink, alpha: a, width: mix(3, 3.5, levels[i]) });
    // The number stands at full ink from the index's first frame, so 难处有三个 shows three numbered places before any
    // of them is filled. It is text, and the seat check reads only shapes, so a numbered place waiting for its name is
    // no seat; it is also the only ink in the frame those first seconds, where a ring at the unnamed place's ink falls
    // below what the picture gate counts as visible (16 December: the frame read empty for 2.7 s).
    text(String(i + 1), x, Y + 1, mix(30, 18, k), {
      role: "mark",
      align: "center",
      alpha: appeared,
    });
  });
  nameXs.forEach(({ x, room }, i) => {
    nameText(names[i], x, Y + R + gap, {
      width: Math.min(WRAP, room),
      valign: "top",
      align: "center",
      alpha: shown[i] * mix(0.58, 1, levels[i]),
      set: "hard",
    });
  });
  nameText(heading, xs[1], Y - R - HEADING_GAP, {
    valign: "bottom",
    alpha: named(t, headAt) * clamp(1.5 - 2 * k) * (1 - yielded),
  });
  // The kicker stands one gap over the first station's ring, centred on it as the name beneath is, and moves with it.
  nameText(heading, xs[0], Y - R - gap, {
    valign: "bottom",
    size: NOTE,
    color: P.muted,
    alpha: named(t, headAt) * kicker,
  });
  ctx.restore();
}
/* The index centres its own ink (hardIndex's lean: the stations' rings and the names it shows), so these offsets only
 * bias a stage rather than correct a lean of the row. The claims stand 22 px right, which keeps the frame's box at
 * 42–44 px right of x 960 in Chinese and 36 px in English, inside the 50 px still limit (14 December 2026). The
 * summaries, whose request and its names stand at the rail's left under the docked index's first station, stand
 * L(50, 60) px right for the same reason; their box reads +42 px from 69.5 s and 6–10 px in English. The rail before
 * them carries the request and its name at its left and only the delivered document at its right until the stations
 * are named, and English names the delivery last: standing on the centre, the picture gate read its mass 118 px left
 * of x 960 for 1.5 s in English and 89 px in Chinese on 15 December. It stands 40 px right, which the summaries
 * keep. */
const ASIDE = { claims: 22, rail: 40, summaries: L(50, 60) };
scenes["02"] = function (s, t) {
  const c = {};
  const take = (pairs) =>
    cues(s, Object.values(pairs)).forEach((v, i) => (c[Object.keys(pairs)[i]] = v));
  take({
    head: ["难处", "three parts"],
    first: ["第一个", "The first"],
    n1: ["原意会走样", "meaning drifts"],
    pCut: ["一件事", "one person"],
    work: ["一件事", "a piece of work"],
    person: ["一个人", "one person"],
    span: ["从头做到尾", "start to finish"],
    story: ["来龙去脉", "the whole story"],
    rCut: ["一项需求", "a request"],
    delivery: ["交付", "delivery"],
    st1: ["理解", "interpretation"],
    st2: ["转述", "retelling"],
    st3: ["交接", "handoffs"],
    people: ["好几个人", "several people"],
    agents: ["好几个 Agent", "several Agents"],
    sCut: ["每转一手", "At every handoff"],
    orig: ["原话", "the words before it"],
    summary: ["一份总结顶替一次", "a summary takes the place"],
    unwritten: ["没写下来的约束", "never written down"],
    anyConstraint: ["没写下来的约束", "any constraint"],
    gone: ["随之消失", "ends with it"],
    mustNot: ["不能做什么", "what must not be done"],
    benefit: ["本来要带来的效益", "the benefit"],
    gCut: ["需求哪怕", "A specification"],
    wellFormed: ["格式齐全", "complete and well formed"],
    goal: ["目标", "the wrong goal"],
    wrong: ["是错的", "aimed at the wrong goal"],
    second: ["第二个", "The second"],
    n2: ["结论超出了证据", "claims go beyond their evidence"],
    eCut: ["本地运行通过了", "A run that passed"],
    local: ["本地运行通过了", "passed on one machine"],
    everything: ["全部通过", "everything passes"],
    merge: ["代码合并了", "A merge"],
    release: ["已经发布", "a release"],
    releaseName: ["发布", "a release"],
    deploy: ["部署成功了", "a deployment"],
    benefit2: ["实际效益", "actual benefit"],
    ownPart: ["只证明了它自己那一段", "proves only its own part"],
    ownName: ["它自己那一段", "its own part"],
    tCut: ["就连", "Even"],
    allPass: ["测试全过", "all tests pass"],
    written: ["已经写好的那些测试", "the tests someone wrote"],
    enough: ["这些测试是否足够", "whether those tests are enough"],
    third: ["第三个", "The third"],
    // The third difficulty is told from its clause, 是事实 / changes; its name, which keeps its subject, 事实, stands on
    // its own words.
    n3: ["是事实", "changes are made"],
    n3name: ["事实还没看清", "changes are made"],
    bCut: ["两个 Agent", "Two Agents"],
    branch: ["一条分支", "the same branch"],
    memory: ["过时的记忆", "an outdated memory"],
    writes: ["写下去", "writes"],
    otherWork: ["另一个的工作", "the other one's work"],
    overwritten: ["被覆盖了", "overwritten"],
    vCut: ["同一个版本", "The same version"],
    gitlab: ["GitLab", "GitLab"],
    github: ["GitHub", "GitHub"],
    ok: ["一边成功", "succeeds on one"],
    fail: ["一边报错", "reports an error on the other"],
    unclear: ["谁也说不清", "nobody can say"],
    // The error's two meanings are told from the clause that names the error; its name stands on the same words.
    xCut: ["报错的那一边", "The error may mean"],
    xName: ["报错的那一边", "The error"],
    failed: ["失败了", "the push failed"],
    through: ["已经成功", "went through"],
    lost: ["回复没有传回来", "only the reply was lost"],
    aCut: ["直接再试一遍", "Simply trying again"],
    retry: ["再试一遍", "trying again"],
    which: ["分不清是哪一种", "cannot tell which"],
    look: ["去那个平台查看", "looking at that platform"],
    lCut: ["常见的办法", "The usual answer"],
    process: ["加流程", "more process"],
    register: ["登记表", "register"],
    ledger: ["台账", "ledger"],
    copyRule: ["重复的规定", "copy of the same rule"],
    keepUp: ["有人维护", "someone to maintain it"],
    stale: ["就过时", "go stale"],
    fight: ["互相矛盾", "contradict each other"],
    burden: ["新的负担", "a burden of their own"],
  });
  // The index stands at the centre while each difficulty is introduced and at the top while it is shown; it rises and
  // comes down by the film's structural glide over the way its names make. It rises on the last word that begins at
  // least 0.7 s before the words of each illustration's first mark, and no earlier than 0.95 s before them, so it is
  // most of the way up when the stage cuts in on those words and the stage's first name stands on them, while the
  // docked index never stands alone for long; it comes down just after the cut that ends the last, so it never passes
  // through a stage's marks.
  const riseFor = (at) => {
    let start = s.words[0].start;
    for (const w of s.words) {
      if (w.start > at - 0.7) break;
      start = w.start;
    }
    return Math.max(start + 0.05, at - 0.95);
  };
  // A descent waits for the name whose join it would otherwise share: two glides moving the same names at once each
  // stay inside the pace and together pass it (16 December: the third name's join and the descent to introduce it took
  // 原意会走样 to 497 px/s). The join ends a half second before its name takes ink, and the descent times the way of
  // the strip the join leaves open, so it begins there.
  const ups = [c.pCut, c.eCut, c.bCut].map(riseFor),
    downs = [c.second + 0.2, Math.max(c.third + 0.2, c.n3name - 0.1)];
  // The difficulty being told at full ink, the others at the second level; on the first words of the last thought, the
  // usual answer, all three stand at full ink together, the problem whole, while that answer is told.
  // The third name is told last and holds full ink from there: the whole index stands at full ink on the usual
  // answer's first words, so it keeps its ink across that change rather than crossing it (review round 22's
  // EN-R22-03).
  const told = [
    [c.n1, c.n2 - 0.15],
    [c.n2 - 0.15, c.n3 - 0.1],
  ];
  const levels = (t) => [
    ...told.map(([from, to]) =>
      Math.max(
        ramp(t, from - 0.15, 0.4) * (1 - ramp(t, to - 0.15, 0.4)),
        ramp(t, c.lCut - 0.15, 0.4),
      ),
    ),
    ramp(t, c.n3 - 0.1 - 0.15, 0.4),
  ];
  // 02.1's picture is the index under its heading. The next thought names the first station in its first clause, so
  // the heading gives way to that name as it is said, and the picture moves on with the words instead of waiting for
  // the index to rise; the docked index takes the heading back as its kicker. The index stays docked until the second
  // difficulty, so the heading is restored there unseen and the later descents bring it back to the centre as before.
  const yielded = (t) => (t < c.second ? ramp(t, c.n1 - 0.15, 0.4) : 0);
  const index = (t) =>
    hardIndex(t, {
      heading: word("three-parts"),
      headAt: c.head,
      names: [
        word("meaning-drifts"),
        word("claims-go-beyond-their-evidence"),
        word("changes-before-the-facts-are-checked"),
      ],
      ats: [c.n1, c.n2 - 0.15, c.n3name - 0.1],
      levels: levels(t),
      ups,
      downs,
      yielded: yielded(t),
    });
  index(t);
  // Each stage cuts in on the words of its first mark. The ledgers cut in on the words that name their shelf, more
  // process, so the shelf arrives with its name. Each illustration stands under the docked index, which pins the
  // picture's top: its place below is derived from its drawing with the index held (framing/standing.js), so that the
  // index and the illustration together stand on the frame's centre.
  // The summaries keep the request's rail across their cut.
  const stage = (draw, from, to, o = {}) => ({
    at: c[from],
    until: to && c[to],
    draw: (t, a) => draw(t, a, c),
    held: () => [inkBox(() => index((to ? c[to] + STAGE_CUT : s.end) - 0.3))],
    ...o,
  });
  standStages(s, t, {
    person: stage(stagePerson, "pCut", "rCut"),
    rail: stage(stageRail, "rCut", "sCut", { dx: ASIDE.rail }),
    summaries: stage(stageSummaries, "sCut", "gCut", { keeps: "rail", dx: ASIDE.summaries }),
    wrongGoal: stage(stageWrongGoal, "gCut", "second"),
    claims: stage(stageClaims, "eCut", "tCut", { dx: ASIDE.claims }),
    tests: stage(stageTests, "tCut", "third"),
    branch: stage(stageBranch, "bCut", "vCut"),
    platforms: stage(stagePlatforms, "vCut", "xCut"),
    fork: stage(stageFork, "xCut", "aCut"),
    check: stage(stageCheck, "aCut", "process"),
    ledgers: stage(stageLedgers, "process", null),
  });
};
