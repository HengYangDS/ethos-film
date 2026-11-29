/** The film's own measures of the picture, over the timeline the engine derives from each script before narration
 * (`filmkit.api.derived_timeline`): the scenes that paint and the speech over an empty picture. The modules run as
 * themselves, one edition per process, because each reads the timeline of the page it loads in. */
import { derivedTimeline, openModules } from "../engine.mjs";

const timelines = new Map();

/** An edition's derived timeline, read once a process: the one the engine's checks before narration draw the picture
 * over. The composition never changes the timeline it is given. */
export function timelineOf(code) {
  if (!timelines.has(code)) timelines.set(code, derivedTimeline(code));
  return timelines.get(code);
}

/** The film's modules under picture/film/ on an edition's derived timeline, as the render page loads them. Returns
 * `render(t, onPaint)`. */
export const openEdition = (code) =>
  openModules(code, timelineOf(code), "picture/film/playback.js");

/** The scenes that paint a word while their voice runs, sampled through each segment. */
export function scenesThatPaint(composition, film) {
  const painted = new Set();
  for (const segment of film.segments)
    for (const q of [0.15, 0.5, 0.85, 1]) {
      const at = segment.voice_start + q * (segment.voice_end - segment.voice_start);
      for (const v of composition.render(at).texts) {
        if (!v.bounds.every(Number.isFinite)) throw Error(`${segment.id}: unplaced ${v.text}`);
        if (v.scene) painted.add(v.scene);
      }
    }
  return painted;
}

/** Every run of speech longer than half a second over a frame with no firm mark or word of a scene. A firm stroke or
 * fill counts for the scene that paints it, so the film's own cuts and camera apply. */
export function emptySpeech(composition, film) {
  let marks = 0;
  const count = (paint) => {
    if (paint.scene && paint.kind !== "text" && paint.alpha > 0.35) marks++;
  };
  const runs = [];
  for (const segment of film.segments) {
    let run = null;
    for (let t = segment.voice_start; t < segment.voice_end; t += 0.1) {
      marks = 0;
      const { texts } = composition.render(t, count);
      if (!marks && !texts.some((v) => v.scene && v.alpha > 0.35)) {
        run ??= { segment: segment.id, start: t, end: t };
        run.end = t + 0.1;
      } else if (run) {
        runs.push(run);
        run = null;
      }
    }
    if (run) runs.push(run);
  }
  return runs
    .filter((run) => run.end - run.start > 0.5)
    .map((run) => `${run.segment}@${run.start.toFixed(1)}`);
}
