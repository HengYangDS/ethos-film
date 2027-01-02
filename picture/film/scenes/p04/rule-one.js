/* Part 04, rule one (04.4-04.5): preserve meaning with the smallest model that is enough. The rule's heading brings
 * the mark's origin: the cinnabar datum gains its ink hole and the start of its two passages. Below it a model is
 * drawn as concept boxes and their links, too big and too small on either side; then the intent goes into one Change,
 * whose three fields are named, and everyone who picks up the work later reads that one copy. The heading stands at the
 * top through 04.6, so each stage below it reaches down to about y 800 and the whole stays balanced. */

import { ctx } from "filmkit/canvas.js";
import { flowAlong, flowClock, link } from "../../drawing/links.js";
import { modelGrid } from "../../drawing/models.js";
import { box, dot, measure, stroke } from "filmkit/drawing/strokes.js";
import { agent, documentIcon, person } from "../../drawing/symbols.js";
import { en, L } from "../../edition.js";
import { ruleHeading, ruleHeadingLayout } from "../../framing/rules.js";
import { named } from "filmkit/naming/lists.js";
import { beats, listIn } from "../../naming/lists.js";
import { NAME_GAP, NOTE } from "filmkit/naming/names.js";
import { nameText, termRow } from "../../naming/names.js";
import { rowNameTop } from "../../naming/placement.js";
import { FRAME_AXIS, FRAME_CY, P } from "../../palette.js";
import { word } from "filmkit/timeline.js";
import { mix, ramp } from "filmkit/timing/easing.js";
import { glideShare, glideTime, glideYield } from "../../timing/pauses.js";
import { STAGE_CUT } from "filmkit/timing/stages.js";
/* Rule one's heading, in the rules' shared place: its glyph is the datum alone, which arrives with the number while
 * its ink hole opens as it settles, the one part rule one adds (the passages are rule two's). It beats once on the
 * statement's last words, 留住原意 and "that is enough". The English statement stands whole in the statement's size on
 * one line, wrapped at RULE_ONE_WRAP, so its relative clause keeps its phrase, no line ends on "the" and no short line
 * stands over a long one (M5-22). The scene draws it once over the stages of 04.4-04.6, which stand under it on the
 * frame's centre while it stays in its place. Returns the heading's bottom. */
const RULE_ONE_WRAP = 780;
const ruleOne = () => ({
  number: word("rule-one"),
  statement: word("preserve-meaning-with-the-smallest-model-that-is-enough"),
  wrap: L(undefined, RULE_ONE_WRAP),
  size: 560,
  glyph: { datum: 1, passages: 0, boundary: 0 },
});
/* The bottom of rule one's heading, where the stages under it hang their own headings. */
export function ruleOneBottom() {
  const { number, statement, size, glyph, wrap } = ruleOne();
  return ruleHeadingLayout(number, statement, size, glyph, { wrap }).bottom;
}
export function ruleOneHeading(t, c, g) {
  const on = g * named(t, c.first4),
    h = ruleHeading(t, {
      ...ruleOne(),
      numberAt: c.first4,
      statementAt: c.statement,
      shares: { datum: on, hole: ramp(t, c.first4 - 0.05, 0.6), passages: 0, boundary: 0 },
      alpha: g,
    });
  beats(t, h.mx, h.my, 26, [c.keep], { color: P.ink, alpha: g });
  return h.bottom;
}
/* A model of the right size: three concepts and the two links of their structure, one stroke each, with the meaning
 * held in its top concept. The three concepts are CONCEPT_W by CONCEPT_H, MODEL_REACH either side of the anchor and
 * MODEL_RISE above and below it, the links meeting them LINK_INSET from their centres. Once the model is explained, a
 * point runs along its structure; `given` is the voice time its clock has given up to the glide that carries the
 * model (glideYield). */
const CONCEPT_W = 64,
  CONCEPT_H = 40,
  MODEL_RISE = 28,
  MODEL_REACH = 78,
  LINK_INSET = 20;
