import { STAGE_CUT, stageCuts, stageIn, stageOut } from "filmkit/timing/stages.js";
import { layout } from "filmkit/canvas.js";
import { shifted, standing } from "../framing/standing.js";
import { mix } from "filmkit/timing/easing.js";
import { glideShare, glideTime } from "./pauses.js";
const declareCut = (at) => {
  const id = layout.scene;
  if (id === null) return;
  const v = stageCuts.get(id) ?? new Set();
  v.add(at);
  stageCuts.set(id, v);
};
const LEAD = 1.6,
  SETTLED = 0.2;
export function standStages(s, t, stages) {
  const alphaOf = (v, t) =>
    v.alpha?.(t) ??
    (v.at == null ? 1 : stageIn(t, v.at)) * (v.until == null ? 1 : stageOut(t, v.until));
  // A glide that must have settled by `at` sets off on the last word that begins early enough, as the film's other
  // glides that make room do, and no more than LEAD seconds before it. It settles SETTLED seconds before `at` at the
  // latest, so the picture is seen standing still before what arrives moves in, and the two read as two motions.
  const lead = (at, way) => {
    const need = at - glideTime(way) - SETTLED;
    let start = need;
    for (const w of s.words) {
      if (w.start > need) break;
      if (w.start >= at - LEAD) start = w.start;
    }
    return start;
  };
  // A stage that keeps another's marks comes in from that stage's place at their cut.
  const placeOf = (key) => {
    const v = stages[key];
    if (v.dy !== undefined) return () => v.dy;
    const span = [v.at ?? s.start, v.until == null ? s.end : v.until + STAGE_CUT],
      start = v.keeps ? placeOf(v.keeps)(span[0] + STAGE_CUT - 1e-3) : 0;
    return standing(
      `${s.id}/${key}`,
      (t) => {
        const a = alphaOf(v, t);
        if (a > 0) v.draw(t, a);
      },
      span,
      { held: v.held ?? [], lead, start },
    );
  };
  // A `dx` given as steps, [[at, px], ...], stands at the first px and glides to each next one so that it has settled
  // by its `at`, setting off on a word as a state's glide does.
  const acrossOf = (key, t) => {
    const dx = stages[key].dx;
    if (Array.isArray(dx))
      return dx.reduce((x, [at, px], i) => {
        if (i === 0) return px;
        const way = px - dx[i - 1][1];
        return x + way * glideShare(t, lead(at, Math.abs(way)), way);
      }, 0);
    return typeof dx === "function" ? dx(t) : (dx ?? 0);
  };
  for (const [key, v] of Object.entries(stages)) {
    const a = alphaOf(v, t);
    if (a <= 0) continue;
    const cut = (v.at ?? s.start) + STAGE_CUT,
      own = placeOf(key),
      [x0, y0] = v.keeps
        ? [acrossOf(v.keeps, cut - 1e-3), placeOf(v.keeps)(cut - 1e-3)]
        : [acrossOf(key, cut), own(cut)],
      share = glideShare(t, cut, Math.hypot(acrossOf(key, cut) - x0, own(cut) - y0));
    shifted(mix(x0, acrossOf(key, t), share), mix(y0, own(t), share), () => v.draw(t, a));
  }
}
