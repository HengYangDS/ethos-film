---
subject: ethos-film:sources-and-engine
role: explanation
state: canonical
relations: {}
---

# The film's sources and its engine

This page shows where each part of the repository stands and which tool reads it. The engine is the
release `pyproject.toml` pins, as [Rebuilding the films](../../README.md#rebuilding-the-films)
states; preparing, changing, checking and releasing the films is in the [contributing
guide](../../CONTRIBUTING.md).

| Path                             | Contents                                                                                                                                                                                                                                                                              |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `content/`                       | The film's declaration `film.toml` with each player's summary and colours, each edition's script, cast, pronunciation and analyst readings in `content/<code>/`, the entry page, the source manifest, the concept contract `concepts.toml`, the review prompt and the release record. |
| `picture/`                       | The picture composition: its modules under `picture/film/`, which the engine composes with its drawing library into `build/runtime/work/composition/film.js`, and the page and styles that stage it.                                                                                  |
| `assets/`                        | The narrator's identity recording `audio/narrator-identity.wav`, each edition's reference recording `audio/<code>/narration-reference.wav` and cover `cover/ethos-cover-<code>.png`, and the fonts.                                                                                   |
| `tests/`                         | The film's tests: the composition of both editions, the declaration, the release record and the fonts.                                                                                                                                                                                |
| `openspec/`                      | The accepted specification and any open Change.                                                                                                                                                                                                                                       |
| `system/gates.toml`, `.config/`  | The ETHOS gates, the check policies, the CI declaration and the locked toolchain with its tasks.                                                                                                                                                                                      |
| `docs/`                          | This documentation root: the pages ETHOS's registry reads, each in a role home.                                                                                                                                                                                                       |
| `.ethos/`                        | The profile and the release declaration that ETHOS reads.                                                                                                                                                                                                                             |
| `LICENSE`, `LICENSES/`, `NOTICE` | The code's license, the content's and the fonts' licenses, and the third-party notice naming each.                                                                                                                                                                                    |

## Which tool reads each part

- **The engine** finds the film by its declaration, `content/film.toml`, and reads the files the declaration names, among them the entry page, the source manifest, the concept contract, the review prompt and the fonts. Each edition's script, cast, pronunciation, readings, reference recording and cover stand where the edition's language code and the film's file prefix place them, as the pinned filmkit release's `docs/film-layout.md` states, and each cast names the identity recording from which its reference recording derives. From `picture/` the engine reads the page and styles and composes the modules under `picture/film/` with its drawing library into the composed picture (`filmkit build compose-picture`), which `filmkit check`'s font subset question reads. `filmkit check` also holds `pyproject.toml`, `uv.lock`, `package.json` and `package-lock.json` to the engine's record of what it was released on.
- **The engine writes some sources back.** `filmkit edit` writes each edition's script, cast and readings, and binding an audition's or a convergence's choices writes the cast too; `filmkit subset` writes the Chinese font subsets and `filmkit release` the release record. `.config/checks/format-selection/policy.toml` keeps these, with every other source whose bytes the build's records bind, from ETHOS's formatter.
- **ETHOS** reads the profile and the release declaration in `.ethos/`, the gate registry `system/gates.toml` that the profile names, the check policies under `.config/checks/` and the CI declaration under `.config/ci/`, which it projects into `.github/workflows/ci.yml`.
- **The toolchain** reads its own files: Mise reads `.config/mise/config.toml` and its lock; npm reads `package.json`, `package-lock.json` and, through Mise's environment, `.config/npm/npmrc`; uv reads `pyproject.toml` and `uv.lock`.
- **The modules under `picture/film/`** reach the engine only through the composed picture
  `build/runtime/work/composition/film.js`, which `filmkit build compose-picture` writes from them
  and the engine's library, and the contributing guide's [Change the films](../../CONTRIBUTING.md#change-the-films)
  owns that rule; what the tests under `tests/` check is the README's [Checks](../../README.md#checks).
