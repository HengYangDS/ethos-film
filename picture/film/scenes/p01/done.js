/* 01 "Done": an Agent hands back one sentence, the sentence leaves four questions open, the work is now done by
 * interchangeable Agents, and the two usual answers to such a sentence both fail; ETHOS is built for that. The opening
 * quiet shows the title signature, as the first edition's opening did, and hands the picture to the Agent in one cut
 * just before the first word. */

import { CLAIM_H, claimPanel, claimWidth } from "../claim.js";
import { ctx } from "filmkit/canvas.js";
import { rounded } from "filmkit/drawing/links.js";
import { FLOW_EVERY, flowAlong, flowClock, link, sharedRun } from "../../drawing/links.js";
import {
  box,
  dot,
  fill,
  labelSize,
  lengthOf,
  line,
  measure,
  stroke,
} from "filmkit/drawing/strokes.js";
import { drawnShare, path, ring } from "../../drawing/strokes.js";
import { agent, agentRow, check, die, documentIcon, person } from "../../drawing/symbols.js";
import { commitDot, recoverIcon, repoIcon } from "../../drawing/workspace.js";
import { en, L } from "../../edition.js";
import { illustrative } from "../../framing/chapters.js";
import { shifted, standing } from "../../framing/standing.js";
import { titleSignature } from "../../framing/titles.js";
import { named } from "filmkit/naming/lists.js";
import { beats, listIn, listLevel, speaking } from "../../naming/lists.js";
import { NAME_GAP, NOTE, TERM_STACK } from "filmkit/naming/names.js";
import { growName, nameText, wrapName } from "../../naming/names.js";
import { railStations, rowNameTop } from "../../naming/placement.js";
import { FRAME_AXIS, LABEL, P } from "../../palette.js";
import { scenes } from "filmkit/scenes/registry.js";
import { word } from "filmkit/timeline.js";
import { cue, cues } from "../../timing/cues.js";
import { clamp, ease, mix, ramp, soon } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { glideShare } from "../../timing/pauses.js";
import { stageIn, stageOut } from "filmkit/timing/stages.js";
/* 01's geometry. Stage 1: the Agent stands on the frame's axis, steps AGENT.STEP px left of the claim panel at
 * CLAIM.X to hand its sentence over, and the four questions stand on a rail at QUESTION.Y, QUESTION.HALF either side
 * of the axis. Stage 4: three Agents at ROW.PITCH from ROW.X0 beside the repository at REPO.X, the session frame
 * SESSION_HALF either side of the Agent at work. Stage 4's lines: both start at LINE.X0 on LINE.Y, the writing line
 * climbing CLIMB.BASE and steepening by CLIMB.STEEPEN, the relying line flat, their names at their end. Stages 5-6:
 * the sentence stands at SENTENCE_Y, the listener below it at LISTENER.Y, rising LISTENER.LIFT as the fork draws, its
 * two ways forking WAY.HALF either side of the axis to WAY.Y, each cost's mark MARK.GAP under its link, and the
 * checks grid CHECKS_LIFT above the gamble's die. */
const AGENT = { STEP: 320, R: 33, AY0: 560, AY1: 640 },
  CLAIM = { X: 995, Y: 360 },
  QUESTION = { Y: 620, HALF: 540 },
  GRID_STEP = 46,
  ROW = { X0: 560, PITCH: 160, Y: 500 },
  SESSION_HALF = 48,
  REPO = { X: 1330, W: 260, H: 200, ROW_DX: 70, ROW_Y: 30, ROW_PITCH: 30, ROW_W: 170 },
  LINE = { X0: 340, X1: 1300, Y: 610, DOT_R: 7, STEP: 12, WRAP: 300 },
  CLIMB = { BASE: 120, STEEPEN: 160, DRIFT: 6 },
  SENTENCE_Y = 300,
  ETHOS = { Y: 620, NAME_DY: 18 },
  LISTENER = { Y: 450, LIFT: 170, GAP: 44, NAME_DX: 34, NAME_DY: 12, FOOT: 42 },
  WAY = { HALF: 340, FORK_MID_Y: 525, Y: 565 },
  COST_LINK_GAP = 14,
  MARK = { GAP: 62, CLEARANCE: 42 },
  CHECKS_LIFT = 16;
