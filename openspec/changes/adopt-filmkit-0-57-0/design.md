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
2. **Declare `[picture] chapter_hold = 0.8`.** `filmkit check` names one finding: zh's designed
   chapter pause 2.15 s is shorter than the 2.35 s a 1.0 s hold needs. The film keeps both
   editions' designed pauses (zh 2.15 s, en 2.6 s) and declares the hold its Chinese pause
   affords (0.8 + 1.35 = 2.15 s); no script or narration timing changes.

## Risks / Trade-offs

- [The engine changes every film's chapter timing] → the rebuild and comparison with 2.1.8 show
  the difference; a new edition with its own review is reported to the owner before it is cut.
