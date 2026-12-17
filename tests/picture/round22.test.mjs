/** What review round 22 noted, as the composition draws it on the timeline derived from each script: Chinese
 * 05.1-05.2 builds the opening sentence's two parts whole on its words, 那句 and 测试全过 (zh-R22-01); and the English
 * 02 index holds its third name at full ink while the whole index re-inks on the usual answer's first words
 * (EN-R22-03). */
import test from "node:test";
import assert from "node:assert/strict";

import { openComposition } from "../engine.mjs";
import { timelineOf } from "./page.mjs";

/* The start of the first word of a phrase in a segment: a run of Han characters in Chinese, of words in English. */
const startOf = (segment, phrase, code) => {
  const units = code === "zh" ? [...phrase] : phrase.split(/\s+/);
  const index = segment.words.findIndex((_, i) =>
    units.every((u, k) => segment.words[i + k]?.text.replace(/[^\p{L}\p{N}'’]/gu, "") === u),
  );
  assert.ok(index >= 0, `${phrase} is not said`);
  return segment.words[index].start;
};

test("zh 05.1-05.2 builds the opening sentence's two parts whole on its words", async () => {
  const film = timelineOf("zh"),
    composition = openComposition("zh", film),
    segment = film.segments.find((v) => v.id === "05");
  const from = startOf(segment, "那句", "zh") + 0.7,
    to = startOf(segment, "在本地做的完整核验", "zh");
  for (let t = from; t < to; t += 0.25) {
    const texts = composition.render(t).texts.filter((v) => v.scene === "05" && v.alpha > 0.1);
    for (const part of ["“做完了", "，测试全过”"])
      assert.ok(
        texts.some((v) => v.text === part && v.alpha > 0.9),
        `${part} is missing at ${t.toFixed(2)} s`,
      );
  }
});

test("en 02 holds the third name at full ink as the index re-inks", async () => {
  const film = timelineOf("en"),
    composition = openComposition("en", film),
    segment = film.segments.find((v) => v.id === "02");
  const cut = startOf(segment, "usual answer", "en");
  const hard = (t) =>
    composition.render(t).texts.filter((v) => v.scene === "02" && v.set === "hard");
  const third = hard(cut - 1)
    .filter((v) => v.alpha > 0.99)
    .map((v) => v.text);
  assert.ok(third.length > 0, "the third name is not at full ink before the re-ink");
  for (let t = cut - 0.25; t <= cut + 0.05; t += 0.025) {
    const shown = hard(t).filter((v) => third.includes(v.text));
    assert.equal(shown.length, third.length, `the third name has left at ${t.toFixed(3)} s`);
    for (const v of shown)
      assert.ok(v.alpha > 0.99, `${v.text} dips to ${v.alpha.toFixed(3)} at ${t.toFixed(3)} s`);
  }
});
