/* Stage cuts: one stage hands the picture to the next on a word, and where each stage stands. The cuts from ddwg-film
 * v1.0.0 (c4e8aac), picture/film.js. */

import { layout } from "../canvas.js";
import { shifted, standing } from "../framing/standing.js";
import { mix } from "./easing.js";
import { glideShare, glideTime } from "./pauses.js";

/* Within a scene one stage hands the picture to the next in a cut on the word that names the incoming stage's first
 * mark: the outgoing stage holds its words and marks until 0.18 s after that word begins, and the incoming stage
 * replaces it from that frame. The two stages never stand together, so no label meets the other stage's marks and
 * nothing ghosts, and the frame never passes through bare ground. */
export const STAGE_CUT = 0.18;
/* Every cut a scene declares is kept per scene, so a list can be whole again before the stage that holds it leaves. */
export const stageCuts = new Map();
const declareCut = (at) => {
  const id = layout.scene;
  if (id === null) return;
  const v = stageCuts.get(id) ?? new Set();
  v.add(at);
  stageCuts.set(id, v);
};
export const stageOut = (t, word) => {
  declareCut(word + STAGE_CUT);
  return t < word + STAGE_CUT ? 1 : 0;
};
export const stageIn = (t, word) => {
  declareCut(word + STAGE_CUT);
  return t < word + STAGE_CUT ? 0 : 1;
};
/* A scene's stages drawn where they stand: each moved up or down by the offset derived from its own drawing
 * (framing/standing.js), so that its still states stand on the frame's centre as it builds, and across by its `dx`:
 * in px, as a function of t, or as steps, [[at, px], ...]. `stages` maps each stage's key to { at, until, draw, dx,
 * dy, held, keeps, alpha }: `at` and `until` are the words its own cut and the next stage's fall on (null where the
 * scene's start or end bounds it), `draw(t, a)` draws it at alpha a, `alpha(t)` replaces the alpha the two cuts give,
 * `dy` replaces the derived offset, `held()` returns the boxes of what stands in the frame with it without moving (a
 * docked index, a heading), and `keeps` names the stage before it whose marks it keeps across their cut: its place,
 * across and up or down, glides from where that stage stood at the cut to its own from the cut, so nothing it keeps
 * jumps. Every stage whose alpha at t is above 0 is drawn. A stage that must move within its span to keep a state that
 * arrives on the centre sets off on a word before it, so the state arrives in a picture standing still
 * (framing/standing.js `lead`). */
const LEAD = 1.6,
  // The film's review counts a name as standing between two glides once it stands for 0.15 s (round 21, zh-R21-01).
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
