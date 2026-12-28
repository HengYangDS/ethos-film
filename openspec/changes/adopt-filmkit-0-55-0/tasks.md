The repository's check, the heavy parts of the rebuild and the full proof run as children of host
tickets. The tasks start now that filmkit v0.55.0 is published.

## 1. Pin

- [ ] 1.1 Adopt filmkit v0.55.0 and lock it. Done when `pyproject.toml`, `uv.lock` and `NOTICE`
      name 0.55.0 at the published tag's commit, the lock's diff touches only what `filmkit adopt`
      moves, and the installed package is 0.55.0.
- [ ] 1.2 Record the move in the Changelog's `Unreleased` section. Done when the entry says how the
      films stand and the Markdown format check passes.

## 2. Picture words

- [ ] 2.1 Declare `content/zh/picture.json` and `content/en/picture.json`. Done when each states
      `words`, every drawn text of that edition by the id its picture code calls, and
      `caption_size` 26, and `content/film.toml` lists both under `[release] sources`.
- [ ] 2.2 Rewrite the picture modules. Done when no module imports `L` or `en` from
      `filmkit/timeline.js`, every drawn word is read by `word(id)`, the caption size comes from
      `film.picture.caption_size`, and the film's own per-edition cue phrases and layout values
      come from `picture/film/edition.js`.
- [ ] 2.3 Run the picture suite on 0.55.0. Done when `npm test` passes and every module test
      renders both editions.

## 3. Check and compare

- [ ] 3.1 Run `filmkit check` on the sources. Done when it passes, and what it did not judge is
      recorded here.
- [ ] 3.2 Run `mise run check` on the adopted pin. Done when it passes and its counts are recorded
      here.
- [ ] 3.3 Render again and rebuild both editions under 0.55.0 and compare them with release 2.1.5.
      Done when `filmkit verify --release` passes and its report states each film's comparison.
