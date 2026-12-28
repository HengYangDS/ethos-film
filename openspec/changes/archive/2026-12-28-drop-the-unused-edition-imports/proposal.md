## Why

The full proof of `adopt-filmkit-0-55-1` (archived head 3048417) failed its `native-static`
gate: the product's eslint reports `no-unused-vars: 'L' is defined but never used` in nine
picture modules whose `L` calls the 0.55.0 codemod turned into `word(id)` while the import of
`L` from `picture/film/edition.js` stayed: `picture/film/framing/titles.js`,
`picture/film/scenes/claim.js`, `picture/film/scenes/p02/facts.js`,
`picture/film/scenes/p02/process.js`, `picture/film/scenes/p04/accounting.js`,
`picture/film/scenes/p05/boundary.js`, `picture/film/scenes/p05/planes.js`,
`picture/film/scenes/p05/rule-two.js` and `picture/film/scenes/p08/dropped-push.js`.

## What Changes

- Remove the unused `L` import from those nine modules; the four that still use `en` keep
  `import { en }`.
- Recompose the picture, rebuild edition 2.1.6 from the fixed modules, and record it again:
  the modules are film-bound sources, so the 2.1.6 release record and the review that binds the
  composition are made current with the rebuilt films.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `.openspec.yaml` sets `skip_specs: true`.

## Impact

`picture/film/framing/titles.js`, `picture/film/scenes/**` (eight files), `content/release.json`,
the round-29 review record and the release assets `filmkit release` stages; no drawn text,
layout, timing, script or narration changes.
