import { listIn as listInLibrary, speaking as speakingLibrary } from "filmkit/naming/lists.js";
import { layout } from "filmkit/canvas.js";
import { ring } from "../drawing/strokes.js";
import { P } from "../palette.js";
import { phraseEnd, wordEnd } from "../timing/cues.js";
import { clamp, mix, ramp, soon } from "filmkit/timing/easing.js";
import { pauseHold, thoughtEnd } from "filmkit/timing/pauses.js";
import { drawShare, glideShare } from "../timing/pauses.js";
import { stageCuts } from "filmkit/timing/stages.js";
const SECOND = 0.58,
  WHOLE = 0.6;
export const listLevel = (t, ats, i, until = Infinity) => {
  // The set has been said once the last item's words have ended, and it returns to full ink from then. It is whole again
  // within that item's own thought, WHOLE seconds before the thought ends or a stage cut later in the thought takes its
  // stage, so it is seen whole before it leaves and the return never waits through the pause for a next thought that
  // may already show another stage: when the last item's words end too close to that end, the set returns as its last
  // item arrives, quickly enough to settle before the pause.
  const last = ats.at(-1),
    spoken = wordEnd.get(last) ?? last;
  const cut = Math.min(
    ...[...(stageCuts.get(layout.scene) ?? [])].filter((c) => c > last && c < thoughtEnd(last)),
  );
  const end = Math.min(thoughtEnd(last), cut);
  const done = Math.max(last - 0.1, Math.min(spoken, end - WHOLE - 0.4)),
    back = Math.min(0.4, Math.max(0.15, end - 0.05 - done));
  // An item dims when the next one arrives, unless the set is whole again before that dim could settle.
  const dims = i + 1 < ats.length && done - ats[i + 1] > 0.6;
  const level =
    i + 1 < ats.length
      ? mix(
          mix(1, SECOND, dims ? ramp(t, pauseHold(ats[i + 1] - 0.15, 0.3), 0.3) : 0),
          1,
          ramp(t, done, back),
        )
      : 1;
  return level * (1 - ramp(t, pauseHold(until, 0.4), 0.4));
};
export const saidShare = (t, ats, length = null) =>
  ats.reduce(
    (v, at) =>
      v +
      (length === null ? soon(t, at + 0.05, 0.35) : drawShare(t, at + 0.05, length / ats.length)),
    0,
  ) / ats.length;
export function beats(t, x, y, r, ats, { color = P.ink, alpha = 1 } = {}) {
  const flash = Math.max(
    0,
    ...ats.map((at) => {
      const p = clamp((t - at - 0.05) / 0.5);
      return p > 0 && p < 1 ? Math.sin(Math.PI * p) : 0;
    }),
  );
  if (flash > 0) ring(x, y, r, { color, alpha: alpha * flash * 0.5, width: 3.5 });
}
export const building = (t, ats, step = 48, lead = 0.1) =>
  step * ats.slice(1).reduce((v, at) => v + 1 - glideShare(t, at - lead, step), 0);
export function reachAt(t, base, parts, duration = 0.7) {
  let reach = base,
    now = base;
  for (const [at, v] of [...parts].sort((a, b) => a[0] - b[0])) {
    if (v <= reach) continue;
    now += (v - reach) * glideShare(t, at + 0.05, (v - reach) / 2, duration);
    reach = v;
  }
  return now;
}
export function lastingReach(parts, lasting = 2) {
  const sorted = [...parts].sort((a, b) => a[0] - b[0]),
    held = [];
  let reach = -Infinity;
  sorted.forEach(([at, far], k) => {
    reach = Math.max(reach, far);
    if ((sorted[k + 1]?.[0] ?? Infinity) - at >= lasting) held.push(reach);
  });
  return [Math.min(...held), Math.max(...held)];
}
export const listIn = (t, ats, i, until = Infinity) => listInLibrary(t, ats, i, until, listLevel);
export const speaking = (t, ats, i) => speakingLibrary(t, ats, i, phraseEnd);
