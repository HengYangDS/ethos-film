/* 08.6-08.7 the requirement's life after release: two corrections in one day overwrite each other in a pipeline
 * that knows only one, and the report of it is judged in three parts kept apart: what was observed, the inference
 * about why, and the remedy proposed. */

import { ctx } from "filmkit/canvas.js";
import { along } from "filmkit/drawing/links.js";
import { flowClock, link } from "../../drawing/links.js";
import { box, dot, measure, stroke } from "filmkit/drawing/strokes.js";
import { ring } from "../../drawing/strokes.js";
import { check, clock, person, stopSign } from "../../drawing/symbols.js";
import { askIcon } from "../../drawing/workspace.js";
import { en, L } from "../../edition.js";
import { named } from "filmkit/naming/lists.js";
import { beats, building, listIn, listLevel } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { growName, nameText, termRow } from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { FRAME_AXIS, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { cueFrom, cues } from "../../timing/cues.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { voiceTime } from "filmkit/timing/pauses.js";
import { glideShare, glideTime } from "../../timing/pauses.js";
import { docMark } from "./rail.js";
/* The pipeline of the example, drawn here as the vendor's feed, the run and a store of two slots. */
const Y = 530,
  FEED = 470,
  FEED_R = 38,
  FEED_OUT = FEED + 40,
  FEED_WAY = FEED + 44,
  RUN = 800,
  RUN_W = 220,
  RUN_H = 96,
  CHEVRON_PITCH = 50,
  STORE = [1220, Y, 400, 148],
  STORE_GAP = 2,
  SLOT_BOX = [370, 54],
  SLOTS = [Y - 37, Y + 37],
  SLOT_LABEL_DX = 170,
  TURN_DX = 150,
  SLOT_DX = 165,
  CLOCK_Y = 330;
/* The feed and the run stand with the vendor; the store stands with its first slot and each slot with its name, since
 * two slots of one size are read as a list whose members each wait for a name. */
function pipelineParts(alpha, store, slots) {
  if (alpha < 0.01) return;
  const [sx, sy, sw, sh] = STORE;
  ring(FEED, Y, FEED_R, { color: P.ink, alpha, width: 2.5 });
  dot(FEED, Y, 12, { color: P.ink, alpha });
  box(RUN - RUN_W / 2, Y - RUN_H / 2, RUN_W, RUN_H, {
    fill: P.row,
    stroke: P.ink,
    alpha,
    radius: 10,
    width: 2.5,
  });
  stroke(
    () => {
      for (let i = -1; i <= 1; i++) {
        const cx = RUN + i * CHEVRON_PITCH;
        ctx.moveTo(cx - 8, Y - 16);
        ctx.lineTo(cx + 8, Y);
        ctx.lineTo(cx - 8, Y + 16);
      }
    },
    { color: P.ink, alpha, width: 2.5 },
  );
  link(FEED_OUT, Y, RUN - RUN_W / 2, Y, { alpha, end: false });
  link(RUN + RUN_W / 2, Y, sx - sw / 2 - STORE_GAP, Y, {
    alpha: Math.min(alpha, store),
    end: false,
  });
  box(sx - sw / 2, sy - sh / 2, sw, sh, {
    stroke: P.ink,
    alpha: Math.min(alpha, store),
    radius: 12,
    width: 2.5,
  });
  SLOTS.forEach((y, i) =>
    box(sx - SLOT_BOX[0] / 2, y - SLOT_BOX[1] / 2, SLOT_BOX[0], SLOT_BOX[1], {
      stroke: P.line,
      alpha: Math.min(alpha, slots[i]),
      radius: 8,
      width: 2,
    }),
  );
}
/* A correction's way: from the feed into the run, and from the run into the store's slot of a single correction. */
const INTO_RUN = [
    [FEED_WAY, Y],
    [RUN, Y],
  ],
  INTO_SLOT = [
    [RUN, Y],
    [STORE[0] + TURN_DX, Y],
    [STORE[0] + SLOT_DX, SLOTS[1]],
  ];
/* One way from the feed through the run into the slot, and how far along it a correction stands once it has gone
 * `toRun` of the way into the run and then `toSlot` of the rest of the way from there to the slot, so it never leaves
 * one leg before it has reached its end. */
const WAY = [...INTO_RUN, ...INTO_SLOT.slice(1)],
  wayTo = (points) =>
    points
      .slice(1)
      .reduce((v, p, i) => v + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]), 0),
  RUN_WAY = wayTo(INTO_RUN),
  SLOT_WAY = wayTo(INTO_SLOT);
