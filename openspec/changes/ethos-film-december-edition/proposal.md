## Why

The films of 2.0.1 explain ETHOS as its documents stood at `v0.2.0-beta.1` and are built on filmkit
0.22.3 (read on 29 November 2026). They have stayed as released since the owner froze the films on
17 November 2026: the words he has approved since, the voices he has chosen and the rules he has set
for every film enter this film in its December edition only. Each is cited below by its item in the
maintainer's record of the owner's words.

- **The source at ETHOS's latest tag.** A film's content follows its source repository's latest tag
  when the edition is made (D-33). At `v0.2.0-beta.12` no spoken or on-screen sentence of either
  edition is contradicted, and one quotation of the concept contract, `work-lane`, is gone from the
  glossary. The owner approved the scope sheet as put (D-88, confirmed by him on 29 November 2026).
  By it the quotation follows the source, none of the nine capabilities that ETHOS added after
  `v0.2.0-beta.1` is told, and the source manifest moves to `v0.2.0-beta.12`.
- **The approved texts.** The formal-register sheet (D-9: 41 Chinese and 16 English thoughts of 57
  each), the elegance sheet (D-17: 7 Chinese and 9 English rows, three changes inside approved words
  and two questions answered) and the sheet of texts outside the narration (D-11: 4 Chinese and 8
  English rows for this film), each in the bytes put to the owner.
- **One voice for each language.** Every film's Chinese narration speaks from `zh-direct-55849` and
  its English from the reference made of the released English voice's take 03.1 (C-7, D-21, D-24,
  D-30, D-31). The soundtrack and each segment keep a clarity floor of 18.0 dB in both languages,
  and a single thought is not judged against it (the owner's standard of 17 November 2026; D-79).
- **A runtime that follows the narration**, rounded up to a whole second (D-34, as the owner
  replaced it on 23 November 2026). The specification, the review declaration and the contributing
  guide still require exactly 900 seconds; first trial takes measured about 864 s in Chinese and
  883 s in English.
- **filmkit's latest release when the lane opens, 0.37.1 or later, then the releases that carry the
  commands the lane waits on (0.40.0, then the one planned as 0.41.0).** A film at 0.22.3 takes what
  each release since 0.23.0 asks: among it the native canvas, the verbs, the places each edition's
  files stand, the register check, the derived runtime, the still scan of each packaged film and the
  balance measured on content. The design lists every release with what it asks of this film.
- **The rules set for every film since 2.0.1:** the formal register (C-4) and the one definition of
  信、达、雅 (C-6) in the review declaration; the delivery folder outside iCloud; and release pages that
  carry the record and the current edition's two 1080p captioned films (the owner's rule of 16
  November 2026, which the README, the contributing guide and the publication requirement still
  state otherwise).

## What Changes

- The source manifest names the commit of ETHOS's latest tag, `v0.2.0-beta.12` unless a later tag
  stands when the lane opens, and the concept `work-lane` quotes the glossary's new definition; no
  viewer's word changes for it.
- The scripts and the declaration take the approved narration and the approved texts outside it
  through the engine's `filmkit edit`, and the English segment 03 its caption lines through the
  engine's command for them; the picture's cues and labels follow them in the film's code, and the
  Chinese font subsets, cut by the engine's command, gain the characters the new texts draw.
- **BREAKING:** each edition lasts as long as its narration, in whole seconds, no longer exactly 900
  seconds. The first sentence of the synopses and player summaries names no runtime, as the owner
  chose (D-89): 「这部影片介绍 ETHOS。」 and "This film introduces ETHOS."
- Both editions are narrated anew from the two shared voices, with no retake carried over, and the
  English floor rises from 17.0 to 18.0 dB for the soundtrack and each segment.
- **BREAKING:** the film adopts filmkit's latest release. Each edition's files move to the places
  the engine derives, the release record stays at `content/release.json`, the build tasks
  `film:*` give way to the verbs `filmkit check`, `narrate`, `build`, `verify`, `review`,
  `deliver` and `release`, and the gates `film-media` and `film-reproduction` call
  `filmkit verify`. Each step that no command carries at 0.37.0 waits on the filmkit release that
  carries it, eight in all. The release pages are ETHOS's (D-8); until ETHOS releases its page
  publishing (R-12), the maintainer's kit uploads the release's assets, the one exception to the
  rule that no kit script runs (design decision 3).
- Hosted CI runs a source-only `filmkit supply` before the proof, so the gate `film-sources` checks
  the pinned source there as it does locally.
- The review declaration and prompt ask the formal register and cite the one definition of 信、达、雅;
  the rejected pattern of a runtime that is not a multiple of five minutes goes.
- The picture is recomposed where the engine's picture gate refuses it, the Chinese still run of
  2.0.1 changes on a word, and round 21's notes are repaired.
