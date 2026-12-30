# Contributing

This guide is for maintainers who change, rebuild or release the films. Watching the films needs only the [release assets](https://github.com/HengYangDS/ethos-film/releases); Agents start at the [Agent entry](AGENTS.md).

| Your task                      | Read next                               |
| ------------------------------ | --------------------------------------- |
| Prepare a checkout             | [Prepare the tools](#prepare-the-tools) |
| Change a script, cast or scene | [Change the films](#change-the-films)   |
| Check a change                 | [Verify a change](#verify-a-change)     |
| Rebuild and compare the films  | [Rebuild the films](#rebuild-the-films) |
| Record a change                | [Commit](#commit)                       |
| Cut and publish a release      | [Release](#release)                     |

## What the repository owns

The repository holds the two introduction films' sources: the scripts, casts, pronunciations, the picture composition and the assets; the engine renders each edition's player from the declaration. The engine is the [filmkit](https://github.com/HengYangDS/filmkit) release that `pyproject.toml` and `uv.lock` pin. Never patch the installed engine or copy it here: an engine change goes through filmkit's own Change and release, and then a lock update here.

The scripts, casts and composition are the reviewed films. Each edition is native 60 fps 2D picture with the selected narrator, small single-line captions and no music, and lasts as long as its narration, rounded up to a whole second; natural phrase tails and thought-group pauses are kept, and a runtime is never reached by deleting necessary punctuation or forcing a uniform pace. The films explain ETHOS as the documents that [`content/source-manifest.json`](content/source-manifest.json) pins state it, and describe planned capabilities as design.

## Prepare the tools

The films build on an Apple-silicon Mac. [Mise](https://mise.jdx.dev) installs the locked Node, CPython, uv, Vale and ETHOS that the [project configuration](.config/mise/config.toml) and its [lock](.config/mise/mise.lock) declare, and Homebrew supplies Mise itself, FFmpeg with libx264, ExifTool and rsync 3:

```bash
brew install mise ffmpeg exiftool rsync
mise install --locked
mise run bootstrap
```

`bootstrap` prepares the frozen Python environment, which holds the engine's command `filmkit`, and the locked npm packages, then composes the picture from the modules under `picture/film/` over the engine's library with `filmkit build compose-picture` into `build/runtime/work/composition/film.js`. Run ETHOS and uv through `mise exec --locked --` or with Mise activated in your shell, so that the declared release answers rather than another installation. Each verb of the engine runs in the repository's folder as the gates and the hosted runs call it, `uv run --python 3.14 --frozen --offline filmkit <verb>`. Then place the source that the film's manifest pins and the voice's tokenizer files:

```bash
uv run --python 3.14 --frozen --offline filmkit supply source tokenizer
```

It places the pinned source and the voice's three tokenizer files alone, which `filmkit check` and the proof's gate `film-sources` read; run it again whenever the manifest's pin moves. Without it, `filmkit check` refuses and names `filmkit supply`.

## Change the films

Every change is an OpenSpec Change, worked in its own ETHOS Work Lane:

1. Run `ethos status --json` in the canonical checkout and follow the next action it reports.
2. Start a Work Lane with `ethos lane start`, then create the Change in it with OpenSpec. Its `proposal.md` says why and what changes, `design.md` how, and `tasks.md` lists the work in order; `tasks.md` is the only progress record.
3. Before you edit a tracked file, obtain `ethos lane prewrite` admission for its exact path.
4. Adopt the complete bilingual text of a script change before any narration, qualify the new recordings before the picture follows them, and rebuild, review and accept the films before release. A change to a script, cast or the composition reopens the independent review; a rebuild inherits the published films' review only by meeting the reproduction standard in [`openspec/specs/film-reproduction`](openspec/specs/film-reproduction).
5. When the tasks are done, archive the Change, prove the archived head once, then land it and close out as `ethos status` directs.

The narration and the texts a viewer reads outside it, the titles, synopses and player summaries among them, change through `filmkit edit`, from an edits file or from the sheets the author approved, and `filmkit subset` then cuts the Chinese font subsets again to the characters the film draws. The picture's source is the modules under `picture/film/`; the engine composes them with its drawing library into `build/runtime/work/composition/film.js` with `filmkit build compose-picture`, which `mise run bootstrap` runs. Edit the modules, never the composed script. Generated output belongs under the ignored `build/`; the tracked tree holds sources only, and the release pages carry the films as the README's [The films](README.md#the-films) states.

## Verify a change

```bash
mise run check
```

The check confirms that the locks are current, runs the picture and Python suites and checks the Markdown format without writing; `mise run fix` applies the Markdown formatter. `filmkit check --read-only` asks every question of the film's sources, the pinned source and the voice's tokenizer that `filmkit supply` placed among them, and writes no file; the proof's gate `film-sources` runs it. A committed head must then pass the full proof, which runs every gate the repository declares in [`system/gates.toml`](system/gates.toml), the film's own checks included:

```bash
ethos prove --host --execute --full --json
```

GitHub Actions runs the portable proof, after `filmkit supply source tokenizer` has placed the pinned source and the voice's tokenizer files alone and `filmkit build compose-picture` has composed the picture.

## Rebuild the films

Rebuild both editions as the README's [Rebuilding the films](README.md#rebuilding-the-films) sets out: `filmkit supply` is the only step that reaches the network; `filmkit check`, `filmkit narrate --edition all` and `filmkit build all` then check the sources, narrate both editions and assemble, draw and package them offline, writing only below `build/`, each heavy command through `ethos host run`, which runs it once the host admits it; and `filmkit verify --technical-only` verifies the films.

Set the edition's `VERSION` and its `CHANGELOG.md` entry before `filmkit review prepare`: the films carry the version, so a change to `VERSION` after the review makes the recorded review cover an earlier build and `filmkit deliver` refuses; write the recorded round's scores into the changelog only after `filmkit review record`. `filmkit review prepare` prepares a review round, and `filmkit review record` records its reviews. `filmkit deliver` then fills the film's delivery folder with the reviewed editions, once the records, the films and the reviews verify: `ethos-introduction-film` below the root that `FILMKIT_DELIVERY_ROOT` names, else below your videos folder (`~/Movies` on macOS), unless `--to` names another folder. It reads every delivered file back.

`filmkit release` stages a release's assets in `build/artifacts/release/`, its one full set. With them there, the host gates verify the films and compare a rebuild with the release under the reproduction standard:

```bash
ethos prove --host --gate film-media --gate film-reproduction --execute
```

A release is rebuilt from its tag in a clean clone and compared with those assets by `filmkit verify --release <assets> --clean-clone --report <file>`, as the README's [Rebuilding a release](README.md#rebuilding-a-release) describes; the report goes on the release's page beside its record.

## Commit

Sign every commit with your own SSH key; ETHOS's hooks check each commit's signature, subject and admission. Set `ETHOS_ACTOR` to the Lease holder and `ETHOS_CHANGE` to the Change's name when you commit. The subject is a Conventional Commit whose type is `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert` or `test`, with an optional kebab-case scope and `!` for a breaking change, as in `fix(picture): keep the scene inside the safe area`.

## Release

`VERSION` holds the version, and `CHANGELOG.md` follows Keep a Changelog: record each change under `Unreleased` as it lands, and date its heading only when the release is cut. `filmkit release` records the delivered build's release in [`content/release.json`](content/release.json), every asset and the sources that the declaration's `[release] sources` lists, and stages its assets. A release is a signed `v*` tag that `ethos land --release` cuts from the accepted head, and `ethos publish` sends the branches and the tag to each peer that [`.ethos/release.toml`](.ethos/release.toml) declares, GitHub. A published release tag is not moved in ETHOS: a correction after publication lands on the accepted branch, and when it must reach a tagged changelog or page, it is published in the next edition. Each release's page on GitHub carries what the README's [The films](README.md#the-films) states; until ETHOS publishes release pages itself, filmkit's maintainer uploads each page's assets. A release that changes only how the films are built publishes no film and names the release whose films it rebuilds.

## License

Code contributions are licensed under the [MIT License](LICENSE), and contributions to the films' content under [Creative Commons Attribution 4.0 International](LICENSES/CC-BY-4.0.txt). [NOTICE](NOTICE) names the content's paths, the fonts and the software, models and data a build installs.