function enoughModel(t, x, y, a, flowing, given = 0) {
  const cells = [
    [x - MODEL_REACH, y + MODEL_RISE],
    [x, y - MODEL_RISE],
    [x + MODEL_REACH, y + MODEL_RISE],
  ];
  const links = [
    [
      [cells[0][0] + LINK_INSET, cells[0][1] - LINK_INSET],
      [cells[1][0] - LINK_INSET, cells[1][1] + LINK_INSET],
    ],
    [
      [cells[1][0] + LINK_INSET, cells[1][1] + LINK_INSET],
      [cells[2][0] - LINK_INSET, cells[2][1] - LINK_INSET],
    ],
  ];
  stroke(
    () =>
      links.forEach(([p, q]) => {
        ctx.moveTo(...p);
        ctx.lineTo(...q);
      }),
    { color: P.line, alpha: a, width: 2.5 },
  );
  stroke(
    () =>
      cells.forEach(([cx, cy]) =>
        ctx.roundRect(cx - CONCEPT_W / 2, cy - CONCEPT_H / 2, CONCEPT_W, CONCEPT_H, 6),
      ),
    { color: P.ink, alpha: a, width: 2.5 },
  );
  dot(x, y - MODEL_RISE, 6, { color: P.ink, alpha: a });
  if (flowing > 0)
    flowAlong([links[0][0], links[0][1], links[1][0], links[1][1]], flowClock(t) - given, 6, {
      color: P.ink,
      alpha: a * flowing,
    });
}
/* 04.4 The model: concepts and structure. The one of the right size stands with the statement; one too big, with
 * concepts no one needs, joins at its right, and one too small, which drops the meaning on the way, at its left. The
 * three stand at one pitch. The first stands MODEL_LEAD px left of the centre, less MODEL_SEAT, from its first word,
 * and the second joins it there, so no shown name moves as the pair forms (EN-R19-03): centred alone, the first glided
 * 227 px left on the second's words and back on the third's. The seat and the row's end are set by the picture's weight
 * (MODEL_SEAT, MODEL_END). The three spread to their places as the third joins: standing in those places from the first
 * word, the pair would stand 106 px right of the centre in English and 176 px in Chinese for about 3 s. The point that
 * runs along the first model's structure runs the way the spread carries it, so it gives its pace up to the spread's
 * and is never seen faster than a glide (605 px/s in Chinese, 556 in English, over the spread of 196 px). Each model's
 * name centres on it from its first word, its qualifier under it, and the names of the row hang from one line under its
 * tallest model, the grid. */
const MODEL_PITCH = 450,
  MODEL_LEAD = 196,
  MODEL_SEAT = L(8, 20),
  MODEL_END = L(-50, -60),
  MODEL_Y = 620,
  MODEL_BOX_W = 260,
  MODEL_BOX_H = 150,
  MEANING_DX = 44,
  MEANING_UP = 30,
  MEANING_DOWN = 40,
  MEANING_FALL = MEANING_UP + MEANING_DOWN;
export function modelStage(s, t, c, g) {
  const way = MODEL_LEAD - MODEL_SEAT + MODEL_END,
    s3 = glideShare(t, c.small + 0.05, way, 0.6),
    Y = MODEL_Y,
    under = rowNameTop([Y + MODEL_RISE + CONCEPT_H / 2, Y + MODEL_BOX_H / 2, Y + CONCEPT_H / 2]),
    first = FRAME_AXIS + MODEL_END - way * (1 - s3),
    xs = [FRAME_AXIS + MODEL_END - MODEL_PITCH, first, first + MODEL_PITCH],
    bigAt = c.big + 0.25,
    row = { alpha: g, align: "center" };
  const enough = g * named(t, c.enough);
  enoughModel(
    t,
    xs[1],
    Y,
    enough,
    ramp(t, c.structure, 0.4),
    glideYield(t, c.small + 0.05, way, 0.6),
  );
  termRow(
    t,
    [word("just-enough")],
    [c.enough],
    [word("concepts-and-structure")],
    [c.concepts],
    xs[1],
    under,
    row,
  );
  const big = g * named(t, bigAt);
  modelGrid(xs[2] - MODEL_BOX_W / 2, Y - MODEL_BOX_H / 2, MODEL_BOX_W, MODEL_BOX_H, {
    alpha: big,
    color: P.ink,
  });
  termRow(
    t,
    [word("bigger-than-it-needs-to-be")],
    [bigAt],
    [word("concepts-they-do-not-need")],
    [c.unneeded],
    xs[2],
    under,
    row,
  );
  const small = g * named(t, c.small),
    lost = glideShare(t, c.lost + 0.05, MEANING_FALL, 0.9);
  box(xs[0] - CONCEPT_W / 2, Y - CONCEPT_H / 2, CONCEPT_W, CONCEPT_H, {
    stroke: P.ink,
    alpha: small,
    radius: 6,
    width: 2.5,
  });
  // The meaning does not fit the small model: it sits on its edge and falls away when it is lost.
  dot(xs[0] + MEANING_DX, mix(Y - MEANING_UP, Y + MEANING_DOWN, lost), 6, {
    color: P.ink,
    alpha: small * (1 - lost),
  });
  termRow(
    t,
    [word("too-small")],
    [c.small],
    [word("the-meaning-is-lost")],
    [c.lost],
    xs[0],
    under,
    row,
  );
}
/* Half the width of a term row centred on its mark, its qualifier under the term: what a group's centring takes for a
 * name wider than its mark. */
export const rowHalf = (term, qual = []) =>
  Math.max(measure(term.join("")), qual.length ? measure(qual.join(""), NOTE) : 0) / 2;
