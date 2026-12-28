## Why

filmkit 0.55.1 (published 2026-12-29) is 0.55.0 with a fix its adoption found: under 0.55.0 the
headless picture tools opened the assembled timeline, which holds no `picture`, and the rebuild
stopped at `prove-captions` with `TypeError: Cannot read properties of undefined (reading
'caption_size')`; 0.55.1 hands the edition's picture values to those tools and binds
`content/<code>/picture.json` in the caption proof and the picture gate record.

filmkit 0.55.0 (published 2026-12-28) moves each edition's picture words and caption size into the
edition's own folder: `content/<code>/picture.json` holds `words`, an object from a word id to the
text the edition draws for it, and `caption_size`, and the stage hands them with the language's
`[picture]` values to the page as `film.picture`. `filmkit/timeline.js` exports `film` and
`word(id)` and no longer exports `en` or `L`. A film's picture code reads its words by id from
that file and its sizes from `film.picture`. Each language declaration states `[picture]`. The
repository takes each engine release so that its checks run on the current one. As for 0.51.0,
0.53.0 and 0.53.1, the rebuild and comparison against release 2.1.5 come first, and the pin alone
is published if the films are equal.

## What Changes

- Move the `filmkit` pin from v0.53.1 to v0.55.1 in `pyproject.toml` and lock it; let `filmkit
adopt` move `NOTICE` and hold the engine's runtime at the versions 0.55.1 was released on, as
  `filmkit check` requires.
- Declare `content/zh/picture.json` and `content/en/picture.json` with every text the picture
  draws, by word id, and the caption size.
- Rewrite the picture modules under `picture/film/` to read each drawn word by id (`word(id)`) and
  the caption size from `film.picture`; the film's own per-edition phrases that are not drawn
  (the cue phrases), its per-edition layout values and its edition flag stay in a film module,
  `picture/film/edition.js`, that reads `film.edition`.
- Render both editions again under 0.55.1 and compare them with release 2.1.5.
- Record the move under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `film-reproduction` already states that the engine is one pinned release, so `.openspec.yaml`
sets `skip_specs: true`.

## Impact

`pyproject.toml`, `uv.lock`, `NOTICE`, `CHANGELOG.md`, `content/<code>/picture.json`,
`content/film.toml` where the release's sources list names them, `picture/film/**`, `tests/**`.
Out of scope: a new edition, review round, delivery or release of the films, which stay edition
2.1.5; `VERSION`, `content/release.json` and the release pages; and the records that earlier
engines wrote, which stay as they were written.
