# Proposal

## Why

ETHOS's positive-contract reading of 2026-12-19 lists one line in this repository,
`tests/test_film.py:52`: the test asserts only that no edition folder holds a `player.html`. A
positive contract states the complete accepted set by equality instead of asserting that a name is
absent.

## What Changes

- `tests/test_film.py` replaces that assertion with the edition folder's entries equal to the four
  source files the engine reads there: `film-script.json`, `pronunciation.json`, `readings.json`
  and `voice-reference.json`. The player is rendered from the declaration, so the folder holds no
  other file.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The behaviour under test is unchanged and only the assertion states the accepted set, so
`.openspec.yaml` sets `skip_specs: true`.

## Impact

`tests/test_film.py` alone. No film source, build, gate or CI file changes. The Change lands on
`dev`, and `main` follows as its mirror. `tasks.md` is the sole progress ledger.

Out of scope: the positive-contract readings in other repositories, and every other test in this
repository that the ETHOS reading did not list.