/* The Change: a document that holds the intent at its head and, on their words, its three fields. The intent is
 * INTENT_W by INTENT_H, INTENT_X in from the Change's left and INTENT_Y under its top; each field rule is FIELD_PAD in
 * from the left, the middle one ending FIELD_SHORT sooner, the others FIELD_END sooner. */
export const CHANGE_W = 150,
  CHANGE_H = 240;
const INTENT_W = 46,
  INTENT_H = 58,
  INTENT_X = 52,
  INTENT_Y = 26,
  FIELD_PAD = 24,
  FIELD_SHORT = 52,
  FIELD_END = 28,
  FIELD_GAP = 90,
  FIELD_CLEAR = 14,
  CHANGE_Y = 440;
const fieldNames = () => [word("what-is-to-be-solved"), word("why"), word("what-counts-as-solved")];
const fieldY = (y, i) => y + CHANGE_H * (0.42 + i * 0.19);
export function changeDocument(x, y, { alpha = 1, fields = [1, 1, 1], intent = 1 } = {}) {
  documentIcon(x, y, CHANGE_W, CHANGE_H, { alpha, rows: 0 });
  documentIcon(x + INTENT_X, y + INTENT_Y, INTENT_W, INTENT_H, {
    alpha: alpha * intent,
    rows: 2,
    fold: false,
  });
  fields.forEach((f, i) => {
    if (f > 0.01)
      stroke(
        () => {
          ctx.moveTo(x + FIELD_PAD, fieldY(y, i));
          ctx.lineTo(x + CHANGE_W - (i === 1 ? FIELD_SHORT : FIELD_END), fieldY(y, i));
        },
        { color: P.ink, alpha: alpha * f, width: 3 },
      );
  });
}
/* The Change's name in 04.4, its term and qualifier. */
const changeName = () => [[word("one-official-change-2")], [word("only-there")]];
/* Where the Change's left edge stands in 04.4 at t, the place 04.5 carries it from. The group spans the Change's name
 * where it is wider than the document, at either side, and the field names: it reaches `over` left of the Change and
 * right to the end of its name or of the widest field name. The Change stands centred alone, then glides once to where
 * the finished group stands centred, the glide ending as the first field name begins to show, so each field name
 * stands in its place from its words. */
function changeX(t, c) {
  const [term, qual] = changeName(),
    over = Math.max(0, rowHalf(term, qual) - CHANGE_W / 2),
    alone = CHANGE_W + over,
    whole = Math.max(alone, ...fieldNames().map((v) => CHANGE_W + FIELD_GAP + measure(v))),
    way = (whole - alone) / 2,
    reach = mix(alone, whole, glideShare(t, c.f1 - 0.15 - glideTime(way, 0.7), way, 0.7));
  return FRAME_AXIS - (reach - over) / 2;
}
/* 04.4 One Change: the intent, named, moves into a Change, which is named with "only there"; then its three fields
 * arrive on their words, each a row of the document linked to its name at the right. The Change stands centred while
 * it is alone, the intent named at its left and moving into it; just before the first field is named, the Change
 * glides once with its name to stand centred together with all three field names, which then arrive in place. */
const INTENT_FROM_X = 190,
  INTENT_FROM_Y = 150;
export function changeStage(s, t, c, g) {
  const names = fieldNames(),
    [term, qual] = changeName(),
    ats = [c.f1, c.f2, c.f3],
    alone = FRAME_AXIS - CHANGE_W / 2,
    DX = changeX(t, c),
    DY = CHANGE_Y,
    FX = DX + CHANGE_W + FIELD_GAP,
    // The intent's way, from its place to the head of the Change as the Change stands alone.
    // It sets off as the Change's word begins, so it stands in the Change's head within half a second of the Change.
    // Its way from (alone - 190, DY + 150) to (alone + 52, DY + 26) as the Change stands alone: 242 px across and 124
    // up; the Change may stand further left once its fields are named, so the way allows for that too.
    into = glideShare(
      t,
      c.change - 0.1,
      Math.hypot(INTENT_FROM_X + INTENT_X + Math.max(0, alone - DX), INTENT_FROM_Y - INTENT_Y),
      0.7,
    ),
    fields = ats.map((at) => ramp(t, at - 0.15, 0.4));
  changeDocument(DX, DY, { alpha: g * named(t, c.change), fields, intent: 0 });
  // The intent travels from its place into the head of the Change.
  const ix = mix(alone - INTENT_FROM_X, DX + INTENT_X, into),
    iy = mix(DY + INTENT_FROM_Y, DY + INTENT_Y, into),
    meant = g * named(t, c.intent);
  documentIcon(ix, iy, INTENT_W, INTENT_H, { alpha: meant, rows: 2, fold: false });
  // Its name goes with it toward the Change, one gap under it, and fades over the first third of its way, well before
  // it would meet the Change's outline; the Change's own name takes over from there.
  nameText(word("the-intent"), ix + INTENT_W / 2, iy + INTENT_H + NAME_GAP, {
    valign: "top",
    alpha: meant * (1 - ramp(t, c.change - 0.05, 0.3)),
  });
  // The Change is named under it from its first word; "only there" joins under its name.
  termRow(t, term, [c.change], qual, [c.only], DX + CHANGE_W / 2, DY + CHANGE_H + NAME_GAP, {
    alpha: g,
    align: "center",
  });
  names.forEach((v, i) => {
    link(DX + CHANGE_W, fieldY(DY, i), FX - FIELD_CLEAR, fieldY(DY, i), {
      alpha: g * fields[i],
      draw: { t, at: ats[i] + 0.05 },
    });
    nameText(v, FX, fieldY(DY, i), { align: "left", alpha: g * listIn(t, ats, i), set: "fields" });
  });
}
/* 04.5 One copy: the Change and, at its left, a person and an Agent who pick the work up later; each reads it along
 * a link, and what they read is the same. The readers' name and the Change's hang from one line under the lower of
 * their marks, the Agent. The readers and what they read join the Change where they stand: the group stands still midway
 * between where the readers and the Change, and the whole with what they read, would be centred, so no name moves as
 * they join (EN-R16-05). The stage stands on under 04.5's heading until its first example is named. */