const travel = (toRun, toSlot) =>
  along(WAY, mix(toRun * RUN_WAY, RUN_WAY + SLOT_WAY, toSlot) / (RUN_WAY + SLOT_WAY)).point;
/* 08.6. A few days later, on a clock whose hand turns while the voice speaks: the vendor sends two corrections for the
 * same stock on the same day, the second drawn larger than the first; the pipeline keeps only an original value and
 * a single correction, each a slot of its store named on its words, and the second correction, arriving in the same
 * slot, takes the first one's place there, named under the store. The clock stands on the vendor's axis, and the
 * names over the row end on one line clear of the run. Until the store is named, the feed and the run stand centred on
 * the frame; they step left as it arrives, and the finished picture, from the vendor's names to the store, is
 * centred. */
export function corrections(s, t, a) {
  if (a <= 0) return;
  const [laterAt, vendorAt, twoAt, pipeAt, origAt, singleAt, secondAt, overAt] = cues(s, [
    ["几天后", "A few days later"],
    ["厂商在同一天", "the vendor"],
    ["两次更正", "two corrections"],
    ["管线只认得", "The pipeline"],
    ["原值", "an original value"],
    ["一次更正", "a single correction"],
    ["第二次更正", "the second correction"],
    ["覆盖了", "overwrites the first"],
  ]);
  const LATER = word("a-few-days-later"),
    VENDOR = word("the-vendor"),
    TWO = word("two-corrections"),
    OVER = word("overwritten-2"),
    left = Math.min(FEED - FEED_R, FEED - measure(TWO) / 2, FEED - measure(VENDOR) / 2),
    before = Math.max(RUN + RUN_W / 2, FEED_OUT + measure(LATER)),
    after = Math.max(before, STORE[0] + STORE[2] / 2, STORE[0] + measure(OVER) / 2),
    ABOVE = Y - RUN_H / 2 - NAME_GAP;
  const v = a * named(t, vendorAt),
    over = ramp(t, overAt - 0.15, 0.4),
    alone = FRAME_AXIS - (left + before) / 2,
    done = FRAME_AXIS - (left + after) / 2,
    // At least 0.8 s, longer for a longer step, so the picture keeps one pace as it steps.
    off = mix(alone, done, glideShare(t, origAt - 0.45, alone - done, 0.8));
  ctx.save();
  ctx.translate(off, 0);
  clock(FEED, CLOCK_Y, 24, { hand: (voiceTime(t) * 0.5) % 1, alpha: a });
  nameText(LATER, FEED_OUT, CLOCK_Y, {
    align: "left",
    alpha: a * named(t, laterAt),
  });
  pipelineParts(v, a * named(t, origAt), [a * named(t, origAt), a * named(t, singleAt)]);
  nameText(VENDOR, FEED, Y + FEED_R + NAME_GAP, { valign: "top", alpha: v });
  nameText(word("the-pipeline"), RUN, ABOVE, {
    valign: "bottom",
    alpha: a * named(t, pipeAt),
  });
  nameText(word("original-value"), STORE[0] - SLOT_LABEL_DX, SLOTS[0], {
    align: "left",
    alpha: a * named(t, origAt),
  });
  nameText(word("single-correction"), STORE[0] - SLOT_LABEL_DX, SLOTS[1], {
    align: "left",
    alpha: a * named(t, singleAt),
  });
  // The two corrections enter the run together; the first goes on into the slot of a single correction as it is
  // named, and the second follows into the same slot and takes the first one's place there.
  const c = a * named(t, twoAt);
  nameText(TWO, FEED, ABOVE, { valign: "bottom", alpha: c });
  if (c > 0.01) {
    // Each leg by the film's structural glide over its way, the slot's leg arriving as its words end: the first
    // correction reaches the slot of a single correction by the end of that name's clause, and the second reaches it
    // as it is said to overwrite the first, so each stands in the slot while it is named.
    const into = (at, until, way) =>
      glideShare(t, Math.min(at + 0.2, until - glideTime(way, 0.8)), way, 0.8);
    const [x1, y1] = travel(
        glideShare(t, twoAt + 0.1, RUN_WAY, 1.0),
        into(singleAt, secondAt, SLOT_WAY),
      ),
      [x2, y2] = travel(
        0.8 * glideShare(t, twoAt + 0.3, 0.8 * RUN_WAY, 1.0),
        into(secondAt - 0.15, overAt + 0.3, 0.2 * RUN_WAY + SLOT_WAY),
      );
    // Sized apart from each other and from the feed's point, so neither is read as one of a list of points.
    dot(x1, y1, 7, { color: P.ink, alpha: c * (1 - over) });
    dot(x2, y2, 16, { color: P.ink, alpha: c });
  }
  // What the second correction does is named under the store, whose slot it overwrites.
  nameText(OVER, STORE[0], STORE[1] + STORE[3] / 2 + NAME_GAP, {
    valign: "top",
    alpha: a * named(t, overAt),
  });
  ctx.restore();
}
/* The three things judged apart: each a panel with its term and what it says, and the verdict it is given. */
/* Each term is the concept as the contract renders it; what it says is a qualifier in the narration's words. */
const JUDGED = () => [
  [word("observation"), word("the-first-correction-has-disappeared")],
  [word("inference"), word("the-vendor-can-correct-a-value-more-than-once")],
  [
    word("proposed-remedy"),
    // Authored as its parts: one line in Chinese, whose break would split 修订编号, and in English the narration's
    // words in three, each joining on its own words, so no line ends on "by".
    en
      ? [word("to-tell-records-apart"), word("by-the-revision-number"), word("the-vendor-supplies")]
      : [word("tell-records-apart-by-vendor-revision")],
  ],
];
/* The panels hang from one top line, each a card: with its stroke under 60,000 px², at which size a frame becomes a
 * container that its contents must fill. The English remedy's note takes three lines, so the English panels are 9 px
 * taller and 10 px narrower (392.5 x 151.5 with the stroke, under the 60,000 px² at which a frame becomes a container),
 * and their note stands 17 px higher, the term about 10 px under the panel's top edge and the note's last line
 * clear of the panel's bottom by the frame audit's mark floor; in Chinese the note stands 6 px lower so its first line
 * clears the stop sign at the term's end. Their words start 40 px in, so the remedy's column stands well apart from "If
 * rejected" centred under it, which would otherwise start 17 px left of it, a near miss of one edge. */
