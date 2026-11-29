## ADDED Requirements

### Requirement: The runtime follows the narration

Each edition's runtime SHALL be its selected speech with its thought pauses, its designed gaps, its closing quiet and the declared credits, rounded up to the next whole second, and the fraction the rounding adds SHALL go to the gaps within their declared ranges and then to the credits. Speech SHALL NOT be time-stretched, and necessary punctuation SHALL NOT be removed nor text shortened to reach a runtime.

#### Scenario: The runtime is derived from the narration

- **WHEN** an edition's soundtrack is assembled
- **THEN** its timeline states a runtime of whole seconds, the least whole second at or above its speech, thought pauses, gaps, closing quiet and credits
- **AND** no thought pause or closing quiet is changed to reach it

#### Scenario: The rounding's fraction stays within the gaps' ranges

- **WHEN** the gaps cannot take the whole fraction within their declared ranges
- **THEN** the credits take the rest
- **AND** no gap lasts longer than the top of its declared range

## MODIFIED Requirements

### Requirement: The sources are pinned

The source manifest SHALL record the ETHOS repository, the one commit the scripts were checked against and the SHA-256 of each cited document at that commit. That commit SHALL be the one that ETHOS's latest release tag names when the edition's content is settled. Every part of each script SHALL name the document sections it states.

#### Scenario: A cited document that differs refuses

- **WHEN** the pinned sources are verified against the ETHOS repository that the supply fetched at the manifest's commit, on a hosted run, which supplies the source before its proof, as locally
- **THEN** each cited document at the pinned commit has the recorded SHA-256
- **AND** a document that differs, a part that names no cited section, or a named section whose heading does not stand in its document at that commit, refuses and is named
- **AND** a check that finds the fetched repository absent refuses

#### Scenario: The edition rests on the latest tag

- **WHEN** an edition's content is settled
- **THEN** the manifest's commit is the commit that ETHOS's latest release tag names at that time
- **AND** a tag published after it and before the narration is read for changes to the cited documents before the edition is narrated

### Requirement: Each edition meets the media contract

Each edition SHALL last as long as its narration, in whole seconds, at native progressive 60 fps, in five chapters, as a UHD master and a 1080p viewing film, each with captions and without them, with 48 kHz stereo narration only, no music and purposeful 2D motion. Each film SHALL carry the release metadata its script declares, small single-line captions where it is captioned, a designed cover with the author Yang HENG, a transcript, chapters and a player.

#### Scenario: A packaged edition reads back its contract

- **WHEN** an edition is packaged
- **THEN** whole-file decoding, the duration and frame count its timeline states, the chapters, the caption bounds and the release metadata read back as its script and timeline declare them
- **AND** the cover is 16:9 and names the title and Yang HENG

### Requirement: The narration keeps an unhurried pace

Each edition SHALL be spoken at the narrator's native articulation, keeping the natural pauses inside each take, with designed quiet between thoughts, longer between paragraphs and longer again between parts, each pause as its script's declared pause policy designs it, so that a first-time listener can follow. Each part SHALL take its natural length, and the pace SHALL come from the voice's native speech, never from time-stretching or from a pause chosen to reach a runtime.

#### Scenario: A qualified narration meets its pace

- **WHEN** an edition's soundtrack is assembled
- **THEN** each pause between thoughts is the declared question pause after a question and otherwise lies within the declared thought range, the statement pauses keeping the declared mean, either longer only where the declared boundary ratio or coda pause asks it
- **AND** each paragraph gap lies within the declared paragraph range and each opening or chapter gap is its declared pause, each lengthened only by the runtime's rounding and never past its declared range or limit
- **AND** each thought boundary outlasts the longest heard pause inside the thoughts beside it by the declared ratio
- **AND** every selected take is native model output without a tempo transform

### Requirement: Both editions speak with one narrator

Both editions SHALL speak from the Chinese and the English reference recordings that every film of the program shares, each derived from the film's one identity recording. Each cast SHALL record every step of its reference's derivation: the step's mode, text, seed and settings where its request is on record, and otherwise the SHA-256 of the recording it made and where that recording was approved.

#### Scenario: The narrator's identity is bound

- **WHEN** a cast is checked
- **THEN** its reference recording and the identity recording have their recorded SHA-256
- **AND** each step of its derivation states its mode, text, seed and settings, or the SHA-256 of the recording it made and the record of its approval

#### Scenario: Each edition speaks the shared voice

- **WHEN** an edition's narration is selected
- **THEN** every selected take records the shared reference recording of its language by its SHA-256

### Requirement: The picture follows the DDWG visual system

The composition SHALL keep every name with its mark, build and remove lists whole, use two text sizes, draw relations as orthogonal links with end dots, hold at most twelve names in a thought balanced on the picture, show each scene's subject from its first spoken words and change the picture on the words that name it. The staged film SHALL pass every audit of the engine's picture gate, and each packaged film SHALL pass the engine's still scan.

#### Scenario: The staged film passes the picture audits

- **WHEN** the staged film is audited
- **THEN** the real-browser geometry check finds no overlap, safe-area overflow or label collision
- **AND** the still, motion and sync audits report no empty picture under speech, ghost, residue, stall, or label that appears early or late against its words
- **AND** the balance and detail audits report no finding that the film does not declare with its reason

#### Scenario: A still picture under speech refuses

- **WHEN** an edition's packaged 1080p captioned film is scanned
- **THEN** a still run with 3.5 seconds of speech or more refuses the edition and is named by its time and its speech

### Requirement: The delivery reads back from the delivery folder

Both qualified editions SHALL be delivered as whole files to the film's delivery folder, `ethos-introduction-film` below the host's videos folder unless a destination is named, and read back. The delivery SHALL keep each file it replaces or removes there as a rollback copy until the user accepts the edition.

#### Scenario: A delivery reads back

- **WHEN** both editions are delivered
- **THEN** every delivered file's SHA-256 equals its packaged file's, and both players open in a real browser
- **AND** each replaced file of the previous film is kept as the rollback copy until the user's acceptance is recorded

## REMOVED Requirements

### Requirement: The runtime is fitted with designed pauses

**Reason**: Each edition's runtime follows its settled narration, rounded up to a whole second (D-34 as the owner replaced it on 23 November 2026, filmkit 0.29.0), so no edition is fitted to a fixed runtime and the one scenario, speech that cannot fill 900 seconds, has no case.

**Migration**: The added requirement "The runtime follows the narration" states the derived runtime and keeps the rule that speech is not stretched nor punctuation removed to reach it.

## RENAMED Requirements

- FROM: `### Requirement: The delivery reads back from Documents`
- TO: `### Requirement: The delivery reads back from the delivery folder`
