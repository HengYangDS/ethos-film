## Context

See [proposal.md](proposal.md). The tag `v2.1.3` pins filmkit 0.50.0 and rebuilds the published
films; `dev` moves from 0.51.0 to 0.53.0 without a release. 0.52.0 changes how pictures are judged
and the fields of render receipts: a picture rendered by an earlier engine is rendered again. The
lane first took 0.52.0; its rebuild stopped at `qualify-renderer:zh`, where the no-encoder draw was
ended by SIGKILL at about 170 s twice (0.51.0 finished the same draw in 1489 s). 0.52.1 repairs that
draw and says digests and pictures are unchanged. Under 0.52.1 the rebuild passed through
`compare-pictures:en` and `compare-pictures:zh` refused: the proof's caption band (956–984) was
narrower than the ink the Chinese captions draw (to row 987). 0.53.0 reads the declared faces'
vertical metrics and widens the band to 956–987; it also adds the declared scene form placed by
`@lume/kiwi`.

## Goals / Non-Goals

**Goals:**

- Every check and proof of this repository runs on filmkit 0.53.0.
- A rebuild under 0.53.0, in which every picture is rendered again, meets the reproduction standard
  against release 2.1.3.
- The published edition and its record stay as they are.

**Non-Goals:**

- A new edition of films that did not change.

## Decisions

1. **Rebuild and compare, then publish the pin alone.** One alternative was the pin with no rebuild,
   which filmkit's `CONTRIBUTING.md` does not allow; the other was edition 2.1.4 with its own review
   round, delivery and release, for films equal to the edition before. The `film-reproduction`
   specification lets a rebuild that meets its standard inherit the published review, so no review
   round is due. This is the course the owner chose for 0.51.0 on 24 December 2026, taken again for
   this release.
2. **The lane renders again and rebuilds; no clean clone is made.** 0.52.0 renders pictures by a
   different standard, so the rebuild renders every picture again rather than reusing the ones from
   0.51.0. Records written under 0.52.0 or 0.52.1 are stale under 0.53.0 too, so the rebuild runs
   from narration again. The comparison needs the engine and the release's 21 assets, staged in the
   lane and equal to `content/release.json`. A clean clone proves a tag, and this Change cuts none.
3. **A difference stops the Change.** If a check under 0.53.0 refuses these sources, or a film
   differs, the pin stays at 0.51.0 and the owner decides again. Under 0.52.1 this decision held
   the Change at `compare-pictures:zh`; the refusal was the engine's band estimate, which 0.53.0
   repairs.

## Risks / Trade-offs

- [`dev` names a newer engine than the one that built 2.1.3] → the Changelog says so, and the tag
  `v2.1.3` stays the way to reproduce the release as it was cut.
- [The render receipts of 2.1.3 were written by 0.50.0 and are fresh only under that engine] → the
  rebuild under 0.53.0 writes its own receipts for the comparison; the published record is not
  rewritten.
- [The Chinese caption band now ends at row 987, one row past the measured ink] → the comparison
  under 0.53.0 tests whether that holds on the whole film; a refusal stops the Change.
