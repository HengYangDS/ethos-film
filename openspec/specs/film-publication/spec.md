# film-publication Specification

## Purpose

Publish the ETHOS films and their sources under clear licenses, only after the user confirms, with release assets whose identities the repository records.

## Requirements

### Requirement: Licenses are declared for every tracked file

Code SHALL be licensed MIT, the films' text, audio and images CC BY 4.0, and bundled fonts under their own licenses. The root LICENSE SHALL carry the MIT grant that the package manifests declare, NOTICE SHALL name the tracked paths under CC BY 4.0 and the narrator's provenance, every other tracked file being code, each license text SHALL be present, and third-party material SHALL keep its original notice.

#### Scenario: The license declarations cover the tree

- **WHEN** ETHOS checks the repository paradigm
- **THEN** the MIT grant in LICENSE is recognized, linked from the README and declared by the package manifests
- **AND** NOTICE names the license of every tracked path that is not code, and each license text it names is present

### Requirement: Publication waits for the user

No forge remote, push, tag publication or release upload SHALL happen before the user confirms the forge owner, namespace and visibility for it.

#### Scenario: A prepared release stays local

- **WHEN** the release is prepared and its tag is created
- **THEN** the repository has no forge remote and nothing has been pushed until the user's confirmation is recorded

### Requirement: A release carries the films with their checksums

A release SHALL record each edition's four films, at UHD and at 1080p, each with captions and without them, and its captions, transcript, cover and review record, each by name, size and SHA-256, with the digests of the soundtrack and of the two staged picture documents, with captions and without them, that each edition was made from.

#### Scenario: Published assets read back

- **WHEN** a release has been published on a forge
- **THEN** each downloaded asset's SHA-256 equals the recorded one

#### Scenario: The manifest names every film of an edition

- **WHEN** the release manifest is read
- **THEN** it lists for each edition a UHD film and a 1080p film with captions, a UHD film and a 1080p film without captions, and the digests of both staged picture documents

### Requirement: The repository tracks no generated media or evidence

The tracked tree SHALL NOT contain films, narration takes, renders, review outputs or build receipts. They SHALL be produced under `build/` or published as release assets. The narrator's reference recordings are sources and stay tracked.

#### Scenario: The tracked tree holds sources only

- **WHEN** the tracked files are listed
- **THEN** none is a generated film, narration take, render, review output or build receipt

### Requirement: The documentation has one root

The repository's documentation root SHALL be `docs/`, the root ETHOS reads where the profile
declares none. The root SHALL hold at least one page, each page SHALL stand in one of the role
homes that ETHOS's repository paradigm declares in `[documents] role_homes`, an index directly in
the root aside, and the README SHALL route to the documentation.

#### Scenario: The root holds its pages in role homes

- **WHEN** the tracked files under `docs/` are listed
- **THEN** at least one of them is a Markdown page
- **AND** each of them, a `README.md` directly in `docs/` aside, lies below one of the
  directories directly in `docs/` that the paradigm's `[documents] role_homes` names

#### Scenario: The README routes to the documentation

- **WHEN** the README's local links are followed
- **THEN** at least one of them reaches a page under `docs/`

### Requirement: A release page carries the record and the current films

On GitHub, every release page SHALL carry the release's record: its review records, captions, transcripts, covers and `SHA256SUMS`, and the report of each clean-clone rebuild of the release. The current edition's page SHALL also carry each edition's 1080p captioned film and no other film. A superseded page SHALL lose its films and keep its record, and only once a clean-clone rebuild of its release has met the reproduction standard.

#### Scenario: The current page carries the viewing films

- **WHEN** the current release's page is read on GitHub
- **THEN** it lists the release's record and each edition's 1080p captioned film
- **AND** it lists no UHD film and no film without captions

#### Scenario: A superseded page keeps its record

- **WHEN** a later edition has been published
- **THEN** the earlier release's page on GitHub lists its record and no film
- **AND** the page carries the report of a passing clean-clone rebuild of the earlier release
