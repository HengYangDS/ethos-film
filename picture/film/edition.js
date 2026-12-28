/* The film's own per-edition values: the edition flag, the cue phrases the picture matches in
 * the narration, and the layout sizes, times and offsets the two editions set apart. The drawn
 * words are picture words: each edition declares them in content/<code>/picture.json and the
 * modules read them with word(id) from filmkit/timeline.js. */

import { film } from "filmkit/timeline.js";
export const en = film.edition === "en";
export const L = (zh, english) => (en ? english : zh);
