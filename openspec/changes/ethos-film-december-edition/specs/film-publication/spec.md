## MODIFIED Requirements

### Requirement: A release carries the films with their checksums

A release SHALL record each edition's four films, at UHD and at 1080p, each with captions and without them, and its captions, transcript, cover and review record, each by name, size and SHA-256, with the digests of the soundtrack and of the two staged picture documents, with captions and without them, that each edition was made from.

#### Scenario: Published assets read back

- **WHEN** a release has been published on a forge
- **THEN** each downloaded asset's SHA-256 equals the recorded one

#### Scenario: The manifest names every film of an edition

- **WHEN** the release manifest is read
- **THEN** it lists for each edition a UHD film and a 1080p film with captions, a UHD film and a 1080p film without captions, and the digests of both staged picture documents

## ADDED Requirements

### Requirement: A release page carries the record and the current films

On GitHub and GitLab alike, every release page SHALL carry the release's record: its review records, captions, transcripts, covers and `SHA256SUMS`, and the report of each clean-clone rebuild of the release. The current edition's page SHALL also carry each edition's 1080p captioned film and no other film. A superseded page SHALL lose its films and keep its record, and only once a clean-clone rebuild of its release has met the reproduction standard.

#### Scenario: The current page carries the viewing films

- **WHEN** the current release's page is read on either forge
- **THEN** it lists the release's record and each edition's 1080p captioned film
- **AND** it lists no UHD film and no film without captions

#### Scenario: A superseded page keeps its record

- **WHEN** a later edition has been published
- **THEN** the earlier release's page on either forge lists its record and no film
- **AND** the page carries the report of a passing clean-clone rebuild of the earlier release
