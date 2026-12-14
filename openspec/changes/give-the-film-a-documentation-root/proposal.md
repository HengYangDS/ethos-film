## Why

ETHOS's owner decided that every repository ETHOS governs has one declared documentation root,
which exists and holds at least one document, and that the first-level directories of that root
are seven role homes: `governance`, `architecture`, `reference`, `guides`, `decisions`, `research`
and `plans` [S1]. ETHOS reads the Markdown under the root that a repository's profile declares,
and `docs/` where the profile declares none [S2]. The film's profile declares none, and neither
its `dev` nor its December lane has a `docs/` [S3], so the film meets neither part of the rule.

The least root that ETHOS's documentation gates accept holds one page. The docs registry refuses a
`README.md` under the root whose directory holds nothing else
(`docs_readme_without_children`), requires a README where a directory has two or more children,
and gives none to a directory with one [S2]; an index alone therefore fails, and a root with one
page needs no index.

The film's documentation does not say which tool reads which part of the repository. The README's
section "Layout" says what each folder holds; a page that explains the parts would restate that
table, so the table moves to the page and the README routes to it.

## What Changes

- **One page under one role home.** `docs/architecture/sources-and-engine.md`, with ETHOS's front
  matter (role `explanation`, state `canonical`), holds the README's layout table word for word
  and says which tool reads each part: the engine, ETHOS and the toolchain, with routes to the
  README and the contributing guide for what they state.
- **The README routes.** Its section "Layout" keeps its heading and one sentence that routes to the
  page.
- **The formatter reads the root.** `package.json`'s two Markdown formatter scripts name
  `docs/**/*.md`, as filmkit's do.
- **The requirement.** `film-publication` gains the requirement that the documentation has one
  root.
- **The record.** The Changelog records the root under `Added`.

Out of scope: every file under `picture/`, `content/`, `assets/` and `tests/`; the edition's Change
`ethos-film-december-edition`; the contributing guide, the README's other sections and the
profile; an index `docs/README.md`, which ETHOS asks for at a second page; and ETHOS's table from
a document role to its home, which ETHOS has not decided.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `film-publication`: adds the requirement "The documentation has one root".

## Impact

- **Text:** `README.md`, the new `docs/architecture/sources-and-engine.md` and `CHANGELOG.md`.
- **Configuration:** `package.json`'s scripts `format:markdown` and `format:markdown:check`.
- **Specification:** `openspec/specs/film-publication/spec.md` through this Change's delta.
- **Proof:** ETHOS's documentation gates `docs-registry`, `markdown-links`, `markdown-lint` and
  `prose` already run in the film's proof through ETHOS's own gate set [S2]; from this Change the
  registry reads one page.
- **Unchanged:** every film-bound source and its record in `content/release.json`, the films'
  bytes, `.ethos/profile.toml` and `system/gates.toml`.
- **Lane:** the Change lands in the December lane beside `ethos-film-december-edition` and
  `move-supply-to-latest-stable`, is proven by the lane's one closeout proof and is released with
  the edition.

Owner: the film's maintainer. Sources: [S1] ETHOS's `docs/decisions/dr-0042-seven-role-homes.md`
(the owner's decision of 10 December 2026 on the role homes) and `[documents] role_homes` in
`src/ethos/contracts/paradigm/paradigm.toml`, both at `v0.2.0-beta.15` and at `ee1b6b647`; the
rule that the root exists and holds a document reached the film's maintainer from ETHOS's
maintainer on 14 December 2026, as that owner's decision of 7 December 2026; no tracked text of
ETHOS at `ee1b6b647` states it yet, and this Change rests on the relay. [S2] ETHOS at
`v0.2.0-beta.15`, the release that the film's Mise configuration pins:
`docs/governance/docs-registry.md` ("Directory entrypoint rule"), `src/ethos/repository/profile.py`
(`RepositoryRoots`), `src/ethos/repository/registry/docs/health.py` (`readme_disposition_gaps`),
`system/gates.toml` and `src/ethos/repository/policy/quality/gate_composition.py`
(`select_gate_declaration`). [S3] `git ls-tree` of the film's `dev` at `10ac67a` and of the lane's
head at `159b1b8`.
