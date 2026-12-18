## Context

See [proposal.md](proposal.md). The release chain of the film runs filmkit's verbs: `filmkit release`
writes `content/release.json` and stages the assets, the tag is cut from the accepted head and
published on GitHub, and the page is published by filmkit's maintainer until ETHOS publishes release
pages itself. The tag `v2.1.0` pins filmkit v0.47.1; its clean-clone rebuild was refused by the
engine's clean-clone check before the records were read, and the fixed engines v0.47.2 and 0.48.0
refuse its records as recorded by another engine. `build/evidence/reproduction/v2.1.0-clean-clone/`
holds that record.

Two facts shape this change. A release's version is written into every delivered film: the
`Information` tag states `版本号 <VERSION>` in Chinese and `Version <VERSION>` in English, and the
production review record binds each delivered film by its SHA-256. A new `VERSION` therefore changes
the films' bytes and needs a new review round. And a release that changes only how the films are
built publishes no film of its own; its page carries the record, and its notes name the release
whose films it rebuilds.

## Goals / Non-Goals

**Goals:**

- Both editions are rebuilt under filmkit v0.47.2; every node's record names v0.47.2.
- The release 2.1.1 is delivered, reviewed by a new independent round, recorded and tagged.
- `filmkit verify --release <assets> --clean-clone --report <file>` passes on a clean clone of tag
  `v2.1.1`, and `report.json` stands on the release's GitHub page beside its record.
- The `v2.1.0` page is left as it is: its record and its films.

**Non-Goals:**

- Changing any film source, script, cast, pronunciation, manifest, cover, composition, page, test or
  gate; any specification.
- Any supply other than the filmkit pin.
- Changing the narration or the picture's words; publishing any film on the 2.1.1 page.
- Uploading anything to the `v2.1.0` page.

## Decisions

1. **The engine is filmkit v0.47.2, not v0.48.0.** v0.47.2 is the 0.47 line with the clean-clone
   fix alone, and its release note states that it changes no delivered byte, so the rebuild stays
   within 2.1.0's sources; v0.48.0 carries the chapter and segment declaration change, which would
   move the film's sources, beyond this release.
2. **Each script's `release.date` stays 2026-12-15.** filmkit writes it into every delivered film as
   its creation date; moving it would change bytes across the films though the edition speaks no
   new word. The 2.1.1 films keep 2.1.0's creation date.
3. **A new independent review round covers the rebuilt films.** The production review binds each
   delivered film by its SHA-256, which the `Information` tag's version changes; round 24 is
   prepared over the 2.1.1 build with round 23's findings disposed, reviewed by an independent
   reviewer per edition on Opus, and recorded. Before the round, the rebuilt films' streams and
   metadata are compared with 2.1.0's staged release films, to prove the version tag is the only
   difference.
4. **The 2.1.1 page carries the record and `report.json` and no film.** The README's "The films" and
   the contributing guide's Release rule apply: a release that changes only how the films are built
   publishes no film and names the release whose films it rebuilds, `v2.1.0`. `v2.1.0` remains the
   latest release that publishes films, since a clean-clone rebuild of it has not met the
   reproduction standard; its page is not touched. The page is created with `gh release` from the
   record's thirteen text assets staged in `build/artifacts/release/` and the notes the engine's
   publish verb composes (the intro, the tagged Changelog's section and a link to it), and
   `report.json` is uploaded once the clean-clone rebuild passes. The kit's `ghrelease.sh` knows
   only the viewing and all sets and is not changed.
5. **The clean-clone rebuild follows the engine's rebuild guide.** A shallow clone of tag `v2.1.1`
   is bootstrapped, the tool cache copied from the lane checkout whose supply passed, then
   `filmkit supply`, `filmkit check`, `filmkit narrate --edition all` under its own ticket, the
   precheck, `filmkit plan all`, the light build outside any ticket, `filmkit build all` under a
   ticket, and `filmkit verify --release <assets> --clean-clone --report <file>` under one more
   ticket; the report and the logs are kept under
   `build/evidence/reproduction/v2.1.1-clean-clone/`.

## Risks / Trade-offs

- [The rebuilt films differ from 2.1.0's in more than the version tag] → the streams and metadata of
  both builds are compared before the review round; a difference in delivered bytes stops the
  release and goes to the owner.
- [The clean-clone rebuild is refused by the checkout or the records] → the refusal line names its
  cause; a defect of the engine goes back to filmkit's own Change, and the page carries no report
  that did not pass.
- [The new review round finds a note] → it is repaired at its owner and the round repeated, as
  round 22's finding was; a build that fails a floor is not released.

## Migration Plan

Pin the engine and cut the version and Changelog entry; supply and check; narrate and build under
host tickets; verify technically; prepare and record round 24; deliver; record the release and commit
it; prove, land, tag `v2.1.1`, publish `dev`, `main` and the tag, publish the page with the record,
rebuild the tag from a clean clone and upload `report.json`. To roll back before the tag, the lane is
abandoned and 2.1.0 stays the current release.
