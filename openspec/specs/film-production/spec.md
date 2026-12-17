# film-production Specification

## Purpose

Explain ETHOS, as its documents state it at one pinned release, through two independently understandable films in Chinese and English, built on `filmkit` with verified media, explicit review limits and governed delivery.

## Requirements

### Requirement: The films explain ETHOS as its pinned documents state it

The production SHALL explain ETHOS as its cited sections state it at the pinned commit, in the order a first-time viewer needs: what a claim of completion establishes, why relying on a change made by interchangeable Agents is hard, what ETHOS is, why it rests on the four rules of the Root Constraint, and how one requirement lives through it. What ETHOS is and why SHALL take most of each edition, and a mechanism SHALL be named only where a rule needs a concrete case.

#### Scenario: A viewer follows the whole argument

- **WHEN** a viewer watches either edition once
- **THEN** the problem is stated before the answers ETHOS gives, what ETHOS is before why it is built that way, and why before how
- **AND** each of the four rules is shown in a scene of the running story by the time it is named
- **AND** each term is explained before it is relied on, and the ending returns to the opening's claim of completion

#### Scenario: What and why outweigh how

- **WHEN** the parts of either edition are classified by what they explain
- **THEN** the parts that state what ETHOS is and why it is built as it is fill at least two thirds of the runtime before the credits

#### Scenario: Each sentence is faithful, clear on first hearing and idiomatic

- **WHEN** an independent language review reads every thought and label of both editions against its cited sections and the concept contract
- **THEN** fidelity, concept fidelity, first-hearing clarity and idiom each score at least 95, with no material finding
- **AND** each concept keeps one term across an edition and is explained the first time it is heard
- **AND** the Chinese reads as spoken Chinese, not as a translation of the English

### Requirement: Claims keep the scope of their sources

Every claim SHALL keep the conditions, modality and scope of its cited sections. Capabilities the documents describe as planned SHALL be stated as aims or design, and illustrative examples SHALL be stated as hypothetical.

#### Scenario: Each part follows its cited sections

- **WHEN** a reviewer reads each part of either edition against the sections its script cites at the pinned commit
- **THEN** every claim is found there with its conditions, modality and scope
- **AND** a planned capability is heard as an aim or as design, never as delivered
- **AND** the market-data pipeline and its events are heard as illustrations, not as measured results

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

### Requirement: Both editions speak with one narrator

Both editions SHALL speak from the Chinese and the English reference recordings that every film of the program shares, each derived from the film's one identity recording. Each cast SHALL record every step of its reference's derivation: the step's mode, text, seed and settings where its request is on record, and otherwise the SHA-256 of the recording it made and where that recording was approved.

#### Scenario: The narrator's identity is bound

- **WHEN** a cast is checked
- **THEN** its reference recording and the identity recording have their recorded SHA-256
- **AND** each step of its derivation states its mode, text, seed and settings, or the SHA-256 of the recording it made and the record of its approval

#### Scenario: Each edition speaks the shared voice

- **WHEN** an edition's narration is selected
- **THEN** every selected take records the shared reference recording of its language by its SHA-256

### Requirement: Each take is complete and read in context

Each selected take SHALL end on its own and read each word as its context requires. Each name in the pronunciation contract SHALL be heard in its declared form, ETHOS as /ˈiːθɒs/, and each Chinese character with an ambiguous dictionary reading SHALL have its reading in context declared. Every occurrence of a declared name or reading SHALL match its approved reference. The assembled soundtrack SHALL bring every thought to quiet before the silence after it, never fading a voice still heard.

#### Scenario: Named terms are heard as declared

- **WHEN** an edition's narration is qualified
- **THEN** each term in the pronunciation contract was auditioned before full narration and is heard in its declared spoken form in every selected take that speaks it
- **AND** every selected take's last syllable is complete and dies away inside the take

#### Scenario: An undeclared ambiguous reading refuses

- **WHEN** the Chinese script is checked before narration
- **THEN** every character with more than one dictionary reading has a declared reading for its context
- **AND** an occurrence without one refuses and is named with its segment and position

#### Scenario: Every occurrence matches its reference

- **WHEN** an edition's narration is qualified
- **THEN** each occurrence of a declared name or polyphone matches its approved reference occurrence within the threshold its check was calibrated to
- **AND** a mismatch is retaken before the user listens to the narration

#### Scenario: The assembled soundtrack releases no thought

- **WHEN** an edition's soundtrack is assembled
- **THEN** the last 10 ms of each thought before the silence that follows it lie at or below -55 dBFS before the program gain
- **AND** the assembly record shows no released tail for any thought

### Requirement: The user's listening precedes the picture

