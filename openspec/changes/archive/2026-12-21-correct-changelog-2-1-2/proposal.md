## Why

The `[2.1.2]` entry of `CHANGELOG.md` says "The 2.1.1 page keeps its record and its 1080p captioned films". The 2.1.1 page carries no films: the two 1080p captioned films stay on the 2.1.0 page, as the `[2.1.1]` entry, the README's "The films" and the `film-publication` requirement "A superseded page keeps its record" state. The 2.1.2 release page already states the correction, and tag `v2.1.2` is a signed release record that stays as cut; the sentence is corrected on `dev` and its mirror `main` so that the file names the page that holds the films.

## What Changes

- The second bullet of the `[2.1.2]` entry, under `### Changed`, ends "The 2.1.0 page keeps its record and its 1080p captioned films; the 2.1.2 page carries the release's record and the report of its clean-clone rebuild, `report.json`." The rest of the bullet and the entry stay as written.
- `## [Unreleased]` gains a `### Fixed` bullet recording the correction: the films stay on the 2.1.0 page, and tag `v2.1.2` keeps the entry as released.
- No other released entry, the preamble, the films, their sources or their build change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. Only the wording of the changelog entry changes, so `.openspec.yaml` sets `skip_specs: true`.

## Impact

`CHANGELOG.md` alone. No film source, build, test, gate or CI file changes. The Change lands on `dev`, and `main` follows as its mirror.

Out of scope: tag `v2.1.2` and its release page (immutable; the page already states the correction), archived Changes, and every release artifact.
