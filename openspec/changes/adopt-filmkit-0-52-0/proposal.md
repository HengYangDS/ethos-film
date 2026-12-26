## Why

filmkit 0.52.0 judged pictures by the digests of their drawn frames, without decoding them: each
draw states the digests of the rows inside and outside the caption band, the encoders state every
frame's luma PSNR held to 45 dB, and the decoded comparison, the one-frame fault scan, the edge
sliver measure and `repair-pictures` leave. Render receipts state `digests_sha256`, `band_rows` and
the lowest PSNR in place of `drawn_sha256`, so pictures rendered by an earlier engine are rendered
again; the release says no output byte of a delivered film changes. The rebuild under 0.52.0 stopped
at `qualify-renderer:zh`, whose no-encoder draw was ended by SIGKILL (the renderer copied the whole
picture every frame without yielding); filmkit 0.52.1 repairs that draw and says digests and pictures
are unchanged. Under 0.52.1 the rebuild passed `qualify-renderer:zh` and `compare-pictures:en`, and
`compare-pictures:zh` refused: the caption band the headless proof stated (1,080 rows 956–984) was
narrower than the ink the Chinese captions draw below the middle baseline (measured to row 987).
filmkit 0.53.0 carries the fix: the headless audits read each declared face's vertical metrics from
its font, so the Chinese band becomes 956–987 and the English band stays 956–984. The same release
adds the declared scene form and places it with the constraint solver `@lume/kiwi`. The repository
takes each engine release so that its checks run on the current one. filmkit asks a film to rebuild
and compare under its own reproduction standard before it adopts a release; it asks for no new
edition where the films come out equal. On 24 December 2026, as for 0.51.0, the rebuild and
comparison come first, and the pin alone is published if the films are equal.

## What Changes

- Move the `filmkit` pin from v0.51.0 to v0.53.0 in `pyproject.toml`, lock it, add `@lume/kiwi` to
  `package.json` and its lock, and let `filmkit adopt` write the version that `NOTICE` names.
- Render both editions again under 0.53.0 and compare them with release 2.1.3.
- Record the move under `Changed` in the Changelog's `Unreleased` section.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `film-reproduction` already states that the engine is one pinned release, so `.openspec.yaml`
sets `skip_specs: true`.

## Impact

`pyproject.toml`, `uv.lock`, `package.json`, `package-lock.json`, `NOTICE` and `CHANGELOG.md`. Out of
scope: a new edition, review round, delivery or release of the films, which stay edition 2.1.3;
`VERSION`, `content/release.json` and the release pages; and the records that earlier engines wrote,
which stay as they were written.
