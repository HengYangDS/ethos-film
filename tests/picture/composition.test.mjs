/** This film's composition on the installed engine's headless runtime, opened through the engine's test entry: the
 * engine composes the modules under picture/film/ with its drawing library. The engine's own tools are tested in
 * filmkit. */
import test from "node:test";
import assert from "node:assert/strict";

import { openComposition } from "../engine.mjs";
import { emptySpeech, scenesThatPaint, timelineOf } from "./page.mjs";

for (const code of ["zh", "en"]) {
  test(`${code} composition paints every authored scene and its credits`, () => {
    const film = timelineOf(code),
      composition = openComposition(code, film);
    assert.equal(scenesThatPaint(composition, film).size, film.segments.length);
    assert.ok(composition.render(film.duration - 1).texts.some((v) => v.text === "Yang HENG"));
  });

  test(`${code} composition never plays speech over an empty picture`, () => {
    const film = timelineOf(code);
    assert.deepEqual(emptySpeech(openComposition(code, film), film), []);
  });
}

test("every paint of a scene is traced to its line of film.js, however deep its helpers", () => {
  const film = timelineOf("en"),
    origins = [];
  const composition = openComposition("en", film);
  // Scene 01 sets its term row through helpers nested more deeply than V8's default ten frames.
  const scene = film.segments.find((v) => v.id === "01");
  for (const q of [0.15, 0.5])
    composition.render(scene.voice_start + q * (scene.voice_end - scene.voice_start), (paint) =>
      origins.push([paint.scene, composition.origin()]),
    );
  const traced = origins.filter(([scene]) => scene).map(([, origin]) => origin);
  assert.ok(traced.length > 0 && traced.every(Boolean));
  // A scene's own code is a module the composition places below picture/film/scenes/; a paint no scene drew takes
  // the innermost line of the composition that drew it.
  const sceneCode = (origin) => /(^|\/)scenes\/[^/]+\//.test(composition.module(origin) ?? "");
  for (const origin of traced.filter(Boolean)) assert.ok(sceneCode(origin), origin);
  // The caption and the running head are painted outside every scene.
  const outside = origins.filter(([scene]) => !scene).map(([, origin]) => origin);
  assert.ok(outside.every((origin) => origin === null || !sceneCode(origin)));
});

test("the film's own camera frames each scene", () => {
  const film = timelineOf("zh"),
    composition = openComposition("zh", film);
  for (const segment of film.segments) {
    const camera = composition.camera(segment, (segment.start + segment.end) / 2);
    assert.ok(camera.k >= 1 && camera.k < 1.1, segment.id);
    assert.ok([camera.ox, camera.oy, camera.ax, camera.ay].every(Number.isFinite), segment.id);
  }
  assert.match(composition.palette.ground, /^#[0-9A-F]{6}$/i);
});

test("a Chinese name breaks only after a list or clause mark, and keeps every character", () => {
  const composition = openComposition("zh", timelineOf("zh"));
  const wrapName = (v, width, size) =>
    composition.evaluate(`wrapName(${JSON.stringify(v)}, ${width}, ${size})`);
  const joint = /[、，。；：,]$/u;
  for (const [v, width] of [
    ["代码、数据和实际使用，一次次给出的答案", 300],
    ["采纳的意图、不确定的地方", 230],
  ]) {
    const lines = wrapName(v, width, 26);
    assert.equal(lines.join(""), v, lines.join("|"));
    assert.ok(lines.length > 1, v);
    for (const line of lines.slice(0, -1)) assert.match(line, joint, `${v} broke after ${line}`);
  }
  // A name with no mark breaks between characters, so a label whose break would split a word is authored as its lines.
  const plain = wrapName("信任要建立在证据上的工作方式", 230, 26);
  assert.equal(plain.join(""), "信任要建立在证据上的工作方式");
  assert.ok(
    plain.every((line) => line.length <= 9),
    plain.join("|"),
  );
});
