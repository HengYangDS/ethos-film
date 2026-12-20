import { NOTE, TERM_STACK } from "filmkit/naming/names.js";
import { TYPE } from "../palette.js";
import { hangOf as hangOfLibrary } from "filmkit/naming/names.js";
import { ctx } from "filmkit/canvas.js";
import { labelSize, measure, text } from "filmkit/drawing/strokes.js";
import { cross } from "../drawing/symbols.js";
import { LABEL, P } from "../palette.js";
import { clamp, mix, ramp } from "filmkit/timing/easing.js";
export const LEADING = 1.3;
const NAME_JOINT = /[、，。；：,]$/u,
  CLAUSE_JOINT = /[，。；：,]$/u;
export function wrapName(v, width, size = LABEL) {
  if (Array.isArray(v)) return v;
  if (typeof v === "string" && v.includes("\n")) return v.split("\n");
  if (!Number.isFinite(width) || measure(v, size) <= width) return [v];
  const latin = !/[\u4e00-\u9fff]/u.test(v),
    tokens = latin ? v.split(/(?<= )/) : [...v],
    splits = [];
  for (let k = 1; k < tokens.length; k++) {
    const a = tokens.slice(0, k).join("").trimEnd(),
      b = tokens.slice(k).join("").trimStart();
    if (!a || !b || /^[、，。；：）”]/u.test(b)) continue;
    splits.push({
      a,
      b,
      joint: !latin && NAME_JOINT.test(a),
      worst: Math.max(measure(a, size), measure(b, size)),
    });
  }
  // A Chinese name splits at a mark whose lines fit, a clause mark first, else at any mark, and between characters
  // only when it has no mark; of these, the split whose wider line is narrowest is kept.
  const joints = splits.filter((s) => s.joint),
    fitting = joints.filter((s) => s.worst <= width);
  const clauses = fitting.filter((s) => CLAUSE_JOINT.test(s.a));
  const pool = clauses.length
    ? clauses
    : fitting.length
      ? fitting
      : joints.length
        ? joints
        : splits;
  if (!pool.length) return [v];
  const best = pool.reduce((x, s) => (s.worst < x.worst ? s : x));
  if (best.worst <= width || tokens.length < 3) return [best.a, best.b];
  const [head, ...rest] = wrapName(best.a, width, size);
  return [head, ...wrapName([...rest, best.b].join(latin ? " " : ""), width, size)];
}
export function nameText(
  v,
  x,
  y,
  { width = Infinity, size = LABEL, valign = "middle", align = "center", ...o } = {},
) {
  const lines = Array.isArray(v) ? v : wrapName(v, width, size),
    em = labelSize(size),
    step = em * LEADING;
  const top =
    valign === "top"
      ? y + em / 2
      : valign === "bottom"
        ? y - em / 2 - step * (lines.length - 1)
        : y - (step * (lines.length - 1)) / 2;
  lines.forEach((line, k) =>
    text(line, x + hangOf(line, align, em), top + k * step, size, {
      align,
      ...o,
      // A name given whole is known by itself however it wraps; joined lines would key a wrapped Chinese name with a
      // space it does not have, as a second name.
      whole: Array.isArray(v) ? lines.join(" ") : v,
    }),
  );
  return { lines, top: top - em / 2, bottom: top + step * (lines.length - 1) + em / 2 };
}
const lineCaches = new WeakMap();
function growLines(parts, width = Infinity, size = LABEL) {
  // Widths depend on the context measuring them, so each context keeps its own layouts.
  const cache = lineCaches.get(ctx) ?? new Map(),
    key = JSON.stringify([String(width), size, parts]);
  lineCaches.set(ctx, cache);
  if (cache.has(key)) return cache.get(key);
  const greedy = [[]];
  parts.forEach((part, k) => {
    const line = greedy.at(-1);
    if (line.length && measure([...line.map((j) => parts[j]), part].join(""), size) > width)
      greedy.push([k]);
    else line.push(k);
  });
  let lines = greedy;
  const n = greedy.length,
    span = (a, b) => measure(parts.slice(a, b).join(""), size);
  const widths = greedy.map((line) => span(line[0], line.at(-1) + 1));
  if (n > 1 && parts.length <= 16 && widths.at(-1) < 0.4 * Math.max(...widths)) {
    let best = null;
    const search = (left, cuts) => {
      const from = cuts.at(-1) ?? 0;
      if (left === 1) {
        const ends = [...cuts, parts.length],
          starts = [0, ...cuts],
          widths = ends.map((end, i) => span(starts[i], end));
        if (!widths.every((w, i) => w <= width || ends[i] - starts[i] === 1)) return;
        const worst = Math.max(...widths),
          spread = widths.reduce((sum, v) => sum + v * v, 0);
        if (
          !best ||
          worst < best.worst - 0.5 ||
          (Math.abs(worst - best.worst) <= 0.5 && spread < best.spread)
        )
          best = { starts, ends, worst, spread };
        return;
      }
      for (let cut = from + 1; cut <= parts.length - left + 1; cut++)
        search(left - 1, [...cuts, cut]);
    };
    search(n, []);
    if (best)
      lines = best.ends.map((end, i) =>
        Array.from({ length: end - best.starts[i] }, (_, j) => best.starts[i] + j),
      );
  }
  cache.set(key, lines);
  return lines;
}
const blockHeight = (lines, size = LABEL) => labelSize(size) * (1 + LEADING * (lines - 1));
export function growTexts(parts, width = Infinity, size = LABEL) {
  const lines = growLines(parts, width, size).map((line) => line.map((k) => [k, parts[k]]));
  lines.forEach((line, r) => {
    const [k, v] = line[0],
      lead = r ? (v.match(/^[、，,;；\s]+/u)?.[0] ?? "") : "";
    if (!lead) return;
    line[0] = [k, v.slice(lead.length)];
    const mark = lead.replace(/\s+/gu, "");
    if (mark) lines[r - 1].push([k, mark]);
  });
  return lines;
}
export function growName(
  t,
  parts,
  ats,
  x,
  y,
  {
    width = Infinity,
    size = LABEL,
    valign = "top",
    alpha = 1,
    build = false,
    align = "left",
    ...o
  } = {},
) {
  const em = labelSize(size),
    step = em * LEADING,
    lines = growTexts(parts, width, size);
  const top =
    valign === "top"
      ? y + em / 2
      : valign === "bottom"
        ? y - em / 2 - step * (lines.length - 1)
        : y - (step * (lines.length - 1)) / 2;
  lines.forEach((line, r) => {
    const span = line.reduce((w, [, v]) => w + measure(v, size), 0);
    let left =
      (align === "center" ? x - span / 2 : align === "right" ? x - span : x) +
      hangOf(line.map(([, v]) => v).join(""), align, em);
    line.forEach(([k, v]) => {
      const at = build ? (ats[k] ?? ats[0]) : ats[0];
      text(v, left, top + r * step, size, {
        align: "left",
        ...o,
        alpha: alpha * ramp(t, at - 0.15, 0.4),
        whole: o.whole ?? parts.join(""),
      });
      left += measure(v, size);
    });
  });
  return {
    lines: lines.length,
    top: top - em / 2,
    bottom: top + step * (lines.length - 1) + em / 2,
  };
}
export const TERM_GAP = 16;
export function termRowLayout(term, qual, width = Infinity, inline = null) {
  const one =
    !qual.length ||
    (inline ?? measure(term.join(""), LABEL) + TERM_GAP + measure(qual.join(""), NOTE) <= width);
  const head = blockHeight(growLines(term, width).length);
  return {
    one,
    height: one ? head : head + TERM_STACK + blockHeight(growLines(qual, width, NOTE).length, NOTE),
  };
}
export function termRow(
  t,
  term,
  termAts,
  qual,
  qualAts,
  x,
  y,
  {
    width = Infinity,
    alpha = 1,
    color = P.ink,
    set = null,
    build = false,
    inline = null,
    align = "left",
    qualLeft = null,
  } = {},
) {
  // A left-aligned list whose terms differ in width passes `qualLeft`, one x for every inline qualifier after its widest
  // term, so the qualifiers form a column instead of following each term at its own width.
  // A row centred or ended on x sets its qualifier under the term unless `inline` says otherwise, so the term stands on
  // x from its first word and does not move when the qualifier joins. When the two share a line, they centre or end on
  // x together; when the qualifier stands under the term, each line centres or ends on x.
  const whole = [...term, ...qual].join(" "),
    { one } = termRowLayout(term, qual, width, inline ?? (align === "left" ? null : false)),
    shared = one && qual.length,
    span = measure(term.join(""), LABEL) + TERM_GAP + measure(qual.join(""), NOTE),
    left = shared ? (align === "center" ? x - span / 2 : align === "right" ? x - span : x) : x,
    head = growName(t, term, termAts, left, y, {
      width,
      alpha,
      color,
      whole,
      set,
      align: shared ? "left" : align,
    });
  if (!qual.length) return head;
  const after =
    qualLeft !== null && align === "left"
      ? qualLeft
      : left + measure(term.join(""), LABEL) + TERM_GAP;
  const tail = growName(
    t,
    qual,
    qualAts,
    one ? after : x,
    one ? head.top + (labelSize(LABEL) - labelSize(NOTE)) / 2 : head.bottom + TERM_STACK,
    {
      size: NOTE,
      alpha,
      color: P.muted,
      width: one ? Infinity : width,
      whole,
      set,
      build,
      align: one ? "left" : align,
    },
  );
  return { top: head.top, bottom: Math.max(head.bottom, tail.bottom) };
}
export function rejectedName(
  v,
  x,
  y,
  {
    alpha = 1,
    mark = 1,
    size = LABEL,
    align = "center",
    valign = "middle",
    width = Infinity,
    set = null,
    markLeft = null,
  } = {},
) {
  const s = Math.min(26, labelSize(size) * 0.9),
    at = align === "center" && markLeft === null ? x - (16 + s) / 2 : x;
  const block = nameText(v, at, y, {
    align,
    valign,
    width,
    size,
    color: P.muted,
    alpha: alpha * mix(1, 0.7, clamp(mark)),
    set,
  });
  const w = Math.max(...block.lines.map((line) => measure(line, size))),
    left = align === "left" ? at : align === "right" ? at - w : at - w / 2,
    markAt = markLeft ?? left + w + 16;
  cross(markAt + s / 2, (block.top + block.bottom) / 2, s, {
    alpha: alpha * mark,
    width: 3,
  });
  return { ...block, left, right: markAt + s };
}
const hangOf = (line, align, em) => hangOfLibrary(line, align, em / TYPE);
