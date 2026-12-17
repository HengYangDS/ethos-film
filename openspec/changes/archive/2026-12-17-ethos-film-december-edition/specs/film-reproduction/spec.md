## ADDED Requirements

### Requirement: The comparison reads the release's whole set

The comparison SHALL read every asset the release manifest names, each edition's four films among them, from the folder `filmkit verify --release` names, or from `build/artifacts/release` where it names none, whether or not a release page carries the asset. These assets are the published release and the published films that this capability compares a rebuild with.

#### Scenario: Films that no page carries

- **WHEN** the current release's page carries only each edition's 1080p captioned film
- **THEN** the comparison reads each edition's four films from the folder it is given and holds each to the manifest's size and SHA-256 before it compares any layer

### Requirement: The release manifest states each film's encoder

The release manifest SHALL state the FFmpeg that encoded each film and the drawn-frame digest of each UHD picture the renderer drew, and the comparison SHALL name for each film it compares the FFmpeg the manifest states and the one that runs. A film for which the manifest states no FFmpeg is of an unknown encoder; rebuilt to other bytes than its published film's, it SHALL have its audio compared through the soundtrack's recorded bytes.

#### Scenario: Each film's encoders are named

- **WHEN** the comparison compares a rebuilt film
- **THEN** its report names the FFmpeg the release manifest states for the film and the FFmpeg that runs the comparison

#### Scenario: A manifest that states no encoder

- **WHEN** the release manifest states no FFmpeg for a rebuilt film that differs from its published film's bytes
- **THEN** its audio is compared through the soundtrack's recorded bytes and its picture by decoded frames against its floor
- **AND** the comparison reports its recorded encoder as unknown

### Requirement: A rebuild by another FFmpeg is compared before encoding

A film rebuilt by an FFmpeg other than the one the release manifest states for it, to other bytes than its published film's, SHALL have its audio compared through the soundtrack's recorded bytes and its picture through the drawn-frame digest of the UHD picture it carries or is encoded from, where the renderer drew that picture both for the release and for the rebuild.

#### Scenario: Byte-equal inputs pass under another FFmpeg

- **WHEN** a rebuilt film differs from its published film's bytes, and an FFmpeg other than the one the release manifest states for it rebuilt it from the soundtrack's recorded bytes and from a UHD picture that the renderer drew to the recorded drawn-frame digest
- **THEN** its audio is compared through the soundtrack's bytes and its picture through that digest, and neither layer fails
- **AND** its PSNR is not measured

#### Scenario: A picture drawn to another digest refuses

- **WHEN** a film rebuilt by an FFmpeg other than the one the release manifest states for it carries or is encoded from a UHD picture whose drawn-frame digest differs from the recorded one
- **THEN** the comparison fails and names the edition, the film and its picture

## MODIFIED Requirements

### Requirement: A rebuild meets the reproduction standard

A rebuild SHALL be compared layer by layer with the published release. Each edition's soundtrack before encoding and its two staged picture documents, with captions and without them, SHALL hold the bytes the release manifest records, its captions, transcript and cover SHALL be byte-identical to the published ones, and each of its four films SHALL have the published film's frame count, streams, durations, chapters and tags, and, rebuilt by the FFmpeg the manifest states for it, its decoded audio.

#### Scenario: A faithful rebuild passes

- **WHEN** the comparison runs on a rebuild and the published release
- **THEN** it reports every layer with its measured result and passes

#### Scenario: A changed layer refuses

- **WHEN** a soundtrack, staged document, caption, transcript or cover differs by one byte, or a film's frame count, streams, durations, chapters or tags differ, or, rebuilt by the FFmpeg the manifest states for it, its decoded audio differs
- **THEN** the comparison fails and names the edition, layer and asset
- **AND** the rebuild does not inherit the published films' review

### Requirement: Pictures stay within a calibrated floor

Every decoded frame's PSNR between a rebuilt film and its published film SHALL be measured for each rebuilt film that differs from its published film's bytes and whose picture is not compared through its drawn-frame digest, a derived picture's films among them. After the first comparison's lowest frames are inspected side by side, the release manifest SHALL record each film's floor at or below that comparison's minimum, and later rebuilds SHALL keep every decoded frame at or above it.

#### Scenario: The first comparison calibrates the floor

- **WHEN** the release manifest records no floor for a film whose picture the comparison decodes
- **THEN** the comparison reports the film's minimum and lowest frames and does not pass

#### Scenario: A frame below the floor refuses

- **WHEN** a decoded frame of a rebuilt film falls below its recorded floor
- **THEN** the comparison fails and names the film and the frame

#### Scenario: A derived picture's films under another FFmpeg

- **WHEN** an edition's uncaptioned picture is derived from its captioned one, and its films, each differing from its published film's bytes, are rebuilt by an FFmpeg other than the one the release manifest states for them
- **THEN** its uncaptioned films are compared by decoded frames against their floors, and its captioned films through the captioned picture's drawn-frame digest

### Requirement: Film-bound sources stay as published

The release manifest SHALL record the SHA-256 of each film-bound source, a tracked file whose exact bytes the build reads and that no formatter rewrites, as the declaration's `[release] sources` names them. The portable proof SHALL hold the format policy's film-bound sources to those the declaration names, and the comparison SHALL refuse before comparing any layer when one differs from the manifest.

#### Scenario: A changed film-bound source refuses

- **WHEN** a film-bound source differs by one byte from the release manifest
- **THEN** the comparison refuses before comparing any layer and names the source

#### Scenario: Every source kept from formatters is recorded

- **WHEN** the format policy keeps a tracked file from every formatter as a film-bound source
- **THEN** the declaration's `[release] sources` names it, and the portable proof fails where the policy and the declaration name different files
- **AND** the release manifest records that file's SHA-256
