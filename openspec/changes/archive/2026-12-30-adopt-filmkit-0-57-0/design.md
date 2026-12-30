## Context

See [proposal.md](proposal.md). The forward plan's standing rule A1 adopts each filmkit release
by rebuilding and comparing with the current release; a film that differs is reported to the
owner.

## Goals / Non-Goals

**Goals:** the repository runs filmkit 0.57.0 with `filmkit check` passing and the rebuild
compared with release 2.1.8.

**Non-Goals:** changing script words, narration or any picture the engine does not change.

## Decisions

1. **Adopt 0.57.0 directly.** 0.57.0 is the latest stable; the adoption moves `pyproject.toml`,
   `NOTICE` and `uv.lock` (filmkit only).
2. **Declare `[picture] chapter_hold = 0.3`.** `filmkit check` names one finding: zh's designed
   chapter pause 2.15 s is shorter than the 2.35 s a 1.0 s hold needs. 0.57.0 measures the hold
   from full opacity (at segment start + 0.2 s) and starts the scene 0.1 s after the card begins
   to leave; 0.3 s puts the scene opening at segment start + 0.6 s, where 0.55.1's
   `CARD_STANDS = 0.6` put it, and keeps the timeline's chapter picture lead at 0.6 of the gap
   (0.3 + 0.85 = 1.15 s, under zh's 1.29 s). Both designed pauses afford it (least 0.3 + 1.35 =
   1.65 s). The engine moves the card's fade start 0.05 s later (`AHEAD` 0.15 to 0.1), so the
   rebuilt films differ from 2.1.8 at chapter cards and cannot be published as a pin-only edition.

## Risks / Trade-offs

- [The engine changes every film's chapter timing] → the rebuild and comparison with 2.1.8 show
  the difference; a new edition with its own review is reported to the owner before it is cut.

## Edition 2.1.9

The owner chose to cut the next edition with these films at 13:43 on 30 December 2026. `VERSION`
moves 2.1.8 to 2.1.9 and the `[Unreleased]` entry states the adoption and the rebuild's measured
difference from 2.1.8; the entry's review sentence is written after `filmkit review record`, and
review round 32 is prepared on the 2.1.9 films with round 31 as its previous round.

This Change is archived once tasks 1–3 are ticked, and the full proof runs at the archived head
before `ethos land`. The steps that follow the archive are: `ethos land`,
`ethos land --closeout`, `ethos land --release` at the archived head (tag `v2.1.9`), `ethos
publish` of `dev`, `main` and the tag, the GitHub release page (15 viewing assets and
`report.json`), a clean-clone rebuild of the tag with its reproduction report, and the lane's
retirement.
