/* The canvas the film draws on and the drawing state of the frame being drawn, which the playback sets. */

/* The film's canvas width scale: the library's canvas.js reads the same element for its own resolution. */
import { FRAME_WIDTH } from "./palette.js";

export const resolution = Number(document.getElementById("film").dataset.width) / FRAME_WIDTH;
