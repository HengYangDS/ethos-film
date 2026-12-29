## Context

See [proposal.md](proposal.md). Edition 2.1.7 was cut and released before the round-30
re-review of the 2.1.7-stamped films; the changelog sentence written at the cut keeps the first
review's numbers (99.7, five notes).

## Goals / Non-Goals

**Goals:** the tagged changelog and the release page state the recorded round-30 review.

**Non-Goals:** changing any film, script, review record or release record.

## Decisions

1. **Correct the sentence, not the review.** The recorded review is the authority; the changelog
   sentence is changed to its numbers (99.8, four notes, no material finding; lowest dimension
   score 99).
2. **Move the tag through the native path.** The tag `v2.1.7` was published minutes earlier and
   no release page exists yet; `ethos land --retag` re-creates it at the corrected accepted head,
   then `ethos publish` updates the refs and `filmkit publish` reads the tagged changelog.

## Risks / Trade-offs

- [Moving a published tag rewrites a ref] → the tag is re-created by ETHOS's own compare-and-swap
  publish request, with a previewed plan digest; no release page has been published from the old
  tag.
