## Context

See [proposal.md](proposal.md). The standing rule A1 adopts each filmkit release by rebuilding
and comparing with the current release; a film that differs is reported to the owner.

## Goals / Non-Goals

**Goals:** the repository runs filmkit 0.61.0 with `filmkit check` passing and the rebuild
compared with release 2.2.0.

**Non-Goals:** changing script words, narration or any picture; editing this repository's
`CONTRIBUTING.md` for 0.61.0's text unless the engine's own guidance requires it.

## Decisions

1. **Adopt 0.61.0 directly.** 0.61.0 adds a run-record field that gates nothing and names
   pre-archive checks in its own `CONTRIBUTING.md`.
2. **Pin alone if the films equal 2.2.0.** The rebuilt films are compared with the v2.2.0
   published films and documents by SHA-256. Equal films mean no new edition: the pin lands on
   `dev` and ships with the next edition. A differing film stops the work for the owner's
   decision.

## Risks / Trade-offs

- [An engine change alters output] → the comparison with 2.2.0 detects it; a differing film
  stops for the owner.

## Outcome

The rebuilt films, captions, transcripts and covers are byte-identical to release 2.2.0's
(comparison in `build/evidence/adopt-filmkit-0-61-0/comparison.md`), so no edition is cut. The
Change is archived and proven, then `ethos land`, `ethos land --closeout` and `ethos publish` of
`dev`; the pin ships with the next edition.
