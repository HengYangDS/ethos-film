## Context

See [proposal.md](proposal.md). Edition 2.1.7 was released with the spacing floors and link
endpoint fixes; its tag cannot be moved (`release_tag_immutable`), and the correction of the
changelog sentence landed on `dev` as commit 48f8408.

## Goals / Non-Goals

**Goals:** a release tag whose `CHANGELOG.md` and release page carry the recorded review of the
films it publishes.

**Non-Goals:** changing any script, narration, picture, caption, transcript or cover; moving or
retiring the `v2.1.7` tag.

## Decisions

1. **2.1.8 is a version re-stamp.** Only `VERSION`, the `CHANGELOG.md` entry and the
   version-stamped `entry`, `package-film` and `scan-film` records change; the films' picture and
   sound are 2.1.7's bytes.
2. **Review round 31 on the 2.1.8-stamped films.** The delivered package changed, so the review
   is redone on the 2.1.8 films with round 30's four English notes disposed as declared
   (unchanged text, narration and captions); the recorded round-31 result is written into the
   changelog before the cut.
3. **The release page intro states the recorded numbers** and points to the 2.1.7 tag as the
   first cut.

## Risks / Trade-offs

- [A new version adds a release for a record correction] → the owner chose the new edition on
  29 December 2026; the rebuild is limited to the three version-stamped nodes.
