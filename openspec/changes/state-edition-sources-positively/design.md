# Design

## Context

`tests/test_film.py` holds `test_no_edition_holds_a_player_of_its_own`, which asserts that
`player.html` does not exist in each edition's folder. The ETHOS positive-contract reading lists
that line as a reverse-patch assertion: it names what is absent instead of stating what the folder
holds. See `proposal.md` for why; a positive contract asserts the complete accepted set by
equality instead of asserting that a name is absent.

## Goals / Non-Goals

**Goals:**

- The test states the edition folder's complete accepted set by equality.
- The reading names no line in this repository.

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
  full, which keeps the contract exact.

## Migration Plan

One commit on the lane's branch changes `tests/test_film.py` only. Nothing reads the test at build
time, so a rollback is `git revert`.

## Open Questions

None.
