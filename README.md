# ETHOS introduction films

Rebuild the ETHOS introduction films, a Chinese and an English edition, from tracked sources with [filmkit](https://github.com/HengYangDS/filmkit).

Each film explains [ETHOS](https://github.com/HengYangDS/ethos) as its documents state it at the commit that `content/source-manifest.json` pins. An Agent hands back one sentence, "Done. All tests pass.", and the film asks how much it establishes: why relying on such a report is hard when people and interchangeable Agents change one repository, what ETHOS is, and why it is designed around four rules: preserve meaning with the smallest model, distinguish only what changes action, keep authority separate from views, and retire a mechanism when its obligation disappears. One market-data requirement carries the rules from request to real use, and the film returns to the opening sentence and the ETHOS mark. The market-data pipeline in the films is illustrative, and planned capabilities are described as design. Each edition lasts as long as its narration, rounded up to a whole second, and holds native 60 fps 2D picture in 16:9, 48 kHz stereo narration in one synthetic voice, small single-line captions and no music. Each comes as a UHD master and a 1080p film, each with its captions drawn in the picture and again without them; the player's captions control switches between the two.

Author: Yang HENG.

## The films

The current films are those of the latest release that publishes films. On GitHub and GitLab alike, every release page carries the release's record: its captions, transcripts, covers, independent review records and `SHA256SUMS`, and the report of each clean-clone rebuild of the release. The page of the release that holds the current films also carries each edition's 1080p film with its captions drawn in the picture, and no other film; once a later release's films are published and a clean-clone rebuild of the earlier release has met the reproduction standard, the earlier page keeps its record and loses its films. [`content/release.json`](content/release.json) records every asset of the release by name, size and SHA-256, each edition's four films among them, the digests of the soundtrack and of the two staged pictures, with captions and without them, that each edition was made from, and those of the film-bound sources that the declaration's `[release] sources` lists: the scripts, casts, pronunciations, reference recordings, source manifest, covers, fonts, composition and entry page whose exact bytes the build reads. A release's films are reviewed independently against the review policy of the declaration's `[review]` table: its floors for the overall score and for every scored dimension, and its three levels, 信, 达 and 雅; the review records on the release's page give the scores and list the notes. The review scores the audio from automated evidence; human listening is a separate acceptance.

The releases `v1.0.0` and `v1.0.1` are of an earlier film, which explains ETHOS v0.2.0-alpha.21, and their pages keep its record. A release that changes only how the films are built publishes no films of its own, and its tag names the source that rebuilds them.

## Rebuilding the films

The films are built by filmkit, the film engine, at the release whose tag `pyproject.toml` pins and whose commit `uv.lock` pins; this repository holds the film's sources and none of the engine's. A rebuild needs an Apple-silicon Mac with [mise](https://mise.jdx.dev), which installs the locked Node, Python, uv, Vale and ETHOS, and three Homebrew tools: FFmpeg with libx264, ExifTool and rsync 3.

```bash
brew install mise ffmpeg exiftool rsync
```

```bash
mise install --locked
```

```bash
mise run bootstrap
```

The bootstrap places the engine's command, `filmkit`, in the frozen Python environment, and each of its verbs runs in this folder with Mise activated in your shell, as the gates and the hosted runs call it. `filmkit supply` is the only step that reaches the network. It places the documents of ETHOS at the commit that `content/source-manifest.json` pins, and installs the browser build of the checks, the pinned CMUdict, the three speech models at their pinned revisions and the whole font of each Chinese font subset, each below `build/runtime/tool-cache/` and checked against its pin. Set `HF_ENDPOINT` to a Hugging Face mirror where the hub is unreachable.

```bash
uv run --python 3.12 --frozen --offline filmkit supply
```

`filmkit check` then asks every question of the film's sources, and `filmkit narrate --edition all` narrates both editions until every thought holds an accepted take. `filmkit build all` assembles the soundtracks and captions, draws each edition's captioned picture on the engine's native canvas and derives its picture without captions from it, and packages the four films of each edition, offline and only under `build/`; `filmkit plan all` first prints what it will do, each node's state, host class and last seconds, and writes nothing. `filmkit verify --technical-only` then hashes every recorded file, judges every node of the build and checks the packaged films.

The narration, the renders and the packaging are heavy work, and each heavy command runs as the child of a ticket in ETHOS's host queue: `ethos host run` runs it once the host admits it, with its worker cap, and exits with its status. The engine takes no ticket itself. Where `filmkit plan all` shows light work due beside heavy work, run `filmkit build` with those light nodes first, outside any ticket; where heavy work of several kinds is not measured to fit 30 minutes together, `filmkit build all` names one invocation for each kind, each to run under a ticket of its own.

```bash
uv run --python 3.12 --frozen --offline filmkit check
ethos host run --wait <seconds> --root "$PWD" -- uv run --python 3.12 --frozen --offline filmkit narrate --edition all
uv run --python 3.12 --frozen --offline filmkit plan all
ethos host run --wait <seconds> --root "$PWD" -- uv run --python 3.12 --frozen --offline filmkit build all
uv run --python 3.12 --frozen --offline filmkit verify --technical-only
```

## Rebuilding a release

A release is rebuilt from its tag in a clean clone right after `filmkit release` records it and its tag stands on the forges, while the releasing checkout's `build/artifacts/release/` holds the assets that `filmkit release` staged, the release's one full set; a release page carries only part of that set, so the comparison runs on the host that holds it. The rebuild follows the steps that the pinned filmkit release's `docs/build-a-film.md` sets out under "Rebuilding a release": Git clones the tag, the film's bootstrap installs the tag's engine, and the verbs supply and rebuild it, each heavy one under a ticket of its own. The comparison then holds the rebuild to that set under the reproduction standard, in one more ticket, with `<assets>` that folder and `<file>` a path outside the clone, where it writes its report:

```bash
ethos host run --wait <seconds> --root "$PWD" -- uv run --python 3.12 --frozen --offline filmkit verify --release <assets> --clean-clone --report <file>
```

The comparison refuses a checkout that is not a clean clone of the tag built in place, and an asset or a film-bound source that differs from the release record; it accepts a published review only when it binds the release's films and the current script and composition. It then compares the rebuild layer by layer: each soundtrack and each edition's two staged picture documents, with captions and without them, must hold the recorded bytes, and the captions, transcripts and covers the release's bytes. Each of the eight films must have its released film's frame count, streams, chapters and tags. A film rebuilt by the FFmpeg that encoded it has its audio and every frame decoded and compared, each frame's PSNR at or above the floor the release record states; a film rebuilt by another FFmpeg, or whose record names no FFmpeg, has its audio compared through the soundtrack's recorded bytes, and its picture through the drawn-frame digest where the renderer drew it for the release and for the rebuild, otherwise by decoded frames against the floor. The films are not compared byte for byte: packaging stamps each film with the time it was made, and two renders of one stage need not encode the same bytes. The report states the tag, the commit, the clone's time and address and each asset by its name and SHA-256, and it goes on the release's page beside its record.

## Checks

`mise run check` runs the picture tests, the Markdown format check and the Python tests. The picture tests check that `picture/film.js` is the bundle of the modules under `picture/film/` and run the composition of each edition through the engine's test entry, headlessly, over the timeline the engine derives from its script. The repository is governed by [ETHOS](https://github.com/HengYangDS/ethos): `ethos prove --full --execute` runs the portable proof that hosted CI also runs, including the `film-checks` gate, which runs the Python checks of the declaration, the engine pin, the release record and the fonts through the installed engine, and the `film-sources` gate, which runs `filmkit check --read-only` on the source that the supply placed. `filmkit supply --source-only` places that source alone and is run again whenever the manifest's pin moves. After a rebuild, `ethos prove --host --gate film-media --gate film-reproduction --execute` verifies the films and their reproduction on this host through `filmkit verify --technical-only` and `filmkit verify --release`.

## Layout

| Path                            | Contents                                                                                                                                                                                                                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `content/`                      | The film's declaration `film.toml` with each player's summary and colours, each edition's script, cast, pronunciation and analyst readings in `content/<code>/`, the entry page, the source manifest, the concept contract `concepts.toml`, the review prompt and the release record. |
| `picture/`                      | The picture composition: its modules under `picture/film/`, the bundle `picture/film.js` that the engine reads, and the page and styles that stage it.                                                                                                                                |
| `assets/`                       | The narrator's identity recording `audio/narrator-identity.wav`, each edition's reference recording `audio/<code>/narration-reference.wav` and cover `cover/ethos-cover-<code>.png`, and the fonts.                                                                                   |
| `tests/`                        | The film's tests: the composition of both editions, the declaration, the release record and the fonts.                                                                                                                                                                                |
| `openspec/`                     | The accepted specification and any open Change.                                                                                                                                                                                                                                       |
| `system/gates.toml`, `.config/` | The ETHOS gates, the check policies, the CI declaration and the locked toolchain with its tasks.                                                                                                                                                                                      |

## License

The code is licensed under the [MIT License](LICENSE). The films' content, which is the scripts, casts and pronunciations, the narrator's recordings, and the films, captions, transcripts and covers built from them, is licensed under [Creative Commons Attribution 4.0 International](LICENSES/CC-BY-4.0.txt). The fonts in `assets/fonts/` keep the SIL Open Font License 1.1, whose texts lie beside them. [NOTICE](NOTICE) names the content's paths, the third-party software, models and data the build installs under their own licenses, and where the narrator's voice came from.
