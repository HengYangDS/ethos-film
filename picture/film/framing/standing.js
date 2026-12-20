/* Standing: the vertical offset that stands a stage's drawn content on the frame's centre, derived from its own
 * drawing rather than set by hand.
 *
 * A candidate for the engine: it names nothing of a film. A caller gives a stage's draw, the times it stands through,
 * the boxes of what stands with it but does not move with it, the frame's centre and the band its content keeps to;
 * it gets back the offset. The picture gate judges a still state by the box of everything its scene paints at reading
 * ink, clipped to the content band, and refuses one whose centre stands more than 50 px off the centre for 2 s; this
 * module draws the stage into a measuring context at samples through its span, keeps the samples that stand still as
 * long as the gate's states do, and solves the offset that leaves their worst centre nearest the frame's. Where it
 * would join the engine: the preview exposing the gate's own box to a film, so the measure here would be the gate's
 * rather than this estimate of it (text by its advance width and a fixed share of its size above and below its
 * middle). The gate's own audit stays the acceptance. */

import { ctx, layout, measuring, sceneFade, setDrawing } from "filmkit/canvas.js";
import { wordFade } from "filmkit/canvas.js";
import { measuringContext } from "filmkit/framing/measuring.js";
import { mix } from "filmkit/timing/easing.js";
import { glideShare, glideTime } from "../timing/pauses.js";
/* The drawing context the frame is drawn into, kept from load: a measuring pass may already have swapped in a context of
 * its own (the search for a scene's first legible label), and text is measured by the faces the frame is drawn in, so
 * that a name wraps here as it wraps on screen. */
const SCREEN = ctx;
/* Samples every STEP seconds; a still state keeps every edge within STEADY px for STILL seconds or more, a little less
 * than the gate's 2 s, so a state that only just reaches its limit is weighed, and a shorter one is not. */
const STEP = 0.1,
  STEADY = 4,
  STILL = 1.8;
/* A stage glides less than MOVE px at a time: a shown name travelling 100 px or more under speech is a move the
 * film's review notes (round 21, zh-R21-01 and EN-R21-03), and a stage seated once from its cut is preferred. */
const MOVE = 96;
/* The gate also refuses a picture whose lit box stands more than 12% of the frame's height, 130 px, off the centre for
 * 2 s of speech; what builds up before a still state stands more than RUN px off it for less than RUN_FOR seconds. */
const RUN = 120,
  RUN_FOR = 1.5;
/* What each draw paints, measured apart, in the coordinates it draws in: `strong`, the box of its paints at reading
 * contrast, [left, top, right, bottom], and `seen`, of every paint above 0.15 opacity, each null where there is none. */
function survey(draws) {
  const saved = { ctx, layout, sceneFade, wordFade, measuring },
    meter = measuringContext(),
    estimate = meter.measureText;
  meter.measureText = (v) => {
    SCREEN.save();
    SCREEN.font = meter.font;
    SCREEN.letterSpacing = meter.letterSpacing;
    const width = SCREEN.measureText(v).width;
    SCREEN.restore();
    const left = meter.textAlign === "center" ? width / 2 : meter.textAlign === "right" ? width : 0;
    return {
      ...estimate(v),
      width,
      actualBoundingBoxLeft: left,
      actualBoundingBoxRight: width - left,
    };
  };
  const boxes = [];
  try {
    for (const draw of draws) {
      meter.marks.strong = null;
      meter.marks.seen = null;
      setDrawing({
        ctx: meter,
        measuring: true,
        layout: { texts: [], draws: [], scene: saved.layout.scene },
        sceneFade: 1,
        wordFade: 1,
      });
      meter.setTransform(1, 0, 0, 1, 0, 0);
      meter.save();
      draw();
      meter.restore();
      const { strong, seen } = meter.marks;
      boxes.push({ strong: strong && [...strong], seen: seen && [...seen] });
    }
  } finally {
    setDrawing(saved);
  }
  return boxes;
}
/* The box of what `draw` paints at reading contrast, or null. */
export const inkBox = (draw) => survey([draw])[0].strong;
/* The still states among `boxes` (one every STEP seconds from the first of `times`): runs of boxes whose every edge
 * stays within STEADY px of the run's first, lasting STILL seconds or more, each with its samples' indexes. A single
 * sample that departs while the next returns is a mark dipping under reading contrast for a moment (a flow's point, a
 * beat), which the gate's box of lit paints does not see, and stays in the run. Where none does, every drawn sample
 * makes one state. */
