## ADDED Requirements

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
