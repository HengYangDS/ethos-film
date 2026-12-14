/* 02 Where it is hard: an index of the three difficulties, and under it, while each is told, its illustration. */

import { stageClaims, stageTests } from "./beyond.js";
import { stagePerson, stageRail, stageSummaries, stageWrongGoal } from "./drift.js";
import { stageBranch, stageCheck, stageFork, stagePlatforms } from "./facts.js";
import { stageLedgers } from "./process.js";
import { ctx } from "../../canvas.js";
import { fill, measure, ring, stroke, text } from "../../drawing/strokes.js";
import { named } from "../../naming/lists.js";
import { NAME_GAP, NOTE, nameText, wrapName } from "../../naming/names.js";
import { railNames } from "../../naming/placement.js";
import { P } from "../../palette.js";
import { scenes } from "../registry.js";
import { L } from "../../timeline.js";
import { cues } from "../../timing/cues.js";
import { clamp, ease, mix, ramp } from "../../timing/easing.js";
import { glideShare, glideTime } from "../../timing/pauses.js";
import { STAGE_CUT, standStages } from "../../timing/stages.js";
import { inkBox } from "../../framing/standing.js";

/* The index: a rail of three stations under its heading. While a difficulty is introduced the index stands at the
 * centre with large rings (`k` 0); while it is shown the index stands at the top with small rings (`k` 1), and the
 * illustration fills the band below. A station stays a plain point until its difficulty is named, the points of the
 * unnamed ones one fill under the heading's name, within the reach of a name above its row; a named station is a
 * numbered ring with its name beneath. The rail runs between the stations, never under a number. The heading never
 * travels across the rings: it rises with the rail as it fades from the centre, and as the index lands it fades in as
 * the docked index's kicker, small and muted over the first station, where the index begins, so it reads as the
 * index's heading rather than as a second name stepped beside the first station's. The kicker fades only while the
 * rail moves slowly and overlaps the heading at the centre in both directions, so the heading never goes unread.
 * `ups` are the times the index rises to tell each difficulty and `downs` the times it comes down to introduce the
 * next. `levels` gives each name's ink: the difficulty being told at full ink, the others at the second level.
 * `yielded` is how far the centred heading has given way to the name of the first difficulty told under it. */
const INDEX_XS = [420, 960, 1500],
  CENTRE_POINT = 12,
  CENTRE_R = 54,
  DOCK_Y = 166,
  DOCK_GAP = 12,
  DOCK_POINT = 6,
  DOCK_R = 16,
  WRAP = 520;
/* The longest way a mark of the index makes between the centre and the dock: the names beneath the stations rise with
 * the rail and close up to it as its rings shrink, so the index's glide is timed by their way, not the rail's. */
const INDEX_WAY = 540 - DOCK_Y + CENTRE_R - DOCK_R + NAME_GAP - DOCK_GAP,
  KICKER_FROM = 0.6;
const halfName = (v) => Math.max(...wrapName(v, WRAP).map((line) => measure(line))) / 2;
/* How far the index stands off the frame's centre while its first `n` stations are named, so that it is balanced on
 * what it shows: by half the difference of its reaches past its first and last stations. A named station reaches as
 * far as its name or ring and an unnamed one as its point; over the first station of the docked index stands the
 * kicker, while the centred index's heading stands over the middle station, inside the rail. */
