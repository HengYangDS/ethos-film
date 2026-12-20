/* The film's canvas width scale: the library's canvas.js reads the same element for its own resolution. */
export const resolution = Number(document.getElementById("film").dataset.width) / 1920;
