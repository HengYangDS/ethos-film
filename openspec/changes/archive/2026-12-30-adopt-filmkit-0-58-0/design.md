## Context

See [proposal.md](proposal.md). The forward plan's standing rule A1 adopts each filmkit release
by rebuilding and comparing with the current release; a film that differs is reported to the
owner.

## Goals / Non-Goals

**Goals:** the repository runs filmkit 0.58.0 with `filmkit check` passing and the rebuild
compared with release 2.1.9.

**Non-Goals:** changing script words, narration or any picture the engine does not change;
declaring `[text_review]` (this film does not use it).

## Decisions

1. **Adopt 0.58.0 directly.** 0.58.0 is the latest stable and additive: the text-review
   declaration is optional and this film declares none, so the film's behaviour is unchanged.
2. **Pin alone if the films equal 2.1.9.** The rebuilt films are compared with the v2.1.9
   published films (decoded audio, container, documents and frames against the recorded 45 dB
   floors). Equal films mean no new edition: the pin lands on `dev` and ships with the next
   edition. A differing film stops the work for the owner's decision.

## Risks / Trade-offs

- [An engine change alters output] → the comparison with 2.1.9 detects it; a differing film
  stops for the owner.

## Outcome

The rebuilt 1080p captioned films, captions, transcripts and covers are byte-identical to
release 2.1.9's (comparison in `build/evidence/adopt-filmkit-0-58-0/comparison.md`), so no
edition is cut. The Change is archived and proven, then `ethos land`, `ethos land --closeout`
and `ethos publish` of `dev`; the pin ships with the next edition, whose changelog entry records
it under Unreleased.
