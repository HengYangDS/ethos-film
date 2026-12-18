## Why

The tag `v2.1.0` pins filmkit v0.47.1, whose clean-clone check refused 26 files its own rebuild
placed below `build/`. A clean-clone rebuild of the release therefore cannot produce the passing
report that its release page carries. filmkit v0.47.2, published on 17 December 2026, carries the
fix on the 0.47 line and changes no delivered byte. On 18 December 2026 the owner chose a new
edition that pins this engine, rebuilds the films under it, releases, and carries the clean-clone
report of its tag on its page (his word "2" at 01:25, D-236, the second of the three options put to
him).

## What Changes

- Pin filmkit v0.47.2 in `pyproject.toml` and `uv.lock` in place of v0.47.1.
- Set `VERSION` to 2.1.1 and cut the release's section in the Changelog; the section names `v2.1.0`
  as the release whose films this release rebuilds.
- Rebuild both editions under the pinned engine, hold a new independent review round over the
  rebuilt films, deliver them and record the release with `filmkit release`.
- Cut the signed tag `v2.1.1` and publish its GitHub release page with the release's record and no
  film; rebuild the tag from a clean clone with
  `filmkit verify --release <assets> --clean-clone --report <file>` and add the report,
  `report.json`, to the page beside the record.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. The release changes only how the films are built: no film source, script, cast, pronunciation,
manifest, cover, picture, test or gate changes, and no specification changes, so `.openspec.yaml`
sets `skip_specs: true`.

## Impact

Tracked: `pyproject.toml`, `uv.lock`, `VERSION`, `CHANGELOG.md` and `content/release.json`. Below
`build/` only: the run records, review round 24, the staged release assets and the clean-clone
rebuild's evidence. The words, the narration, the captions and the picture stay 2.1.0's; the engine
changes no delivered byte, and the films take the version 2.1.1 in their `Information` tag. Out of
scope: the `v2.1.0` page, which keeps its record and its films and gains no report; filmkit itself;
and any other supply.
