## Why

filmkit 0.57.0 (latest stable, released 29 December 2026) follows 0.56.0, which changes every
film's chapter card timing and chapter starts and makes `filmkit check` ask `chapter-pause`: a
designed chapter pause shorter than `chapter_hold + 1.35` s is a finding, a film declaring no
`chapter_hold` gets the 1.0 s default. This repository pins filmkit 0.55.1.

## What Changes

- Adopt filmkit 0.57.0 (`filmkit adopt v0.57.0`, `uv lock`), and settle the `chapter-pause`
  finding the 0.56.0 rule raises for the film.
- Rebuild both editions under 0.57.0 and compare them with release 2.1.8 under the reproduction
  standard.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None; the change's `.openspec.yaml` sets `skip_specs: true`.

## Impact

`pyproject.toml`, `NOTICE`, `uv.lock`; the film's chapter timing or its declaration; an edition
if the films differ from 2.1.8.
