# Design

## Context

See `proposal.md`. filmkit 0.50.0 (tag `v0.50.0`, published 2026-12-22) carries the Change
`conform-to-the-screen-surface` and nothing else: one presentation module per language owns every write
to standard output and standard error; an engine tool writes one JSON document on standard output and
its progress and diagnostics as structured log records on standard error; the `filmkit` command renders
each verb's result as a human frame, or the document with `--json`; a refusal is one problem; the exit
status tells success from failure in both renderings. The release record (`released.json`) is equal to
v0.49.1's in all 62 entries, so no npm or Python package version moves. The film's gates call `filmkit
check --read-only` and `filmkit verify --technical-only` / `--release` through ETHOS adapters and read
their exit status and document; the release states the computation and records are unchanged, and the
proof on the lane head shows whether the adapters read the new rendering as before.

## Goals / Non-Goals

**Goals:**

- Both editions are rebuilt under filmkit v0.50.0; the rebuilt films' streams and metadata differ from
  2.1.2's only in the version tag.
- Review round 26 covers the rebuilt films; release 2.1.3 is recorded, delivered, tagged and published;
  the clean-clone report passes on tag `v2.1.3`.

**Non-Goals:**

- Changing any word, narration take, caption, picture law, palette value or drawn frame.
- Changing the `v2.1.0`, `v2.1.1` or `v2.1.2` pages or publishing a film on the 2.1.3 page.
- Declaring `[screen] modules` in `.ethos/profile.toml`; the pinned ETHOS v0.2.0-beta.15 does not read
  that key and the declaration lands with the pin upgrade to v0.2.0-beta.18 or later.

## Decisions

1. **The engine is filmkit v0.50.0; the pin and document versions are written with `filmkit adopt`.**
   `filmkit adopt v0.50.0` reads the release record at the tag and writes the tag into `pyproject.toml`
   and each version `NOTICE`, `README.md` and `CONTRIBUTING.md` state for a package whose adopted
   version the record holds; `uv lock`, `npm install --package-lock-only --include=dev`, `mise run
bootstrap` and `filmkit check` follow as the film's steps. The release record equals v0.49.1's, so
   the npm pins and `package-lock.json` stay.
2. **Release 2.1.3 is reviewed by round 26 and compared with 2.1.2.** A new `VERSION` changes each
   film's `Information` tag and the engine version changes every run record; round 26 is prepared over
   the rebuilt build and recorded. The streams and metadata of both builds are compared first: every
   stream digest and the creation date equal 2.1.2's and the only tag difference is the version.
3. **The release's changelog section is written with fields.** `filmkit release` fills `{{version}}`,
   `{{lowest dimension}}` and each edition's `{{<code> score}}` and `{{<code> notes}}` from the recorded
   reviews; the `[Unreleased]` text carries those fields and no hard-coded scores.

## Risks / Trade-offs

- [An ETHOS gate adapter reads filmkit's old output and the new rendering breaks it] → the proof on the
  lane head runs `film-sources` and `film-checks`; a failure is repaired at the adapter's owner before
  the release.
- [A drawn frame differs from 2.1.2's though the engine's computation is unchanged] → the rebuilt films
  are compared with 2.1.2's staged films before the review round; a stream digest difference stops the
  release and goes to the owner.
- [Round 26 finds a note, or a review threshold fails] → the finding is repaired at its owner and the
  round repeated; a build that fails a floor is not released.

## Migration Plan

The Change pins v0.50.0 in its own commit, rebuilds under it, and lands on `dev` with `main` as its
mirror; a pushed tag is not moved. `git revert` before the tag undoes the pin.

## Open Questions

None.
