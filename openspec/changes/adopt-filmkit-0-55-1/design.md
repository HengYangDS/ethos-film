## Context

See [proposal.md](proposal.md). `dev` pins filmkit 0.53.1; its picture modules import `L(zh, en)`
and `en` from `filmkit/timeline.js` (478 `L` calls and 42 uses of `en` across 37 modules).
filmkit 0.55.1 removes both from the library and hands each edition its own picture words from
`content/<code>/picture.json` through `film.picture`; the library's `word(id)` returns the
edition's text for an id and refuses an id the edition omits.

## Goals / Non-Goals

**Goals:**

- Every drawn text of the picture is a word of each edition's `content/<code>/picture.json`, and
  the picture modules read it by id.
- The film's picture code keeps the picture it drew under 0.53.1: the rebuild under 0.55.1 draws
  the same frames and records the same soundtrack and scripts as release 2.1.5.
- Every check and proof of this repository runs on filmkit 0.55.1.

**Non-Goals:**

- Changing any drawn text, layout, timing or cue of the films.

## Decisions

1. **Every drawn text is a picture word, by id.** The inline pairs `L("…", "…")` of the scene,
   framing and timing modules move into `content/zh/picture.json` and `content/en/picture.json`
   under one id each; a phrase drawn in several lines holds one word per line. An id is the
   English text's slug (lowercase letters and digits joined by hyphens); a text of several lines
   takes the first line's slug with the line's ordinal, and two different texts of one slug take a
   numbered suffix. A call whose two editions draw different line shapes (one line against two,
   a line present in one edition only) picks its word ids by the edition in its own module, as it
   picked its array before.
2. **What is not drawn stays the film's own.** The cue phrases `cue(s, zh, english)` matches
   against the aligned words of the narration, the per-edition sizes, times, offsets and offsets
   of layout, and the edition flag are not picture words. They stand in one film module,
   `picture/film/edition.js`, which exports `en` (`film.edition === "en"`) and `L(zh, english)`;
   the scene, framing and timing modules import them from there. This mirrors the library's old
   exports for the film's own values only; the engine's library keeps no branch.
3. **The caption size comes from the edition.** `framing/captions.js` reads
   `film.picture.caption_size` instead of the literal 26; both editions declare 26.
4. **The release's sources name the new files.** `content/<code>/picture.json` is read by the
   build of the films, so `[release] sources` in `content/film.toml` lists both, as it lists each
   picture module, and `filmkit release` records their digests when a release is cut. The
   published `content/release.json` of 2.1.5 is not rewritten.
5. **Rebuild and compare, then cut edition 2.1.6.** The lane rendered again and rebuilt under
   0.55.1. The rebuild's scripts, soundtrack bytes, drawn-frame digests, captions, transcript and
   cover equal 2.1.5's, but the breaking change rewrote the picture modules, which are
   film-bound sources: `filmkit verify --release` against 2.1.5 refused under `film-reproduction`
   "Film-bound sources stay as published", and the rewritten composition no longer matches 2.1.5's
   review, which "Only the reviewed published films carry acceptance" binds to the current
   composition. The route those two requirements leave is a new edition, as the 0.50.0 adoption
   cut 2.1.3: `VERSION` 2.1.6, the rebuild at that version, review round 29, `filmkit deliver`,
   `filmkit release` recording the new sources and assets, and `filmkit verify --release` passing.

## Risks / Trade-offs

- [An id scheme chosen by a codemod can be opaque] → ids are the English text's slug, so the text
  is read from the id; `word(id)` refuses an id the edition omits, so a missing word stops the
  picture rather than drawing nothing.
- [The shape-differing phrases pick ids by edition in code] → those sites are 27, each reads the
  same as before with `word(id)` in place of the literal, and the rebuild's comparison proves the
  picture unchanged.
- [A cue or layout value accidentally moved into `words`] → `words` holds no cue phrase or number;
  `cues.js` and the layout keep `L` from the film module.
