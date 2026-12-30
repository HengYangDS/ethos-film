## Why

filmkit 0.59.0 (latest stable, released 30 December 2026) adds an optional `[sound.previous]`
sound gate that compares a retaken thought on the soundtrack with the previous edition's take,
`filmkit edit` reporting the picture words an edit leaves behind, and a research page naming the
sources of the engine's threshold lines; a film declaring none of them behaves as before. The
`supply-upgrade` Change moved the repository's pin to 0.59.0 (commit `5132106`), and the films
have not been rebuilt under it.

## What Changes

- Rebuild both editions under filmkit 0.59.0, run `filmkit check` and `filmkit build check`.
- Compare the rebuilt films with release 2.1.9: if they are equal, the pin stands alone; if a
  film differs, stop and report to the owner.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`CHANGELOG.md` under Unreleased; an edition only if the films differ from 2.1.9.
