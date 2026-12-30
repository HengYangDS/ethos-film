## Context

See [proposal.md](proposal.md). The retrospective of 2026-12-30 names `CONTRIBUTING.md`
sections Review and Release as the tracked owner of the release order.

## Goals / Non-Goals

**Goals:** the maintainer's guide states the order that keeps a recorded review covering the
delivered build and keeps a published tag's changelog accurate.

**Non-Goals:** changing any command, the film, the release records or the 2.1.7/2.1.8 tags.

## Decisions

1. **Two sentences in the existing paragraphs.** The review paragraph gains the order of
   `VERSION`, the changelog entry, `filmkit review prepare`, the review, `filmkit review record`
   and the recorded scores; the release section gains the immutability of a published tag and
   where a correction lands.
2. **No new section.** The guide's existing structure already owns these steps.

## Risks / Trade-offs

- [The prose describes ETHOS's tag rule, which may change] → the sentence says a published
  release tag is not moved in ETHOS; if ETHOS gains a supported move, the sentence changes with
  it.
