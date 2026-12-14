## Context

See [proposal.md](proposal.md). At the lane's head `159b1b8` the film's documentation is three
files at the repository's root: `README.md` (50 nonblank lines: the films, rebuilding them,
rebuilding a release, the checks, the layout and the license), `CONTRIBUTING.md` (56: the
maintainer's tasks) and `AGENTS.md` (8: the agents' entry). Its profile declares no roots, so ETHOS
reads `docs/`, which does not exist.

ETHOS's own gate set at `v0.2.0-beta.15`, the release the film's Mise configuration pins, declares
`docs-registry`, `markdown-links`, `markdown-lint` and `prose`, each with
`required_for_paths = ["*.md"]`, and `select_gate_declaration` adds such a gate to the proof of
every repository whose authored paths match. The film's proof therefore runs all four on its root
Markdown files today, and the registry reads no page.

At that release the registry (`src/ethos/repository/registry/docs/health.py`) asks of each page
under the root: front matter with `subject`, `role`, `state` and `relations`; a role and a state
that the paradigm declares; a visible title and text; every `current_owner`, `projects`, `derives`,
`derives_from`, `constrained_by` or `part_of` relation resolving; every `ethos` command in an
example naming a command of the catalog; a `README.md` of role `index`, within 100 nonblank lines,
with a link to a child; a README in every directory of two or more children; and no README in a
directory that holds nothing else. Each failure is a required gap.

No gate reads the role homes yet, and no tracked text maps a document role to its home: DR-0042
leaves that table to the check that will read them. At `ee1b6b647` ETHOS keeps 13 of its 15
pages of the role `explanation` in `architecture/`, the other two in `governance/`, and all four of
its how-to pages in `guides/`.

The engine's documentation is the precedent. filmkit's Change `document-the-engine`, archived on
28 November 2026, gave the engine a `docs/` of an index and five pages moved from its README, named
`docs/**/*.md` in its formatter scripts, left its profile and gates file alone and put its
requirement in `engine-distribution`. It came before DR-0042, so its pages stand directly in
`docs/`.

## Goals / Non-Goals

**Goals:**

- The film meets the rule with the least that also serves a maintainer: one root, `docs/`, holding
  one page in a role home that ETHOS's documentation gates accept, a route to it from the README,
  and a requirement that keeps them.

**Non-Goals:**

- The README's other sections and the contributing guide, which stay where they are; decision 7
  says where they would join.
- The edition's Change and every file under `picture/`, `content/`, `assets/` and `tests/`.
- ETHOS's table from a document role to its home, and a taxonomy of the film's own roles.

## Decisions

Each decision below was taken by the film's maintainer on 14 December 2026, within this Change.

