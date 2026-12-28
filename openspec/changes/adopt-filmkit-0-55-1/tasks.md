The repository's check, the heavy parts of the rebuild and the full proof run as children of host
tickets. The tasks start now that filmkit v0.55.1 is published.

## 1. Pin

- [ ] 1.1 Adopt filmkit v0.55.1 and lock it. Done when `pyproject.toml`, `uv.lock` and `NOTICE`
      name 0.55.1 at the published tag's commit, the lock's diff touches only what `filmkit adopt`
      moves, and the installed package is 0.55.1.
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
- [ ] 2.3 Run the picture suite on 0.55.1. Done when `npm test` passes and every module test
      renders both editions.

## 3. Check and compare

- [ ] 3.1 Run `filmkit check` on the sources. Done when it passes, and what it did not judge is
      recorded here.
- [ ] 3.2 Run `mise run check` on the adopted pin. Done when it passes and its counts are recorded
      here.
- [ ] 3.3 Render again and rebuild both editions under 0.55.1 and compare them with release 2.1.5.
      Done when the comparison's result is recorded here and in the Changelog.

## 4. Edition 2.1.6

- [ ] 4.1 Set `VERSION` to 2.1.6 and write the `Unreleased` Changelog entry. Done when the
      Markdown format check passes.
- [ ] 4.2 Rebuild both editions at version 2.1.6: `filmkit narrate --edition all`, the heavy nodes
      and `filmkit verify --technical-only`. Done when verify passes both editions with every node
      fresh and passed.
- [ ] 4.3 Review round 29: `filmkit review prepare --round 29`, an independent review of both
      editions, and `filmkit review record`. Done when every dimension and each overall score is
      95 or more, each of 信, 达 and 雅 passes and no material or minor finding stands.
- [ ] 4.4 Cut edition 2.1.6: `filmkit deliver`, `filmkit release`, `filmkit verify --release`.
      Done when release 2.1.6 is recorded and the release verification passes.
- [ ] 4.5 Run `mise run check` and `openspec validate adopt-filmkit-0-55-1 --strict`. Done when
      both pass.