/* An orthogonal route as link() draws it, for a flow that runs along it in the scene's own colour and size. */
const route = (corners) => rounded(corners, 14);
/* Checks that multiply with the Agents: `n` columns of a small Agent over the check it must redo, drawn as one mark of
 * outlines, one of cores and one of checks, so the grid reads as one growing mark. The row stands centred on x for its
 * `n` columns as n grows, so it re-centres continuously, and the column arriving at its open end grows in by its size,
 * easing in and out over the step of n that brings it. Grown in step with n, a column could be caught a third grown in
 * the first frame that draws it: in Chinese the sixth Agent's 9 px outline appeared whole within one frame, a pop at
 * full ink (filmkit 0.21). */
function checksGrid(x, y, n, { alpha = 1, step = GRID_STEP } = {}) {
  if (alpha < 0.01) return;
  const cols = Array.from({ length: Math.ceil(n - 1e-6) }, (_, i) => [
      x + (i - (n - 1) / 2) * step,
      ease(clamp(n - i)),
    ]),
    r = 22 * 0.55,
    c = 4.5 * 0.55;
  stroke(
    () =>
      cols.forEach(([cx, k]) => {
        ctx.moveTo(cx, y - r * k);
        ctx.lineTo(cx + r * k, y);
        ctx.lineTo(cx, y + r * k);
        ctx.lineTo(cx - r * k, y);
        ctx.closePath();
      }),
    { color: P.ink, alpha, width: 2.5 },
  );
  fill(
    () =>
      cols.forEach(([cx, k]) => {
        ctx.moveTo(cx + c * k, y);
        ctx.arc(cx, y, c * k, 0, Math.PI * 2);
      }),
    { color: P.ink, alpha },
  );
  stroke(
    () =>
      cols.forEach(([cx, k]) => {
        ctx.moveTo(cx - 7 * k, y + 37.5 + 0.5 * k);
        ctx.lineTo(cx - 2 * k, y + 37.5 + 5.5 * k);
        ctx.lineTo(cx + 8 * k, y + 37.5 - 5.5 * k);
      }),
    { color: P.ink, alpha, width: 2.5 },
  );
}
/* Two stages lean to one side while they wait for their last part, and stand aside toward the centre for that time, as
 * a waiting stage does in ddwg-film (scenes/f07/six.js): the claim and its first questions, whose mass stood 101 to 127
 * px left of x 960 until the last question came, stand ASIDE.claim px right and glide back on its words; the two lines,
 * whose mass stood 102 to 111 px right once the second was drawn, glide ASIDE.lines px left as it draws, in Chinese as
 * its name is said, once the first line's name has risen into place, so that rise stays its own length. A shift of 25
 * to 40 px cleared each in both editions on the picture gate's mass samples of 13 December 2026; the questions spread
 * by their whole widths since 14 December, and the Chinese claim's mass then stood 115 px left with the claim 32 px
 * aside and its box 13 px right of x 960, so it stands 60 px aside (preview of 14 December). Held for the whole stage,
 * it took the finished claim's box and the first line's past the reviewers' 50 px, so each stands aside only while its
 * mass leans. */
const ASIDE = { claim: 60, lines: 32 };
/* The opening quiet: the title signature stands until one cut hands the picture to the Agent. It is drawn outside the
 * scene (playback.js), as the cover and the credits are, so that a check that weighs the scene's marks does not weigh
 * it, as ddwg-film draws its own (scenes/f01/scene.js). */