function stillStates(boxes) {
  const states = [];
  let run = [];
  const close = () => {
    if (run.length * STEP >= STILL) states.push(run);
    run = [];
  };
  const near = (box, i) => box && box.every((edge, k) => Math.abs(edge - boxes[i][k]) <= STEADY);
  boxes.forEach((box, i) => {
    if (!box) return close();
    if (run.length && !near(box, run[0]) && !near(boxes[i + 1], run[0])) close();
    run.push(i);
  });
  close();
  if (!states.length) states.push(boxes.flatMap((box, i) => (box ? [i] : [])));
  return states.filter((v) => v.length);
}
const schedules = new Map();
/* Where the stage `key` stands, as a function of t that gives its vertical offset in whole px. `draw(t)` draws the
 * stage as at t into the current context, `span` is [from, to], the times it may stand through (a sample where it
 * draws nothing is skipped), `held` the boxes of what stands with it in the frame without moving with it (or a
 * function that returns them, called only when the place is derived), `centre` the frame's centre line, `band` the
 * rows the gate measures in, `within` the distance from the centre each still state keeps to where it can (the gate's
 * 50 px less a margin for this estimate), `limits` the rows the moved content keeps to, where it stood inside them (a
 * name stands above the captions' band at 920 px under the scene camera's push of up to 2% about y 500, which takes
 * 910 px to 918, less the 6 px a name that rises into its place makes between two samples, a rise of 160 px/s), and
 * `lead(at, way)` when a glide of `way` px that must have settled by `at` sets off (by default as late as it can), and
 * `start` the offset the stage comes in from (the place of a stage it keeps across its cut, else 0).
 * Each still state's centre is that of its box joined to the held boxes and clipped to the band. The stage is seated
 * once, from its cut, at an offset that keeps every state within reach where one does. Where a state that arrives
 * cannot be reached from where the stage stands, the stage glides by the least way that reaches it, under MOVE px, and
 * settles before the state begins to arrive, so what arrives takes its place in a picture already standing still; the
 * glide advances in voice time, so it rests in the quiet between thoughts. The motion after the last still state, a
 * mark that drops or leaves, is weighed by the limits alone. A state out of reach of every offset takes the one that
 * leaves it nearest the centre; the limits are kept before the centre. Derived once for each key. */