const PANEL_W = L(400, 390),
  PANEL_TOP = 490,
  PANEL_PITCH = 480,
  PANEL_GAP = 40,
  PANEL_STEP = PANEL_W / 2 + PANEL_GAP,
  VERDICT_INSET = 40,
  NOTE_INSET = 66,
  RULE_OVER = 12,
  PERSON_REACH = 40,
  LINK_GAP = 12,
  ROW_TOP = [450, 300],
  DOC = [84, 108],
  panel = () => L({ h: 140, term: 38, note: 68, pad: 24 }, { h: 149, term: 26, note: 49, pad: 40 }),
  PANEL_X = [FRAME_AXIS - PANEL_PITCH, FRAME_AXIS, FRAME_AXIS + PANEL_PITCH],
  PEOPLE_IN = L(0, 100);
function verdictMark(i, x, y, alpha) {
  if (i === 0) check(x, y, 28, { alpha, width: 4 });
  else if (i === 1) askIcon(x, y, 18, { alpha, color: P.ink });
  else stopSign(x, y, 17, { alpha, color: P.ink });
}
/* 08.7. The people watching the pipeline report back along a link to their report, and ETHOS's rule that three
 * things be judged separately is named between them. The three panels then build below on their words, the row moving
 * toward the centre as each joins so it stays balanced; each panel states its part. Last, why they are kept apart,
 * a rule standing between each two panels on the words that say so: the inference may be wrong, the observation still stands, the remedy is refused, and the observation's check beats
 * again as the problem is said to remain. The report's row stands on the panels' three columns, the people over the
 * first, the rule over the middle one and the report over the last, its three names on one baseline, so the row is
 * centred on the frame both alone and over the finished panels. */
