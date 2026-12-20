## Why

filmkit 0.49.0 was published on 20 December 2026. It carries breaking changes that ethos-film
adopts: the engine composes each film's picture from its `picture/film/` modules with its own
drawing library, an edition's uncaptioned picture is always drawn from its own stage, and the
`reference` edit binds only a qualified recording. It also adds `filmkit adopt`, which writes a
film's engine pins and document versions from the release record, and `filmkit release` fills the
version's changelog section from fields. filmkit's plan of 19 December 2026 assigns the film's
adoption (E3) to this film's session once 0.49.0 stands. With `dev` at `ca1b871`, the release is
v0.49.0, and this Change moves the film to it. Its patch v0.49.1, published the same day, fixes
the 0.49.0 stage check that refused `filmkit build check-picture` for a keyed composition; this
Change pins v0.49.1, which carries the 0.49.0 changes unchanged.

## What Changes

- Pin filmkit v0.49.1 in `pyproject.toml` and `uv.lock`, and write the npm packages and document
  versions the release record states with `filmkit adopt v0.49.1`.
- Move the picture onto the engine's library: delete `picture/film.js`, `picture/bundle.mjs` and
  the `compose` script; add the library's values to `picture/film/palette.js`; import the library
  as `filmkit/<path>` and the film's values as `film/palette.js`; delete the film's copies of the
  functions the library holds and keep its own laws as thin wrappers where the library takes the
  film's law as an argument.
- Remove the withdrawn keys `[picture] capture` and `[picture] native_uncaptioned` from
  `content/film.toml`; state the tracked picture modules in `[release] sources` in place of
  `picture/film.js`, and follow the same set in the format policy.
- Adopt the 0.48.0 declaration skeleton that 2.1.1 carried past: `filmkit edit --successors`
  removes each script's `source` and `timing_state`; `content/film.toml` declares `[[chapters]]`
  and `[[chapters.segments]]` once and both scripts key their `chapters` and `segments` by those
  ids; each edition states its `clarity_minimum_db` in `[editions.<code>]`. The film declares no
  `[sound]` clarity lines and no concept-contract `[number]` table, so those moves do not arise.
- Update the picture tests, ESLint policy, CI, bootstrap and documents for the composed picture at
  `build/runtime/work/composition/film.js`, which `filmkit build compose-picture` produces.
- Set `VERSION` to 2.1.2, write the release's changelog text under `[Unreleased]` as fields, rebuild
  both editions, hold review round 25 over the rebuilt films, deliver them and record the release
  with `filmkit release`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The film's sources, words, narration, captions and picture laws do not change; the release
changes how the picture is composed and how the films are built, so `.openspec.yaml` sets
`skip_specs: true`.

## Impact

Tracked: `pyproject.toml`, `uv.lock`, `package.json`, `package-lock.json`, `NOTICE`, `README.md`,
`CONTRIBUTING.md`, `VERSION`, `CHANGELOG.md`, `content/film.toml`,
`content/en/film-script.json`, `content/zh/film-script.json`, `content/release.json`,
`picture/film/**/*.js`, `picture/film.js` (deleted), `picture/bundle.mjs` (deleted),
`package.json` scripts, `tests/picture/*`, `.config/checks/format-selection/policy.toml`,
`.config/checks/eslint/policy.toml`, `.config/mise/config.toml`, `.github/workflows/ci.yml` and
`docs/architecture/sources-and-engine.md`. Below `build/` only: the composed picture, run records,
review round 25, the staged release assets and the rebuild comparison. Out of scope: the words,
narration, captions and the picture's drawn frames; the `v2.1.0` and `v2.1.1` pages; filmkit itself;
and binding a new reference voice.
