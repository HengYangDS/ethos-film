import { HOLD, thoughtEnd, thoughtJoins, voiceTime } from "filmkit/timing/pauses.js";
import { film } from "filmkit/timeline.js";
import { units } from "./cues.js";
import { clamp, ease } from "filmkit/timing/easing.js";
const RECEDE = 0.6;
const SETTLE = 0.45;
const covered = (x) => x ** 3 - x ** 4 / 2;
const easings = (() => {
  const joins = thoughtJoins.map(([end, next]) => {
    const middle = (end + next) / 2;
    return { rest: Math.min(end + HOLD, middle), resume: Math.max(next - HOLD, middle) };
  });
  joins.forEach((j, k) => {
    j.down = Math.min(SETTLE, k ? (j.rest - joins[k - 1].resume) / 2 : j.rest);
    j.up = Math.min(SETTLE, k + 1 < joins.length ? (joins[k + 1].rest - j.resume) / 2 : SETTLE);
  });
  let taken = 0;
  for (const j of joins) {
    j.before = taken;
    taken += j.down / 2 + (j.resume - j.rest) + j.up / 2;
  }
  return joins;
})();
export const GLIDE_PACE = 450,
  GLIDE_PEAK = 435,
  GLIDE_PICKUP = 2400;
export const glideTime = (distance, least = 0.6) =>
  Math.max(
    least,
    (1.5 * Math.abs(distance)) / GLIDE_PEAK,
    Math.sqrt((6 * Math.abs(distance)) / GLIDE_PICKUP),
  );
export const glideShare = (t, at, distance, least = 0.6) =>
  ease((voiceTime(t) - voiceTime(at)) / glideTime(distance, least));
export function pacedWay(place, steps = 48) {
  let way = 0;
  for (let i = 0; i < steps; i++) {
    const [x0, y0] = place(ease(i / steps)),
      [x1, y1] = place(ease((i + 1) / steps));
    way = Math.max(way, (Math.hypot(x1 - x0, y1 - y0) * steps) / 1.5);
  }
  return way;
}
export const DRAW_PACE = 820;
export const drawTime = (length, least = 0.4) =>
  Math.max(
    least,
    (1.5 * Math.abs(length)) / DRAW_PACE,
    Math.sqrt((6 * Math.abs(length)) / GLIDE_PICKUP),
  );
export const drawShare = (t, at, length, least = 0.4) =>
  ease((voiceTime(t) - voiceTime(at)) / drawTime(length, least));
export const DRAW_LEAD = 0.35;
export function drawStart(at, length, least = 0.4, lead = DRAW_LEAD) {
  const need = drawTime(length, least),
    whole = voiceTime(thoughtEnd(at) + HOLD) - 1e-3,
    fits = (start) => voiceTime(start) + need <= whole;
  if (fits(at)) return at;
  let fitting = at - lead,
    late = at;
  if (!fits(fitting)) return fitting;
  for (let i = 0; i < 20; i++) {
    const middle = (fitting + late) / 2;
    if (fits(middle)) fitting = middle;
    else late = middle;
  }
  return fitting;
}
export function glideStart(at, distance, least = 0.6, lead = DRAW_LEAD) {
  const need = glideTime(distance, least),
    whole = voiceTime(thoughtEnd(at) + HOLD) - 1e-3,
    fits = (start) => voiceTime(start) + need <= whole;
  if (fits(at)) return at;
  let fitting = at - lead,
    late = at;
  if (!fits(fitting)) return fitting;
  for (let i = 0; i < 20; i++) {
    const middle = (fitting + late) / 2;
    if (fits(middle)) fitting = middle;
    else late = middle;
  }
  return fitting;
}
export const glideYield = (t, at, distance, least = 0.6) =>
  (glideShare(t, at, distance, least) * Math.abs(distance)) / GLIDE_PEAK;
const YIELD_STEPS = 48;
export function crossYield(t, at, distance, least = 0.6) {
  const time = glideTime(distance, least),
    parts = clamp((voiceTime(t) - voiceTime(at)) / time) * YIELD_STEPS,
    // The glide moves at 6 × its way / its time × u(1 − u) at the share u of its time.
    peak = (6 * Math.abs(distance)) / (time * GLIDE_PEAK),
    rate = (i) => {
      const u = i / YIELD_STEPS;
      return 1 - Math.sqrt(Math.max(0, 1 - (peak * u * (1 - u)) ** 2));
    };
  let given = 0;
  for (let i = 0; i < parts; i++) {
    const part = Math.min(1, parts - i);
    given += part * rate(i) + ((rate(i + 1) - rate(i)) * part * part) / 2;
  }
  return (given * time) / YIELD_STEPS;
}
export const yieldingShare = (t, at, distance, least, given) =>
  ease((voiceTime(t) - voiceTime(at) - (given(t) - given(at))) / glideTime(distance, least));
const RIDE_RAMP = 0.5;
export const glideSteps = (t, first, steps, least = 0.7) => {
  const v = voiceTime(t),
    cruise = GLIDE_PEAK * RIDE_RAMP,
    way = (i) => steps[i][1] - (i ? steps[i - 1][1] : first),
    startOf = (i) => voiceTime(steps[i][0] + 0.05);
  let place = first;
  for (let k = 0; k < steps.length;) {
    const origin = k ? steps[k - 1][1] : first,
      start = startOf(k);
    // The steps of this move: each further step the same way whose time comes before the move so far would end.
    let last = k,
      whole = Math.abs(way(k)),
      time = glideTime(whole, least);
    while (
      last + 1 < steps.length &&
      way(last + 1) * way(k) > 0 &&
      startOf(last + 1) < start + time
    ) {
      last++;
      whole = Math.abs(steps[last][1] - origin);
      time = whole < cruise ? glideTime(whole, least) : whole / GLIDE_PEAK + RIDE_RAMP;
    }
    const at = Math.max(0, Math.min(time, v - start));
    const share =
      last === k || whole < cruise
        ? ease(at / time)
        : (at < RIDE_RAMP
            ? cruise * covered(at / RIDE_RAMP)
            : at > time - RIDE_RAMP
              ? whole - cruise * covered((time - at) / RIDE_RAMP)
              : cruise / 2 + GLIDE_PEAK * (at - RIDE_RAMP)) / whole;
    place += (steps[last][1] - origin) * share;
    k = last + 1;
  }
  return place;
};