export function judgement(s, t, a) {
  if (a <= 0) return;
  const [peopleAt, backAt, threeAt, obsAt, obsSays, infAt, infSays, remAt, remSays] = cues(s, [
    ["负责观察的人", "The people watching the pipeline"],
    ["反馈了这一情况", "report this back"],
    ["分开判断", "judged separately"],
    ["观察到的，是", "The observation is"],
    ["第一次更正不见了", "the first correction has disappeared"],
    ["推断的原因", "The inference"],
    ["厂商会多次更正", "the vendor can correct"],
    ["提出的补救办法", "the proposed remedy"],
    ["按厂商给的修订编号", "to tell records apart"],
  ]);
  const [wrongAt, standsAt, rejectAt, problemAt] = cues(s, [
    ["可能错", "can be wrong"],
    ["照样成立", "still stands"],
    ["被否决", "rejecting"],
    ["依然存在", "the problem go away"],
  ]);
  // The Chinese "要分开" opens the reason after the remedy's words, past the rule's "三件事分开判断", and is taken there.
  const apartAt = cueFrom(s, "要分开", "They stay apart", remSays);
  // The English remedy's last two parts join it on their own words.
  const remedyAts = en
    ? [
        remSays,
        ...cues(s, [
          ["修订编号", "by the revision number"],
          ["厂商给的", "the vendor supplies"],
        ]),
      ]
    : [remSays];
  // The report stands on the centre line until the panels come, then rises to make room for them. The people stand on
  // the report's bottom line, so the row's names hang one gap under each of their marks on one baseline. In English,
  // whose people carry their qualifier under their name, the people stand PEOPLE_IN nearer the report until the panels
  // come, so the row's weight holds the centre while its box still covers the band, and step out over the first column
  // as the row rises.
  const p = a * named(t, peopleAt),
    b = a * named(t, backAt),
    open = glideShare(t, obsAt - 0.5, 150, 0.8),
    TOP = mix(ROW_TOP[0], ROW_TOP[1], open),
    PX = mix(PANEL_X[0] + PEOPLE_IN, PANEL_X[0], open),
    DX = PANEL_X[2],
    PY = TOP + DOC[1] / 2 - 22.7 * 1.5,
    names = rowNameTop([PY + 22.7 * 1.5, TOP + DOC[1] / 2]);
  person(PX, PY, { size: 1.5, alpha: p });
  // The English names the people and sets what they do as the name's qualifier, under it.
  termRow(
    t,
    [word("the-people")],
    [peopleAt],
    en ? [word("watching-the-pipeline")] : [],
    [peopleAt],
    PX,
    names,
    { alpha: a, align: "center", inline: false },
  );
  // The link spans the three panels; it draws on at the tip pace by its own length (drawnShare).
  link(PX + PERSON_REACH, TOP, DX - DOC[0] / 2 - LINK_GAP, TOP, {
    alpha: b,
    draw: { t, at: backAt + 0.05 },
    flow: flowClock(t),
  });
  // The report stands named with the people from the cut, so the people never stand alone at the left and the report
  // never waits for its name; the English name leads its word within the clause, and the link that brings the report
  // back draws on the words that say so. It shows its ruled rows, as the scene's other documents do, so its end of
  // the row carries weight against the people's.
  docMark(DX - DOC[0] / 2, TOP - DOC[1] / 2, DOC[0], DOC[1], { alpha: a, rows: 4 });
  nameText(word("the-report"), DX, names, { valign: "top", alpha: a });
  nameText(word("judged-separately"), PANEL_X[1], names, {
    valign: "top",
    alpha: a * named(t, threeAt),
  });
  // The panels, each on its term; the row stands toward its open end for each panel still to come.
  const terms = [obsAt, infAt, remAt],
    says = [obsSays, infSays, remSays],
    verdicts = [standsAt, wrongAt, rejectAt],
    // The row closes a step before the panel it makes room for begins to appear: a panel's fade opens 0.15 s before
    // its words and reaches ink at 0.15, and a step closed on the words left the third panel's right edge at 1844
    // against the action-safe area's 1824 for two frames (the frame audit, 16 December 2026).
    shift = building(t, terms, PANEL_STEP, glideTime(PANEL_STEP) + 0.5),
    { h: PANEL_H, term: TERM_Y, note: NOTE_Y, pad: PAD } = panel();
  JUDGED().forEach(([term, said], i) => {
    const x = PANEL_X[i] + shift,
      k = a * named(t, terms[i]),
      left = x - PANEL_W / 2 + PAD;
    box(x - PANEL_W / 2, PANEL_TOP, PANEL_W, PANEL_H, {
      stroke: P.ink,
      alpha: k,
      radius: 12,
      width: 2.5,
    });
    nameText(term, left, PANEL_TOP + TERM_Y, {
      align: "left",
      alpha: a * listIn(t, terms, i),
      set: "08.7:three",
    });
    // The remedy's parts each bring their own entrance, so they take the list's level alone.
    if (i === 2)
      growName(t, said, remedyAts, left, PANEL_TOP + NOTE_Y, {
        width: PANEL_W - NOTE_INSET - PAD,
        size: NOTE,
        color: P.muted,
        alpha: a * listLevel(t, says, i),
        build: true,
        set: "08.7:says",
      });
    else
      nameText(said, left, PANEL_TOP + NOTE_Y, {
        align: "left",
        valign: "top",
        width: PANEL_W - NOTE_INSET - PAD,
        size: NOTE,
        color: P.muted,
        alpha: a * listIn(t, says, i),
        set: "08.7:says",
      });
    const v = a * named(t, verdicts[i]);
    verdictMark(i, x + PANEL_W / 2 - VERDICT_INSET, PANEL_TOP + TERM_Y, v);
    if (i === 0)
      beats(t, x + PANEL_W / 2 - VERDICT_INSET, PANEL_TOP + TERM_Y, 30, [problemAt], { alpha: a });
  });
  // They stay apart: a rule between each two panels, on the words that say so, firm enough to read in a frame seen
  // small.
  const apart = a * ramp(t, apartAt - 0.15, 0.4);
  stroke(
    () =>
      [0, 1].forEach((i) => {
        const x = (PANEL_X[i] + PANEL_X[i + 1]) / 2 + shift;
        ctx.moveTo(x, PANEL_TOP + RULE_OVER);
        ctx.lineTo(x, PANEL_TOP + PANEL_H - RULE_OVER);
      }),
    { alpha: apart, width: 4 },
  );
  // Why they stay apart: each verdict named under its panel on its words. The remedy's is said as a condition in
  // English, each part on its words, so it reads in the same mood as the other two rather than as what happened to
  // this remedy; its comma comes with the words after it.
  const verdictNames = [
    [word("still-stands")],
    [word("can-be-wrong")],
    en ? [word("if-rejected"), word("the-problem-stays")] : [word("if-rejected")],
  ];
  verdictNames.forEach((parts, i) =>
    growName(
      t,
      parts,
      i === 2 ? [rejectAt, problemAt] : [verdicts[i]],
      PANEL_X[i] + shift,
      PANEL_TOP + PANEL_H + NAME_GAP,
      { align: "center", alpha: a, build: true, set: "08.7:verdicts" },
    ),
  );
}
