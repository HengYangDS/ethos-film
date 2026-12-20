/* Chapters: the card each chapter opens on, the running head that takes its place, the start of the chapter's first
 * scene after it and the Illustrative chip of the head band. */

import { illustrative as illustrativeLibrary } from "filmkit/framing/chapters.js";
import { pill } from "../drawing/symbols.js";
export const illustrative = (alpha) => illustrativeLibrary(alpha, pill);