The user SHALL listen to both qualified narrations before the picture is planned, and the picture SHALL follow only narration the user accepted. A text or narration change after that acceptance SHALL reopen the narration and every later acceptance.

#### Scenario: The picture follows accepted narration

- **WHEN** picture planning starts
- **THEN** a recorded decision of the user accepts each edition's current narration
- **AND** a later text or narration change invalidates that decision and every acceptance after it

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

### Requirement: Text is drawn in fonts that cover it

Text with a Chinese character SHALL be drawn in Noto Sans CJK SC subset to the characters the film draws, and Latin-only text in unmodified IBM Plex Sans. Each font SHALL map every character drawn with it.

#### Scenario: A drawn character missing from its font refuses

- **WHEN** a script or the composition draws a character that its font does not map
- **THEN** the font test fails and names the character and the font

### Requirement: The final films earn an evidence-bound review

The final films SHALL meet the review contract the declaration states: every declared dimension, each stating what an excellent film shows, at least 95, and the overall score, their mean, at least 95, scored against the exact final files. The reviewer SHALL check every pattern the owner has rejected in an earlier edition. The review SHALL keep observed modalities apart from unassessed ones, and human listening SHALL be reported as recorded, never inferred from model review or measurements.

#### Scenario: A review that binds the final films qualifies

- **WHEN** the production review of both editions is verified
- **THEN** it names both editions' movie hashes, the current scripts and the composition
- **AND** a missing dimension, a mismatched mean, a score below its floor or a material finding refuses

#### Scenario: Each quality is scored on its own

- **WHEN** the review contract is read
- **THEN** it scores faithfulness, concept fidelity, narrative clarity, language quality, voice quality, narration performance, pronunciation, visual explanation, typography, visual aesthetics and colour, sound-picture continuity, and credits and delivery craft as separate dimensions
- **AND** voice quality states the measured clarity a narration must reach

#### Scenario: A rejected pattern cannot pass

- **WHEN** a reviewer finds in either edition a pattern the owner has rejected, such as a hoarse voice, a swallowed phrase tail, a ground with a colour cast or an opening without its title card
- **THEN** the finding is material and the review refuses

### Requirement: The delivery reads back from the delivery folder

Both qualified editions SHALL be delivered as whole files to the film's delivery folder, `ethos-introduction-film` below the host's videos folder unless a destination is named, and read back. The delivery SHALL keep each file it replaces or removes there as a rollback copy until the user accepts the edition.

#### Scenario: A delivery reads back

- **WHEN** both editions are delivered
- **THEN** every delivered file's SHA-256 equals its packaged file's, and both players open in a real browser
- **AND** each replaced file of the previous film is kept as the rollback copy until the user's acceptance is recorded

### Requirement: Concepts keep their source definitions

The film SHALL keep a concept contract that binds each ETHOS concept the narration, captions or picture name to its passage at the pinned commit, its essence and one approved rendering in each edition, and both editions SHALL be composed from that contract rather than translated from each other. Each segment SHALL declare the concepts it states, both editions of a segment SHALL declare the same concepts, and an edition SHALL name a concept only by its approved rendering.

#### Scenario: A rendering that departs from the contract refuses

- **WHEN** the scripts and the picture are checked before narration
- **THEN** each concept a segment declares appears in that segment by its approved rendering
- **AND** a counterexample the contract records for a concept, or a concept declared in one edition of a segment only, refuses and is named

#### Scenario: A quotation that no longer matches its source refuses

- **WHEN** the contract is verified against a clone of the ETHOS repository
- **THEN** each quoted passage is found verbatim in its document at the pinned commit
- **AND** a passage that is not found refuses and is named

### Requirement: The narration keeps an unhurried pace

Each edition SHALL be spoken at the narrator's native articulation, keeping the natural pauses inside each take, with designed quiet between thoughts, longer between paragraphs and longer again between parts, each pause as its script's declared pause policy designs it, so that a first-time listener can follow. Each part SHALL take its natural length, and the pace SHALL come from the voice's native speech, never from time-stretching or from a pause chosen to reach a runtime.

#### Scenario: A qualified narration meets its pace

- **WHEN** an edition's soundtrack is assembled
- **THEN** each pause between thoughts is the declared question pause after a question and otherwise lies within the declared thought range, the statement pauses keeping the declared mean, either longer only where the declared boundary ratio or coda pause asks it
- **AND** each paragraph gap lies within the declared paragraph range and each opening or chapter gap is its declared pause, each lengthened only by the runtime's rounding and never past its declared range or limit
- **AND** each thought boundary outlasts the longest heard pause inside the thoughts beside it by the declared ratio
- **AND** every selected take is native model output without a tempo transform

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