- The requirements state the source at the latest tag, the derived runtime, the pace by the declared
  pause policy, the narrator's derivation record, the still scan of each packaged film, the delivery
  folder, what a release page carries, the whole set a rebuild is compared with, how it is compared
  under another FFmpeg and where the film-bound sources are named.
- The result is the next edition, cut, delivered and published after review.

Out of scope: the nine capabilities of the scope sheet's table two, which the approved sheet leaves
untold (D-88); any change to an approved word without the owner's word on the exact text; a search
for another voice (D-24); the engine's own changes, which filmkit's Changes own; Python 3.14, which
filmkit takes first in a Change of its own; filmkit's documentation form for a film; and the upload
of release files by ETHOS, which ETHOS's product owns.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `film-production`: the sources rest on ETHOS's latest tag; the runtime follows the narration; the
  pace is held to the declared pause policy; each cast records its derivation; the packaged films
  pass the still scan; the delivery goes to the delivery folder.
- `film-publication`: the release record names every film, and a release page carries the record and
  only the current edition's two 1080p captioned films.
- `film-reproduction`: as the pinned engine records a release and compares a rebuild, the
  comparison reads the release's whole set, the films no release page carries among them; the
  release record states each film's FFmpeg and each drawn UHD picture's drawn-frame digest, and a
  film rebuilt by another FFmpeg is compared before encoding, its audio through the soundtrack's
  recorded bytes and a drawn picture through its digest; the PSNR floor binds the pictures the
  comparison decodes; the declaration names the film-bound sources, and `filmkit verify --release`
  alone holds them to the record (design decision 17).

## Impact

- `content/`: the scripts, casts and pronunciations in each edition's folder, the declaration, the
  source manifest, the concept contract, the entry page and the review prompt.
- `assets/`: the identity and reference recordings and the covers at their derived places, the two
  new reference recordings, and the Chinese font subsets.
- `picture/`: the cues and labels the approved words move, the stages the picture gate refuses, the
  still run, and the template without the timeline library.
- `pyproject.toml`, `uv.lock`, `package.json`, `package-lock.json`, `.config/mise/`, `.config/ci/`,
  `.github/workflows/ci.yml`, `.gitlab-ci.yml`, `openspec/config.yaml`, `system/gates.toml`,
  `tests/`, `README.md`, `CONTRIBUTING.md`, `NOTICE`, `VERSION`, `CHANGELOG.md` and
  `content/release.json`.
- Both editions are narrated, assembled, rendered, reviewed, delivered and released again; release
  2.0.1 stays published, its page keeping its record.

## Faults of the source, for its owner

ETHOS's product owner holds the faults this film's readers found in ETHOS's documents, in the
maintainer's ledger of source faults. A fault is repaired at the source first, and the film follows
the repaired source (C-5). These stand in documents the manifest pins at `v0.2.0-beta.12`:

- **S14 and S22**, open with the owner for one decision with no date: the contract says that every
  block names "the one safe next action", and its specification exposes one only when the facts
  suffice. The film's 05.6 states the practice as design, as the contract does, so it holds at
  `v0.2.0-beta.12`. If the contract is weakened, 05.6 follows the source, and its new text goes to
  the owner as a sheet.
- **S21**: the terminal plan calls three powers "authorities", where the glossary's Authority means
  the inputs of product judgment. ETHOS's product owner judged the plan at fault and will reword it.
  The film does not quote the sentence.
- **S2**: the brand kit's list of the product's path was repaired; the contract's
  (`product-design-contract.md:18-22`) and the README's (`README.md:16-18`) still differ in their
  members, and that remainder was sent to ETHOS's product owner on 29 November 2026. The film names
  the path by the contract's first sentence (`:18-19`, in 03.2) and by neither list, so it waits on
  nothing.
- **S5**: one prohibition, of feedback, progress, learning and dependency ledgers and of a second
  roadmap, is restated across several documents; ETHOS's product owner judged it no fault. The film
  names a ledger once (02.6), among the usual answers it sets ETHOS against, and quotes none of the
  places.
- **S6**: its shared purpose line was repaired; the evaluative sentence it also named, which the
  reader judged sound, stands at `runner-and-mutation.md:240-241`. The film does not render it.
- **S10**: "users need no rival authority" (`product-design-contract.md:29`) waits on the owner for
  its meaning. The film does not render it.
- **S12**: the stacked subject "A proof-carrying repository change compiler and transaction
  protocol" (`product-design-contract.md:25`) waits on the owner, with two candidate wordings. The
  film's 03.3 names the kernel by what it does (`:26-27`), not by that phrase.
- **S13**: the rule on generated commit subjects interrupts the evidence planes
  (`product-design-contract.md:499-502`) and waits on the owner. The film's 05.3 states the planes
  and the claim rule without it.
