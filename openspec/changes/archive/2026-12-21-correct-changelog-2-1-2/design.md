# Design

## Context

`CHANGELOG.md` records the releases of the ETHOS introduction films. Its `[2.1.2]` entry was
written when the release was cut and its tag `v2.1.2` is signed; the tag cannot be rewritten, and
the 2.1.2 release page on GitHub carries the corrected statement with a `Correction:` line. The
file on `dev` and `main` still names the 2.1.1 page as holding the films. See `proposal.md` for
why, and the `film-publication` requirement "A superseded page keeps its record": a page of a
release whose films a later release rebuilt and verified keeps its record and loses its films, so
the two 1080p captioned films stay on the 2.1.0 page.

## Goals / Non-Goals

**Goals:**

- The `[2.1.2]` entry in `CHANGELOG.md` names the 2.1.0 page as the one that keeps its record and
  its 1080p captioned films.
- A reader of the file on `dev` or `main` learns that the released tag keeps the original wording.
- The rest of the file keeps its bytes.

**Non-Goals:**

- Rewriting tag `v2.1.2`, its release page or any archived Change.
- Changing any film, source, build, test or gate.

## Decisions

### 1. Correct the page name in place

The bullet keeps its shape: "The 2.1.1 page keeps its record and its 1080p captioned films" becomes
"The 2.1.0 page keeps its record and its 1080p captioned films", which is the sentence the `[2.1.1]`
entry and the README's "The films" already state; the next clause, on the 2.1.2 page, stays.

Alternative considered: drop the clause naming the page. Rejected because the 2.1.1 entry states
where the films are, and a reader checking a page against the entry needs the page named.

### 2. Record the correction under `[Unreleased]`

`## [Unreleased]` holds a `### Fixed` bullet: the `[2.1.2]` entry now names the 2.1.0 page, the two
1080p captioned films stay there, and tag `v2.1.2` keeps the entry as released. A released entry
changed after its tag is otherwise silent in the file; the bullet makes the difference between the
tag and `dev` readable without a side note.

Alternative considered: change the sentence alone with no Unreleased bullet. Rejected because the
file would then read the same under the tag and on `dev` while the bytes differ, and nothing in the
file would tell a reader which text was released.

### 3. Leave the tag and the archived Changes as they are

Tag `v2.1.2` and the archived Change `2026-12-21-adopt-filmkit-0-49-0` are the release record and
stay as written; the release page already carries the correction.

## Risks / Trade-offs

- A reader takes the `dev` text for what the tag shipped → the Unreleased bullet and the release
  page's `Correction:` line say that the tag keeps the original wording.
- A later release moves the Unreleased bullet into its own entry → the bullet reads as a statement
  about the `[2.1.2]` entry, which stays true in any later release.

## Migration Plan

One commit on the lane's branch changes `CHANGELOG.md`; `git revert` undoes it. Nothing reads the
`[2.1.2]` entry at build time.

## Open Questions

None.