1. **One page and no index.** The registry refuses a `README.md` in a directory that holds nothing
   else (`docs_readme_without_children`), requires one where a directory has two or more children,
   and gives none to a directory with one ("Directory entrypoint rule" of ETHOS's Docs Registry).
   Considered: an index alone, which the registry refuses; an index and one page, an index that no
   rule asks for; and one page, chosen. The trade-off: the root has no entrance of its own, so the
   README's section "Layout" routes to the page, and the index comes with the second page.
2. **The page explains the parts of the repository and who reads them.** No page of the film says
   which tool reads which part, though every maintainer's task starts from that, and the README's
   table says only what each part holds. Considered: moving the README's section "Rebuilding a
   release" into `guides/`, a how-to that only the host holding the staged release can follow and
   whose command and report the contributing guide restates; a reference of what each check
   verifies, from the README's "Checks" and the contributing guide's "Verify a change"; and this
   page, chosen because it serves every maintainer's task and needs no merge of two texts that
   differ. The trade-off: the page holds new text beside the moved table, and each claim of it has
   its source in the table after these decisions. Its role is `explanation`, which the paradigm
   declares, and its home `architecture`, where ETHOS keeps most of its own explanation pages; the
   home follows ETHOS's tree, not a rule, until ETHOS decides the table.
3. **The README's table moves word for word, and the README routes.** The page would otherwise
   restate the README's six rows. Its table then adds three rows for what the moved table never
   reached: `docs/` itself, `.ethos/` and the license files, as the review of 14 December asked;
   the six moved rows stay the README's at `159b1b8` cell for cell. The README keeps its heading "Layout" with one sentence that
   routes to the page, so a link to `README.md#layout` still lands on the route; no tracked file of
   the film links to that heading (`git grep` at `159b1b8`). The contributing guide does not
   change: it holds no table of the layout, and the page links to its sections instead of
   restating them.
4. **The profile and the gates file stay.** `docs/` is ETHOS's default root, and ETHOS writes a
   profile without its defaults (`render_repository_profile`, `exclude_defaults=True`), so a
   declared `[roots] docs` would state the default a second time. The four documentation gates
   already run through ETHOS's gate set; a declaration of them in `system/gates.toml` would be a
   copy that ETHOS refuses once it differs (`common_gate_execution_conflict`). The page uses the
   paradigm's roles and states, so no `docs/_meta/taxonomy.toml` is written.
5. **The formatter reads the root.** `format:markdown` and `format:markdown:check` name
   `docs/**/*.md` after the root files, where filmkit's name them, so `mise run fix` and
   `mise run check` format and check every page.
6. **The requirement joins `film-publication`.** Of the four specifications, `film-production`
   holds what the films say and how they are made, `film-reproduction` how they are rebuilt and
   compared, `toolchain` the interpreter, and `film-publication` what the published repository
   carries: its licenses, linked from the README, and a tracked tree of sources only. One
   documentation root that the README routes to is a property of that published tree. Considered:
   `film-reproduction`, which the page's subject touches but whose requirements bind the build and
   the comparison, which a root changes in nothing; and a capability of its own, for one
   requirement. The trade-off: the Purpose of `film-publication` names licenses and release assets,
   not documentation; it stays, since the root documents the published sources it names and no
   delta carries a Purpose. The requirement's text is 350 characters. It states the film's own
   obligation and leaves the front matter and the rest of what its gates check to ETHOS.
7. **Where a later page would join.** Built: none of these.
   - `guides/`: the README's "Rebuilding a release", the candidate of decision 2, whose move would
     turn the contributing guide's restatement of its command into a route; and the README's
     "Rebuilding the films", if the owner extends to the film the thin README of filmkit's
     `document-the-engine`, whose proposal named this lane for that form.
   - `reference/`: what each check and gate verifies, from the README's "Checks" and the
     contributing guide's "Verify a change", which differ at `159b1b8`: `filmkit supply source`
     against `filmkit supply source tokenizer`, `ethos prove --full --execute` against
     `ethos prove --host --execute --full --json`, and only the guide names the lock check.
   - `decisions/`: the film's first decision record, in ETHOS's form, once a choice must outlive
     its Change.
   - `docs/README.md`: with the second page, as the registry requires at two children.
   - `governance/`, `research/` and `plans/`: none foreseen; the film's plans live in its OpenSpec
     Changes.

The page of decision 2 rests on these sources for each claim beyond the moved table; a path alone is
the film's at `159b1b8`, and "filmkit" is the engine at `v0.46.0`, the tag that `pyproject.toml`
pins.

| Claim                                                                                                      | Source                                                                                                                         |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| The engine finds the film by `content/film.toml`                                                           | filmkit `docs/film-layout.md`, its opening                                                                                     |
| It reads the entry page, source manifest, concept contract, review prompt and fonts named                  | `content/film.toml`: `entry`, `source_manifest`, `concepts`, `[review] prompt`, `[picture] fonts`                              |
| Each edition's files stand where its language code and the film's prefix place them                        | filmkit `docs/film-layout.md` and `src/filmkit/places.py`                                                                      |
| Each cast names the identity recording its reference derives from                                          | `content/zh/voice-reference.json` and `content/en/voice-reference.json`, `identity_root.path`                                  |
| From `picture/` the engine reads the bundle, its page and styles                                           | filmkit `docs/film-layout.md`, its table; `.gitattributes`, the comment on `picture/film.js`                                   |
| `filmkit check` holds the four manifests and locks to the engine's record                                  | `pyproject.toml`, the comment on `[tool.uv.sources]`; filmkit `src/filmkit/check.py`, `npm_packages` and the Python lock check |
| `filmkit edit` writes scripts, casts and readings; a binding writes the cast; `filmkit release` the record | filmkit `docs/film-layout.md`, "The sources the engine writes"                                                                 |
| `filmkit subset` writes the Chinese font subsets                                                           | `content/film.toml`, `[[picture.subsets]]`; filmkit `CHANGELOG.md`, Change `cut-a-films-font-subsets`                          |
| The format policy keeps these and the other bound sources from ETHOS's formatter                           | `.config/checks/format-selection/policy.toml`, `film-media-bound-sources` and `engine-written-sources`                         |
| ETHOS reads `.ethos/`, `system/gates.toml`, the check policies and the CI declaration                      | `.ethos/profile.toml`, `[proof] gate_registry`; `.config/checks/ci-projection/policy.toml`                                     |
| Mise, npm and uv read their own files, npm's configuration through Mise's environment                      | `.config/mise/config.toml`, `[env]`; `pyproject.toml`, `[tool.uv]`                                                             |
| The modules reach the engine only through the bundle                                                       | `.gitattributes`, the comment on `picture/film.js`                                                                             |

## The review of 14 December 2026

A reader that had not seen the Change read it at `426e6be` and answered `merge after the three
material fixes`; no finding was blocking. Each is answered here or in the page:

| Finding                                                                                                                                                      | Answer                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The requirement said "keep its documentation under one root, `docs/`", which the tree does not meet while `README.md` and `CONTRIBUTING.md` stay at the root | The requirement now reads "The repository's documentation root SHALL be `docs/`", and the rest of it keeps the page, the role home and the README's route; 350 characters                               |
| "The film's sources and its engine shows…" disagreed in number in the README's route                                                                         | The route is the reader's sentence, "See [The film's sources and its engine](…) for where each part of the repository stands and which tool reads it."                                                  |
| The page's opening and its last bullet gave two facts a second source in the README and the contributing guide                                               | The opening is the route to the engine's pin and to the contributing guide; the last bullet states that the engine reaches the modules only through the bundle and names the guide as that rule's owner |
| "the engine release that the README's Rebuilding the films names": that section names the pin files, not a release                                           | The page now says "the release `pyproject.toml` pins, as [Rebuilding the films](…) states"                                                                                                              |
| Scenario 1 listed ETHOS's seven role-home names, a second copy of `[documents] role_homes`                                                                   | The requirement and the scenario cite the paradigm's `[documents] role_homes`; no name is copied                                                                                                        |
| The table left out `docs/` itself, `.ethos/`, `LICENSE`, `LICENSES/` and `NOTICE`                                                                            | Decision 3 adds their three rows                                                                                                                                                                        |

The reader's own checks stand as evidence of the head it read: OpenSpec 2.4.0 valid under `--strict`,
Prettier clean, list spacing clean, every touched file under 500 nonblank lines, the six moved rows
byte-identical to the README's at `159b1b8`, and each tool-reading claim true against the film at
`159b1b8` and filmkit `v0.46.0`. It did not rerun task 3.1's gates, and it read the root rule as
resting on the relay, as the proposal states.

## Risks / Trade-offs

- **A base that moved.** `README.md`, `package.json` and `CHANGELOG.md` are taken at `159b1b8`, and
  the edition's Change has edited each of them in this lane. Before committing, the lane's
  maintainer compares each with the lane's head and applies this Change's lines to the head where
  the file has moved.
- **Gates not yet run.** The drafter ran none of ETHOS's gates; task 3.1 runs them. `prose` and
  `markdown-lint` may name wording or layout of the page.
- **A role home of one page.** DR-0027's structure rule S3 counts a directory whose subtree is one
  file as a gap unless it is a home; its report has not shipped at `v0.2.0-beta.15`, and no text
  says whether a role home is such a home. If the report names `docs/architecture/`, the remedy is
  the second page and the index, not a move out of the role home.
- **ETHOS's table may differ.** If the table from role to home puts `explanation` elsewhere, the
  page moves in its own Change, with the README's route.
- **The engine moves.** The page says what filmkit `v0.46.0` reads; an engine that reads another
  file changes the page in the Change that pins it. The page names the pinned release's
  `docs/film-layout.md` for the form of each file, never a version.
