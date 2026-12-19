# Design

## Context

`tests/test_film.py` held `test_no_edition_holds_a_player_of_its_own`, which asserted that
`player.html` does not exist in each edition's folder. The ETHOS positive-contract reading lists
that line as a reverse-patch assertion: it names what is absent instead of stating what the folder
holds. See `proposal.md` for why; a positive contract asserts the complete accepted set by
equality instead of asserting that a name is absent.

## Goals / Non-Goals

**Goals:**

- The test states the edition folder's complete accepted set by equality.
- The line the reading named no longer holds an absence assertion.

**Non-Goals:**

- Changing any film source, build, gate, engine pin or CI file.
- Rewriting tests the reading does not list.

## Decisions

### 1. The edition folder equals its four declared sources

The engine's one place rule (`filmkit/places.py`) puts an edition's four source files in its folder:
`film-script.json`, `voice-reference.json`, `pronunciation.json` and `readings.json`. The test
compares the sorted names of the folder's entries with exactly those four names. The player is
rendered from the declaration rather than stored in the folder, so the closed set states that fact
positively.

Alternative considered: assert that the edition's `places` attributes equal the four paths' parent.
Rejected because the expected set would then be derived from the same declaration the test checks,
so a wrong place rule would pass unnoticed; the literal names keep the test an independent contract.

## Risks / Trade-offs

- A later engine release that adds a source file under `content/<code>/` fails this test until the
  contract is updated. That is the intended signal of a closed set, and the test's message prints
  the folder's names.
- A stray untracked file in an edition folder fails the test locally. The folder is checked in
  full, which keeps the contract exact; hidden files such as `.DS_Store` are included, so a
  checkout that carries one fails until it is removed.

## Migration Plan

One commit on the lane's branch changes `tests/test_film.py` and adds this Change's documents.
Nothing reads the test at build time, so a rollback is `git revert`.

## Review

An independent read-only review of commit `81dd851` found no important defect and raised these
points:

- Hidden OS metadata (`.DS_Store`) or an interrupted write's sibling file in an edition folder
  fails the test. Accepted as the closed set's cost; filtering dot-prefixed names would let an
  entry the folder holds go unstated.
- Absence-style checks in `tests/picture/test_fonts.py` and `tests/test_film.py:36` are not
  reverse patches of a retired name or file; `proposal.md` leaves them out of scope.
- Task 1.3's evidence is narrowed to the line the reading named; rerunning the reading belongs to
  the ETHOS positive-contract lane, not this repository.
- The test rename and the Migration Plan wording are corrected in this change.
- The test checks the folder's entry set, not that each `places` attribute points at one of the
  four files; decision 1 keeps the literal names independent of the declaration, and engine loads
  check the attribute paths.

## Open Questions

None.