export function standing(
  key,
  draw,
  [from, to],
  {
    held = [],
    centre = 510,
    band = [120, 919],
    within = 40,
    limits = [120, 904],
    lead = (at, way) => at - glideTime(way),
    start = 0,
  } = {},
) {
  if (schedules.has(key)) return schedules.get(key);
  const fixed = (typeof held === "function" ? held() : held).filter(Boolean),
    times = [];
  for (let t = from + STEP / 2; t < to; t += STEP) times.push(t);
  const surveyed = survey(times.map((t) => () => draw(t))),
    // A box of the stage joined to what stands with it, as the gate sees the frame.
    joined = (b) =>
      b && [
        Math.min(b[0], ...fixed.map((h) => h[0])),
        Math.min(b[1], ...fixed.map((h) => h[1])),
        Math.max(b[2], ...fixed.map((h) => h[2])),
        Math.max(b[3], ...fixed.map((h) => h[3])),
      ],
    // A state is still as the gate judges it, by the joined box at reading ink.
    states = stillStates(surveyed.map(({ strong }) => joined(strong)));
  // The parts the stage is weighed in: each still state with its arrival (the samples since the part before it), and
  // the samples after the last, unweighed by the centre.
  // A state ends where what arrives next is first seen above or below its joined box, though not yet at reading ink.
  const parts = states.map((state) => {
    const [, top, , bottom] = joined(surveyed[state[0]].seen);
    const kept = state.filter((i, k) =>
      state.slice(0, k + 1).every((j) => {
        const seen = joined(surveyed[j].seen);
        return seen[1] >= top - STEADY && seen[3] <= bottom + STEADY;
      }),
    );
    return { state: kept, last: kept.at(-1) };
  });
  if (parts.length && parts.at(-1).last < times.length - 1)
    parts.push({ state: null, last: times.length - 1 });
  // Each part's range: the offsets that keep its arrival, its own samples and those of the part before it (which the
  // stage carries while it glides to this part's place) within the limits; and its reach within that range, the
  // offsets that keep every box of its state within `within` of the centre and, where some of those can, what arrives
  // before it off by more than RUN for less than RUN_FOR, as [least, most].
  const ranges = parts.map((part, n) => {
    const first = n > 1 ? parts[n - 2].last + 1 : 0,
      seen = surveyed.slice(first, part.last + 1).flatMap((v) => (v.seen ? [v.seen] : [])),
      lo = seen.length ? Math.ceil(Math.min(0, limits[0] - Math.min(...seen.map((b) => b[1])))) : 0,
      hi = seen.length
        ? Math.floor(Math.max(0, limits[1] - Math.max(...seen.map((b) => b[3]))))
        : 0,
      arrives = times[n ? parts[n - 1].last + 1 : 0] - STEP / 2;
    if (!part.state) return { lo, hi, reach: [lo, hi], arrives };
    const worst = (dy, samples) =>
      Math.max(
        0,
        ...samples.map((i) => {
          const b = surveyed[i].strong,
            y0 = Math.min(b[1] + dy, ...fixed.map((h) => h[1])),
            y1 = Math.max(b[3] + dy, ...fixed.map((h) => h[3]));
          return Math.abs((Math.max(band[0], y0) + Math.min(band[1], y1)) / 2 - centre);
        }),
      );
    // What arrives before the state, built up at the state's offset, stands no longer than RUN_FOR seconds at a time
    // more than RUN px off the centre where it can.
    const arrival = [];
    for (let i = n ? parts[n - 1].last + 1 : 0; i < part.state[0]; i++)
      if (surveyed[i].strong) arrival.push(i);
    const longest = (dy) => {
      let most = 0,
        run = 0;
      arrival.forEach((i, k) => {
        run = worst(dy, [i]) > RUN ? (k && arrival[k - 1] === i - 1 ? run : 0) + STEP : 0;
        most = Math.max(most, run);
      });
      return most;
    };
    let reach = null,
      kept = null,
      nearest = Math.min(hi, Math.max(lo, 0));
    for (let dy = lo; dy <= hi; dy++) {
      const off = worst(dy, part.state);
      if (off <= within) reach = reach ? [reach[0], dy] : [dy, dy];
      if (off <= within && longest(dy) < RUN_FOR) kept = kept ? [kept[0], dy] : [dy, dy];
      if (off < worst(nearest, part.state) - 0.25) nearest = dy;
    }
    return { lo, hi, reach: kept ?? reach ?? [nearest, nearest], arrives };
  });
  // The phases: each run of parts that one offset reaches. The first stands at the offset of its reach nearest `start`,
  // so a stage that keeps another's marks glides the least across their cut, and
  // each after it at the offset of its own reach nearest the one before, so every glide is the least the reaches allow;
  // a glide is then held under MOVE px, the phase before giving up some of its margin where its limits allow, and the
  // limits are kept before either.
  const phases = [];
  for (let n = 0; n < ranges.length;) {
    let [least, most] = ranges[n].reach,
      [lo, hi] = [ranges[n].lo, ranges[n].hi],
      m = n + 1;
    for (; m < ranges.length; m++) {
      const [a, b] = ranges[m].reach;
      if (Math.max(least, a) > Math.min(most, b)) break;
      [least, most] = [Math.max(least, a), Math.min(most, b)];
      [lo, hi] = [Math.max(lo, ranges[m].lo), Math.min(hi, ranges[m].hi)];
    }
    phases.push({ arrives: ranges[n].arrives, least, most, lo, hi });
    n = m;
  }
  const clampTo = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  phases.forEach((phase, k) => {
    const prior = phases[k - 1];
    phase.to = clampTo(prior?.to ?? start, phase.least, phase.most);
    if (!prior) return;
    prior.to = clampTo(clampTo(prior.to, phase.to - MOVE, phase.to + MOVE), prior.lo, prior.hi);
    phase.to = clampTo(clampTo(phase.to, prior.to - MOVE, prior.to + MOVE), phase.lo, phase.hi);
  });
  const steps = phases.filter((phase, k) => !k || phase.to !== phases[k - 1].to);
  // Each glide sets off where `lead` puts it, no sooner than the glide before it began, from where that glide stands.
  let place = () => steps[0]?.to ?? 0,
    since = -Infinity;
  for (const step of steps.slice(1)) {
    const before = place,
      way = Math.abs(step.to - before(step.arrives)),
      at = Math.max(since, Math.min(step.arrives, lead(step.arrives, way))),
      start = before(at);
    step.at = at;
    since = at;
    place = (t) =>
      t < at ? before(t) : mix(start, step.to, glideShare(t, at, Math.abs(step.to - start)));
  }
  schedules.set(key, place);
  return place;
}
/* Draws `draw` moved by (dx, dy). */
export function shifted(dx, dy, draw) {
  if (!dx && !dy) return draw();
  ctx.save();
  ctx.translate(dx, dy);
  try {
    return draw();
  } finally {
    ctx.restore();
  }
}