function offCentre(heading, names, n, docked) {
  const [ring, point] = docked ? [DOCK_R, DOCK_POINT] : [CENTRE_R, CENTRE_POINT],
    [first, last] = [0, 2].map((i) => (i < n ? Math.max(ring, halfName(names[i])) : point));
  return ((docked ? Math.max(first, measure(heading, NOTE) / 2) : first) - last) / 2;
}
function hardIndex(t, { heading, headAt, names, ats, levels, ups, downs, yielded = 0 }) {
  // The index is balanced on what it shows wherever it rests. The first difficulty is named while the index rests at
  // the centre, and its name moves the whole index aside as one, gliding from just after its words. Every rise and
  // descent then goes straight from one place of rest to the next, sideways as it goes: the index comes down to the
  // place where it stands balanced with the difficulty it comes down to introduce, whose name joins it on the way, and
  // rises to the place where the docked index is balanced. Each is one glide timed by the whole way its names make,
  // so no name moves faster than a glide, where a rise timed by the rail's way and a re-centring on the incoming
  // name's words moved the names by both at once. The kicker shows while the index is docked: it fades in over the
  // slow end of each rise, from KICKER_FROM of its time, as the heading leaves the centre, and out over the slow start
  // of each descent, as the heading returns there.
  const off = (n, docked) => offCentre(heading, names, n, docked);
  let aside = off(1, false) * glideShare(t, ats[0] + 0.05, off(1, false), 0.7),
    place = off(1, false),
    k = 0,
    kicker = 0;
  ups.forEach((up, i) => {
    const way = Math.hypot(INDEX_WAY, off(i + 1, true) - place),
      rise = glideShare(t, up, way);
    place = off(i + 1, true);
    aside = mix(aside, place, rise);
    k += rise;
    kicker += ramp(t, up + KICKER_FROM * glideTime(way), 0.45);
    if (i >= downs.length) return;
    const back = Math.hypot(INDEX_WAY, off(i + 2, false) - place),
      fall = glideShare(t, downs[i], back);
    place = off(i + 2, false);
    aside = mix(aside, place, fall);
    k -= fall;
    kicker -= ramp(t, downs[i] - 0.05, 0.25);
  });
  k = clamp(k);
  const Y = mix(540, DOCK_Y, k),
    R = mix(CENTRE_R, DOCK_R, k),
    pointR = mix(CENTRE_POINT, DOCK_POINT, k),
    gap = mix(NAME_GAP, DOCK_GAP, k),
    shown = ats.map((at) => ramp(t, at - 0.15, 0.4)),
    reach = shown.map((v) => Math.max(pointR * (1 - v), R * v)),
    xs = INDEX_XS.map((x) => x + aside);
  stroke(
    () =>
      [0, 1].forEach((i) => {
        ctx.moveTo(xs[i] + reach[i], Y);
        ctx.lineTo(xs[i + 1] - reach[i + 1], Y);
      }),
    { color: P.line, width: 2.5 },
  );
  // The points of the stations not yet named: one fill, so they read as one mark with the rail. A point shrinks away
  // over the first half of its station ring's growth in its place, before the station's number joins the ring.
  fill(
    () =>
      xs.forEach((x, i) => {
        const r = pointR * (1 - ease(shown[i] / 0.45));
        if (r < 0.3) return;
        ctx.moveTo(x + r, Y);
        ctx.arc(x, Y, r, 0, Math.PI * 2);
      }),
    { color: P.ink },
  );
  xs.forEach((x, i) => {
    if (shown[i] <= 0) return;
    ring(x, Y, R * shown[i], { color: P.ink, alpha: shown[i], width: mix(2.5, 3.5, levels[i]) });
    text(String(i + 1), x, Y + 1, mix(30, 18, k), {
      role: "mark",
      align: "center",
      // The number joins by its short fade from just after the station's point has shrunk away (0.03 s after its
      // words), so it never stands over the point and never takes firm ink at once.
      alpha: ramp(t, ats[i] + 0.04, 0.4) * mix(0.58, 1, levels[i]),
    });
  });
  railNames(names, xs, Y + R, {
    gap,
    wrap: WRAP,
    alpha: (i) => named(t, ats[i]) * mix(0.58, 1, levels[i]),
    set: "hard",
  });
  nameText(heading, xs[1], Y - 98, {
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
}

/* The claims lean a little left (the English mass stood 143 px left of x 960 on the picture gate's mass samples of 13
 * December 2026, the Chinese up to 207 px on 14 December, while the index's first station stands named at the left)
 * and stand 35 px right as a whole. The summaries, whose request
 * and its names stand at the rail's left under the docked index's first station, lean left by up to 136 px (Chinese)
 * and 148 px (English) and stand 50 and 60 px right, as far as their box allows (14 December). */
const ASIDE = { claims: 35, summaries: L(50, 60) };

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
  const ups = [c.pCut, c.eCut, c.bCut].map(riseFor),
    downs = [c.second + 0.2, c.third + 0.2];
  // The difficulty being told at full ink, the others at the second level; on the first words of the last thought, the
  // usual answer, all three stand at full ink together, the problem whole, while that answer is told.
  const told = [
    [c.n1, c.n2 - 0.15],
    [c.n2 - 0.15, c.n3 - 0.1],
    [c.n3 - 0.1, c.lCut],
  ];
  const levels = (t) =>
    told.map(([from, to]) =>
      Math.max(
        ramp(t, from - 0.15, 0.4) * (1 - ramp(t, to - 0.15, 0.4)),
        ramp(t, c.lCut - 0.15, 0.4),
      ),
    );
  // 02.1's picture is the index under its heading. The next thought names the first station in its first clause, so
  // the heading gives way to that name as it is said, and the picture moves on with the words instead of waiting for
  // the index to rise; the docked index takes the heading back as its kicker. The index stays docked until the second
  // difficulty, so the heading is restored there unseen and the later descents bring it back to the centre as before.
  const yielded = (t) => (t < c.second ? ramp(t, c.n1 - 0.15, 0.4) : 0);
  const index = (t) =>
    hardIndex(t, {
      heading: L("难处", "Three parts"),
      headAt: c.head,
      names: L(
        ["原意会走样", "结论超出了证据", "事实还没看清，就先动了手"],
        [
          "Meaning drifts",
          "Claims go beyond their evidence",
          "Changes before the facts are checked",
        ],
      ),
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
    rail: stage(stageRail, "rCut", "sCut"),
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