const titleCut = (s) => s.words[0].start - 0.12;
scenes["01"] = function (s, t) {
  if (t < titleCut(s)) return;
  const first = s.words[0].start;
  const [hand, done, pass, landed, much] = cues(s, [
    ["交回来", "hands back"],
    ["做完了", "Done"],
    ["测试全过", "All tests pass"],
    ["全过", "pass"],
    ["说明了多少", "How much"],
  ]);
  const opens = cue(s, "它说的是", "Which commit"),
    qs = cues(s, [
      ["哪一次提交", "Which commit"],
      ["哪些测试", "Which tests ran"],
      ["是否就是提需求的人真正要的", "really asked for"],
      ["能否恢复原样", "can the result be recovered"],
    ]);
  // Chinese says the Agents before the code they change and what makes them interchangeable last. The stage cuts in on
  // 越来越多, the clause's first words, with the Agents and the repository, and the Agents' name, the concept's
  // rendering, builds in its place: its noun stands from the cut, half a second before its word, and the words that
  // make the Agents interchangeable join it on 可以互相替换. The link between the Agents and the code and its name
  // 改代码 arrive on their own words (zh-R19-06). With no name from the cut the stage stood 1.4 s of speech without a
  // legible one, and cut in on 在替人, where the Agents are set to work, the earlier stage stood 2.5 s into this
  // thought's speech, the film's longest hold.
  const [relay, codeAt, inter, ends, pick] = cues(s, [
    ["越来越多", "More and more code"],
    ["改代码", "code is now changed"],
    ["可以互相替换", "interchangeable Agents"],
    ["会话结束了", "session ends"],
    ["换一个接着做", "another picks up"],
  ]);
  const [writing, easier, flatAt, rely, hard, relied] = cues(s, [
    ["写代码", "Writing code"],
    ["越来越容易", "keeps getting easier"],
    ["判断代码是否可信", "Knowing whether"],
    ["代码是否可信", "whether the code can be relied on"],
    ["难的是", "does not"],
    ["是否可信", "whether the code can be relied on"],
  ]);
  const [heard, people, two, trust, again, luck, cant, cantName, many] = cues(s, [
    ["这样一句话", "a sentence like that"],
    ["人一般", "people usually"],
    ["两种做法", "two things"],
    ["照单全收", "take it on trust"],
    ["从头再查一遍", "check everything again"],
    ["靠的是运气", "a gamble"],
    ["Agent 一多", "stops working"],
    ["查不过来", "stops working"],
    ["Agent 一多", "many Agents"],
  ]);
  const ethos = cue(s, "ETHOS", "ETHOS");
  const stageA = stageOut(t, relay),
    stageB = stageIn(t, relay) * stageOut(t, writing),
    stageC = stageIn(t, writing) * stageOut(t, heard),
    stageD = stageIn(t, heard) * stageOut(t, ethos),
    stageE = stageIn(t, ethos);
  // The opening sentence's scenario is made up, so its stages carry the Illustrative chip.
  illustrative(Math.max(stageA, stageD, stageE));
  const W = claimWidth();
  // 1-3. The Agent stands at the centre from the first word; on the words that say it hands its sentence back, it
  // steps aside and a link rises from it and turns to the panel, which arrives at the link's end, and the sentence builds on its words, the datum landing
  // with its last word. The question of the film stands over the panel and one ring lights the datum. Then the Agent
  // leaves and the four questions build on a rail beneath the panel, each linked from it, the one being asked carrying
  // a point along its link. The panel stands at PX from the hand-off, the pair at most 41 px left of the centre:
  // centred with the Agent, the panel glided 100 px with its words as the first question was asked (EN-R19-03).
  const drawA = (t, stageA) => {
    const q = flowClock(t);
    const aside = glideShare(
        t,
        hand + 0.05,
        Math.hypot(CLAIM.X - AGENT.STEP - FRAME_AXIS, AGENT.AY1 - AGENT.AY0),
      ),
      AX = mix(FRAME_AXIS, CLAIM.X - AGENT.STEP, aside),
      AY = mix(AGENT.AY0, AGENT.AY1, aside),
      gone = ramp(t, opens - 0.15, 0.4),
      // The Agent and its name stand firm from the voice's first instant, no earlier than 0.3 s before the clause
      // that names it or 0.27 s before its own word.
      lead = Math.max(first - 0.28, s.voice_start - 0.1, cue(s, "Agent", "Agent") - 0.27),
      seen = stageA * ramp(t, lead - 0.15, 0.4) * (1 - gone);
    const left = CLAIM.X - W / 2;
    agent(AX, AY, { size: 1.5, alpha: seen });
    nameText("Agent", AX, AY + AGENT.R + NAME_GAP, {
      valign: "top",
      alpha: stageA * named(t, lead) * (1 - gone),
    });
    // The link draws on at the tip pace by its own length (drawnShare), as every drawn stroke of the film does.
    const corners = [
        [AX, AY - AGENT.R],
        [AX, CLAIM.Y],
        [left, CLAIM.Y],
      ],
      handed = drawnShare({ t, at: hand + 0.05 }, lengthOf(route(corners)));
    link(AX, AY - AGENT.R, left, CLAIM.Y, { route: "vh", alpha: seen, upto: handed, end: false });
    // The Agent steps aside as its link draws on, so the flow keeps one period as the link's length changes.
    flowAlong(route(corners), q, 6, { upto: handed, every: FLOW_EVERY, color: P.ink, alpha: seen });
    const panel = stageA * ramp(t, hand + 0.35, 0.4);
    const placed = claimPanel(t, CLAIM.X, CLAIM.Y, {
      alpha: panel,
      words: stageA,
      ats: [done, pass],
      datum: soon(t, landed + 0.05, 0.35),
    });
    const [DX, DY] = placed.datum;
    nameText(word("how-much"), CLAIM.X, CLAIM.Y - CLAIM_H / 2 - NAME_GAP, {
      valign: "bottom",
      alpha: stageA * named(t, much),
    });
    beats(t, DX, DY, 30, [much], { alpha: stageA });
    // The four questions, each a station on the rail with its mark in a ring; the rail keeps its spoken order and each
    // question stands in its place in the finished row from its words, the finished row centred on its ink.
    const names = [
      word("which-commit"),
      word("which-tests-and-where"),
      word("really-asked-for"),
      word("can-the-result-be-recovered"),
    ];
    // Every question stands on one line within its share of the rail, as a row of questions reads. The stations keep
    // each pair of neighbours half of each name's width plus a gap apart (railStations), each name measured whole as it
    // is set, so the widest question, 是否就是提需求的人真正要的？, stands whole between its neighbours: measured as
    // wrapped at 400 px, its inks stood 25.3 px from its neighbour's at the 360 px pitch, under the film's row floor of
    // 1.5 em ([picture.spacing] row). The row's ink reaches from
    // the first question's ring or name to the last one's. While the last question is still to come its station is a
    // plain point, so the row reaches only that point and its neighbour's name for most of the build; the row stands
    // midway between where that building row and the finished one are centred, so neither stands more than half their
    // difference off the centre, about 28 px in English, where they differ most.
    const RR = 34,
      POINT = 9,
      base = railStations(names, FRAME_AXIS - QUESTION.HALF, FRAME_AXIS + QUESTION.HALF, {
        wrap: Infinity,
      }),
      inkLeft = base[0] - Math.max(RR, measure(names[0]) / 2),
      inkRight = base.at(-1) + Math.max(RR, measure(names.at(-1)) / 2),
      buildRight = Math.max(
        base.at(-1) + POINT,
        base.at(-2) + Math.max(RR, measure(names.at(-2)) / 2),
      ),
      xs = base.map((x) => x + FRAME_AXIS - (2 * inkLeft + inkRight + buildRight) / 4),
      mid = (CLAIM.Y + CLAIM_H / 2 + QUESTION.Y - RR) / 2,
      wayTo = (x) =>
        route([
          [CLAIM.X, CLAIM.Y + CLAIM_H / 2],
          [CLAIM.X, mid],
          [x, mid],
          [x, QUESTION.Y - RR],
        ]),
      ways = xs.map(wayTo);
    // Every question's link leaves the panel by the same run down to its turn, and one that turns the way of the link
    // before it runs on along that link: over the ink the earlier links have drawn it stands at once, unseen, and from
    // where it leaves them it draws on at the tip pace by the length of its own way (drawShare). The fourth question
    // opens with 如果做错了 / "And if it got something wrong" a second before its name, so its link may set off up to
    // 0.4 s before that name.
    const newWay = (i, at) => lengthOf(at[i]) - sharedRun(at[i], at.slice(0, i));
    // The rail stands with the first question, as the index of 02 does: it runs between the stations, never under a
    // ring, and a question still to come stands as a plain point in its place, which shrinks away as its ring inks in,
    // so the row's stations stand in their finished places while it builds.
    const rail = stageA * ramp(t, qs[0] - 0.15, 0.4),
      shown = qs.map((at) => ramp(t, at - 0.15, 0.4)),
      gapAt = (i) => Math.max(POINT * (1 - shown[i]), RR * shown[i]);
    stroke(
      () =>
        [0, 1, 2].forEach((i) => {
          ctx.moveTo(xs[i] + gapAt(i), QUESTION.Y);
          ctx.lineTo(xs[i + 1] - gapAt(i + 1), QUESTION.Y);
        }),
      { color: P.line, width: 2.5, alpha: rail },
    );
    fill(
      () =>
        xs.forEach((x, i) => {
          const r = POINT * (1 - ease(shown[i] / 0.45));
          if (r < 0.3) return;
          ctx.moveTo(x + r, QUESTION.Y);
          ctx.arc(x, QUESTION.Y, r, 0, Math.PI * 2);
        }),
      { color: P.ink, alpha: rail },
    );
    xs.forEach((x, i) => {
      const on = stageA * ramp(t, qs[i] - 0.15, 0.4),
        lit = speaking(t, qs, i);
      if (on < 0.01) return;
      const way = ways[i],
        whole = lengthOf(way),
        inked = sharedRun(way, ways.slice(0, i)),
        own = drawnShare({ t, at: qs[i] + 0.05, lead: 0.45 }, newWay(i, ways)),
        drawn = (inked + (whole - inked) * own) / whole;
      link(CLAIM.X, CLAIM.Y + CLAIM_H / 2, x, QUESTION.Y - RR, {
        route: "vhv",
        mid,
        alpha: on,
        upto: drawn,
      });
      flowAlong(way, q, 5, { upto: drawn, every: FLOW_EVERY, color: P.ink, alpha: on * lit });
      dot(x, QUESTION.Y, RR, { color: P.ground, alpha: on });
      ring(x, QUESTION.Y, RR, { color: P.ink, alpha: on, width: 2.5 + lit });
      if (i === 0) {
        line(x - 20, QUESTION.Y, x + 20, QUESTION.Y, { color: P.ink, alpha: on, width: 2.5 });
        commitDot(x, QUESTION.Y, { alpha: on, r: 8 });
      }
      if (i === 1) {
        box(x - 19, QUESTION.Y - 15, 38, 30, { stroke: P.ink, alpha: on, radius: 5, width: 2.5 });
        check(x, QUESTION.Y + 1, 16, { color: P.ink, alpha: on, width: 3 });
      }
      if (i === 2) documentIcon(x - 13, QUESTION.Y - 17, 26, 34, { alpha: on, rows: 3 });
      if (i === 3) recoverIcon(x, QUESTION.Y, 15, { color: P.ink, alpha: on });
    });
    // railNames would give each name its nearer neighbour's distance less 30 px, 330 px at this pitch, and break the
    // widest question; the stations already keep each pair half of each name's width plus a gap apart, so each name
    // is set whole under its station.
    names.forEach((v, i) =>
      nameText(v, xs[i], QUESTION.Y + RR + NAME_GAP, {
        valign: "top",
        align: "center",
        alpha: stageA * listIn(t, qs, i),
        set: "questions",
      }),
    );
  };
  if (stageA > 0)
    shifted(ASIDE.claim * (1 - glideShare(t, qs[3] + 0.05, ASIDE.claim)), 0, () =>
      drawA(t, stageA),
    );
  // 4. The work is now done by Agents: the code they change, and the row of interchangeable Agents joined to it. Its
  // session frame stands around the Agent at work; when the session ends the frame turns to a dashed outline, and when
  // another picks up the work the frame moves to the next Agent and closes again. The work flows into the code.
  if (stageB > 0) {
    const q = flowClock(t);
    const xs = [0, 1, 2].map((i) => ROW.X0 + i * ROW.PITCH),
      Y = ROW.Y;
    // The row and its link stand from the cut, joined to the code they change, so the code's name names them until
    // their own name arrives. The whole stage stands centred on the frame, from the session frame's left edge to the
    // repository's right.
    const row = stageB;
    ctx.save();
    ctx.translate(FRAME_AXIS - (xs[0] - SESSION_HALF + REPO.X + REPO.W / 2) / 2, 0);
    repoIcon(REPO.X, Y, REPO.W, REPO.H, { alpha: stageB });
    stroke(
      () =>
        [0.7, 0.5, 0.8, 0.45].forEach((w, k) => {
          ctx.moveTo(REPO.X - REPO.ROW_DX, Y - REPO.ROW_Y + k * REPO.ROW_PITCH);
          ctx.lineTo(REPO.X - REPO.ROW_DX + REPO.ROW_W * w, Y - REPO.ROW_Y + k * REPO.ROW_PITCH);
        }),
      { color: P.muted, alpha: stageB * 0.8, width: 2 },
    );
    agentRow(xs, Y, { alpha: row, size: 1.5 });
    // In Chinese the link is what 改代码 names, so the link and its name arrive together on those words: standing from
    // the cut, the name was read a second before it was heard, with the Agents named in between (zh-R19-06). The
    // Agents and the repository stand from the cut. In English the link stands from the cut, as nothing names it.
    const changing = en ? row : stageB * named(t, codeAt);
    link(xs[2] + AGENT.R, Y, REPO.X - REPO.W / 2, Y, {
      alpha: changing,
      flow: q,
      width: 2.5,
    });
    // The names under the row hang on one baseline under its tallest mark: in English the code is named under the
    // repository, so the Agents' name hangs beside it; in Chinese the change is named over the link, and the Agents'
    // name, the row's only name beneath, hangs under the session frame.
    const namesTop = en
      ? rowNameTop([Y + SESSION_HALF, Y + REPO.H / 2])
      : Y + SESSION_HALF + NAME_GAP;
    if (!en)
      nameText("改代码", (xs[2] + AGENT.R + REPO.X - REPO.W / 2) / 2, Y - NAME_GAP, {
        valign: "bottom",
        alpha: changing,
      });
    else
      nameText("Code", REPO.X, namesTop, {
        valign: "top",
        alpha: stageB * named(t, codeAt),
      });
    // English names the row on its words. Chinese builds the name where it will stand: the noun from the cut, under
    // the row, and its modifier on its own words, so nothing of the name moves when it is whole.
    if (en)
      nameText("Interchangeable Agents", xs[1], namesTop, {
        valign: "top",
        alpha: stageB * named(t, inter),
      });
    else
      growName(t, ["可以互相替换的 ", "Agent"], [inter, relay], xs[1], namesTop, {
        valign: "top",
        align: "center",
        build: true,
        alpha: stageB,
      });
    // The session frame: solid while the session runs, dashed once it has ended, solid again around the next Agent.
    const ended = ramp(t, ends - 0.15, 0.4),
      moved = glideShare(t, pick + 0.05, xs[1] - xs[0], 0.7),
      FX = mix(xs[0], xs[1], moved),
      dashedShare = ended * (1 - ramp(t, pick + 0.45, 0.4));
    box(FX - SESSION_HALF, Y - SESSION_HALF, 2 * SESSION_HALF, 2 * SESSION_HALF, {
      stroke: P.ink,
      alpha: row * (1 - dashedShare),
      radius: 14,
      width: 2.5,
    });
    box(FX - SESSION_HALF, Y - SESSION_HALF, 2 * SESSION_HALF, 2 * SESSION_HALF, {
      stroke: P.ink,
      alpha: row * dashedShare * 0.8,
      radius: 14,
      width: 2.5,
      dash: [7, 7],
    });
    // The session's name stands over its frame: as the session ends, its first part is centred on the dashed frame,
    // without the comma, which comes with the words after it; as another Agent picks up the work, the whole name glides
    // with the frame and stands centred over it at the next Agent, the middle of the row.
    const parts = [word("session-ends"), word("another-picks-up")],
      ending = parts[0].trimEnd(),
      hung = /[、，。；：！？]$/u.test(ending) ? 0.3 * labelSize(LABEL) : 0,
      alone = xs[0] - measure(ending) / 2 + hung,
      whole = xs[1] - measure(parts.join("")) / 2;
    growName(t, parts, [ends, pick], mix(alone, whole, moved), Y - SESSION_HALF - NAME_GAP, {
      valign: "bottom",
      alpha: stageB,
      build: true,
    });
    ctx.restore();
  }
  // 4. Writing code keeps getting easier: a line from one origin, named at its end, that steepens on the words
  // that say so and keeps rising while the voice speaks. Whether you can rely on it stays where it was: a flat line
  // from the same origin, lit once on the words that say it does not change. The two lines stand centred with the names
  // at their ends: in English the first with its own name, then, gliding on the words that name the second, with both.
  // The Chinese 写代码 is 116 px narrower than 能不能信得过它, so that glide moved the finished pair about 60 px as its
  // second curve was named (zh-R17-05); there the pair stands still from the cut, midway between where the first line
  // with its name and the finished pair are centred, so each of the two states stands about 30 px off the centre.
  const drawC = (t, stageC) => {
    const writingName = word("writing-code"),
      relyName = word("whether-the-code-can-be-relied-on"),
      relyWide = Math.max(...wrapName(relyName, LINE.WRAP).map((v) => measure(v))),
      ends = LINE.X1 + LINE.DOT_R + NAME_GAP,
      centre = (w) => FRAME_AXIS - (LINE.X0 + ends + w) / 2,
      alone = centre(measure(writingName)),
      both = centre(Math.max(measure(writingName), relyWide)),
      shift = en
        ? mix(
            alone,
            both,
            glideShare(t, rely + 0.05, Math.abs(relyWide - measure(writingName)) / 2, 0.7),
          )
        : (alone + both) / 2,
      climb =
        CLIMB.BASE +
        CLIMB.STEEPEN * soon(t, easier + 0.05, 1.6) +
        CLIMB.DRIFT * Math.max(0, voiceTime(t) - voiceTime(easier + 1.65));
    const rise = (x) => LINE.Y - climb * ((x - LINE.X0) / (LINE.X1 - LINE.X0)) ** 1.7,
      points = [];
    for (let x = LINE.X0; x < LINE.X1; x += LINE.STEP) points.push([x, rise(x)]);
    points.push([LINE.X1, rise(LINE.X1)]);
    ctx.save();
    ctx.translate(shift, 0);
    path(points, { color: P.ink, alpha: stageC, width: 4 });
    dot(LINE.X1, rise(LINE.X1), LINE.DOT_R, { color: P.ink, alpha: stageC });
    nameText(writingName, ends, rise(LINE.X1), {
      align: "left",
      alpha: stageC * named(t, writing),
    });
    // The flat line draws on at the tip pace by its own length (drawnShare), whole within its thought, and its end
    // point stands as it completes, so no point runs ahead of it. The Chinese thought ends on the line's own
    // clause, 难的是，能不能信得过它, too soon after 能不能信得过它 for a line this long, so there the
    // line sets off on the clause's first words; the ring that lights its end keeps to its own words.
    const lineFrom = L(hard, flatAt),
      flat = stageC * ramp(t, lineFrom - 0.15, 0.4),
      flatDrawn = drawnShare({ t, at: lineFrom + 0.05 }, LINE.X1 - LINE.X0),
      flatReach = mix(LINE.X0, LINE.X1, flatDrawn);
    line(LINE.X0, LINE.Y, flatReach, LINE.Y, { color: P.ink, alpha: flat, width: 4 });
    dot(LINE.X1, LINE.Y, LINE.DOT_R, {
      color: P.ink,
      alpha: flat * ease((flatDrawn - 0.85) / 0.15),
    });
    beats(t, LINE.X1, LINE.Y, 22, [hard - 0.1], { alpha: stageC * ramp(t, flatAt - 0.15, 0.4) });
    nameText(relyName, ends, LINE.Y, {
      align: "left",
      width: LINE.WRAP,
      alpha: stageC * named(t, rely),
    });
    ctx.restore();
  };
  if (stageC > 0)
    shifted(-ASIDE.lines * glideShare(t, L(relied, flatAt) + 0.05, ASIDE.lines), 0, () =>
      drawC(t, stageC),
    );
  // 5-6. The sentence returns at the top and reaches a listener, who has two ways to answer it: take it on trust, a
  // gamble, or check everything again, which stops working as the Agents multiply and their checks with them. Each way
  // is named on its words, and what it costs joins under its name as its qualifier on its own words, so no cost stands
  // as a name without the way it belongs to; each cost's mark hangs under the way's name. Until the two ways fork from
  // the listener, the listener stands lower at the end of a longer link, so the panel and the listener alone stay
  // balanced and fill the band; it rises into place as the fork draws. Then the two ways leave, the datum leaves the
  // sentence for the centre, and ETHOS stands under it.
  const drawDE = (t, stageD, stageE) => {
    const q = flowClock(t);
    const move = glideShare(t, ethos + 0.05, Math.hypot(W / 2, ETHOS.Y - SENTENCE_Y), 0.8);
    claimPanel(t, FRAME_AXIS, SENTENCE_Y, {
      alpha: stageD + stageE,
      datum: mix(1, 1.5, move),
      datumAt: [mix(FRAME_AXIS + W / 2, FRAME_AXIS, move), mix(SENTENCE_Y, ETHOS.Y, move)],
    });
    nameText("ETHOS", FRAME_AXIS, ETHOS.Y + ETHOS.NAME_DY + NAME_GAP, {
      valign: "top",
      alpha: stageE * named(t, ethos),
    });
    if (stageD > 0) {
      const HY = LISTENER.Y + LISTENER.LIFT * (1 - glideShare(t, two + 0.05, LISTENER.LIFT, 0.5)),
        heard1 = stageD;
      // The listener is joined to the sentence by its link from the cut, so it is one mark with the panel until its
      // own name arrives on its words.
      link(FRAME_AXIS, SENTENCE_Y + CLAIM_H / 2, FRAME_AXIS, HY - LISTENER.GAP, { alpha: heard1 });
      person(FRAME_AXIS, HY, { size: 1.3, alpha: heard1 });
      nameText(word("people-2"), FRAME_AXIS + LISTENER.NAME_DX + NAME_GAP, HY - LISTENER.NAME_DY, {
        align: "left",
        alpha: stageD * named(t, people),
      });
      const XS = [FRAME_AXIS - WAY.HALF, FRAME_AXIS + WAY.HALF],
        FY = HY + LISTENER.FOOT,
        MID = WAY.FORK_MID_Y,
        BY = WAY.Y,
        // The ways' names and their costs under them, then each cost's mark one short link lower.
        NY = BY + NAME_GAP,
        LINK = NY + labelSize(LABEL) + TERM_STACK + labelSize(NOTE) + COST_LINK_GAP,
        GY = LINK + MARK.GAP,
        ways = [trust, again],
        // The costs, and when each cost's mark arrives: the gamble's die with its words, the checks with the words
        // that multiply the Agents.
        costs = [cue(s, "运气", "a gamble"), cantName],
        marks = [luck, cant],
        fork = stageD * ramp(t, two + 0.25, 0.3);
      XS.forEach((x, i) => {
        const way = route([
            [FRAME_AXIS, FY],
            [FRAME_AXIS, MID],
            [x, MID],
            [x, BY],
          ]),
          forked = drawnShare({ t, at: two + 0.4 }, lengthOf(way));
        link(FRAME_AXIS, FY, x, BY, {
          route: "vhv",
          mid: MID,
          alpha: fork,
          upto: forked,
        });
        flowAlong(way, q, 5, { upto: forked, color: P.ink, alpha: fork * speaking(t, ways, i) });
        // The costs stay short: the die is luck, and the growing row of Agents and checks says how many there are.
        // Each way and its cost are two names, the cost set under the way as a qualifier stands under its term, so
        // each is judged by its own words: as one name, "Check everything again stops working" stood from the way's
        // words, 3.8 s before the clause that says the cost (filmkit 0.21.0). The costs are a set of their own, as
        // qualifiers in the lower case are, beside the ways' names.
        const wayName = nameText(
          [word("take-it-on-trust"), word("check-everything-again")][i],
          x,
          NY,
          { valign: "top", alpha: stageD * listLevel(t, ways, i) * named(t, ways[i]), set: "ways" },
        );
        nameText([word("a-gamble"), word("stops-working")][i], x, wayName.bottom + TERM_STACK, {
          valign: "top",
          size: NOTE,
          color: P.muted,
          alpha: stageD * listLevel(t, ways, i) * named(t, costs[i]),
          set: "costs",
        });
        const on = stageD * ramp(t, marks[i] - 0.15, 0.4);
        // Each way's short link ends with its point clear above its cost's mark, so the checks' link does not land on
        // the middle Agent of the row.
        link(x, LINK, x, GY - MARK.CLEARANCE, { alpha: on, draw: { t, at: marks[i] - 0.1 } });
      });
      die(XS[0], GY, 46, { alpha: stageD * ramp(t, luck - 0.15, 0.4) });
      const grid = stageD * ramp(t, cant - 0.15, 0.4);
      // The row grows from two columns to seven over a second, so each column takes at least four frames to grow in
      // and is at most a sixth grown in the first frame that draws it.
      checksGrid(
        XS[1],
        GY - CHECKS_LIFT,
        mix(2, 7, glideShare(t, many + 0.05, (5 * GRID_STEP) / 2, 1)),
        {
          alpha: grid,
        },
      );
    }
  };
  // The sentence's two stages stand as one: the panel stays across their cut. Their offset is derived from their
  // drawing (framing/standing.js), so that every still state of the two stands within reach of the frame's centre.
  if (stageD > 0 || stageE > 0) {
    const both = (t) => [stageIn(t, heard) * stageOut(t, ethos), stageIn(t, ethos)],
      place = standing("01/DE", (t) => drawDE(t, ...both(t)), [heard, s.end]);
    shifted(0, place(t), () => drawDE(t, stageD, stageE));
  }
};
scenes["01"].outside = function (s, t) {
  if (t < titleCut(s)) titleSignature(1);
};