const READER_OFFSET = 250,
  READER_AGENT_Y = 666,
  AGENT_R = 22,
  READ_GAP = 10,
  LINK_FROM_PERSON = 34,
  LINK_FROM_AGENT = 26,
  PERSON_LINK_Y = 90,
  AGENT_LINK_Y = 160,
  SAME_DROP = 120;
export function readersStage(s, t, c, g) {
  // The English readers' name is their noun, and its relative clause joins under it as a smaller gloss on its own
  // words, so no line ends on "who".
  const readers = [word("everyone")],
    readersQual = en ? [word("who-picks-up-the-work")] : [],
    same = word("the-same-thing"),
    term = [word("the-change")],
    qual = [word("one-copy")],
    // The group's reach from the Change's left edge: the readers' name to the left, the Change or its name to the
    // right, and what they read beyond it.
    left = READER_OFFSET + rowHalf(readers, readersQual),
    right = Math.max(CHANGE_W, CHANGE_W / 2 + rowHalf(term, qual)),
    read = CHANGE_W + NAME_GAP + READ_GAP + measure(same),
    seat = FRAME_AXIS + (2 * left - right - read) / 4,
    // Chinese carries the Change from where 04.4 left it to its seat by the structural glide from the cut, since its
    // 04.4 place is 289 px away and a jump at the cut would move the named figure in one frame; English, whose 04.4
    // place is near its seat, stands it there from the cut (EN-R16-05).
    cut = c.first5 + STAGE_CUT,
    from = L(changeX(cut, c), seat),
    arrive = glideShare(t, cut, seat - from),
    DX = mix(from, seat, arrive),
    DY = CHANGE_Y,
    RX = seat - READER_OFFSET,
    AY = READER_AGENT_Y,
    names = mix(rowNameTop([DY + CHANGE_H]), rowNameTop([AY + AGENT_R, DY + CHANGE_H]), arrive),
    who = g * named(t, c.readers),
    reading = g * named(t, c.same);
  changeDocument(DX, DY, { alpha: g });
  // What the cut brings inks in from it: the qualifier, and in English the Change's shorter name; the Chinese name is
  // 04.4's own and stands on.
  termRow(t, term, [L(c.change, cut + 0.15)], qual, [cut + 0.15], DX + CHANGE_W / 2, names, {
    alpha: g,
    align: "center",
  });
  person(RX, FRAME_CY, { alpha: who, size: 1.1 });
  agent(RX, AY, { alpha: who });
  termRow(t, readers, [c.readers], readersQual, [c.readersWho], RX, names, {
    alpha: g,
    align: "center",
  });
  // The person's link runs level into the Change; the Agent's turns up to its lower row.
  for (const [x, y, to, k] of [
    [RX + LINK_FROM_PERSON, DY + PERSON_LINK_Y, DY + PERSON_LINK_Y, 0],
    [RX + LINK_FROM_AGENT, AY, DY + AGENT_LINK_Y, 0.5],
  ])
    link(x, y, DX, to, {
      route: "hvh",
      alpha: reading,
      draw: { t, at: c.same + 0.05 },
      flow: flowClock(t, k),
    });
  nameText(same, DX + CHANGE_W + NAME_GAP + READ_GAP, DY + SAME_DROP, {
    align: "left",
    alpha: reading,
  });
}
