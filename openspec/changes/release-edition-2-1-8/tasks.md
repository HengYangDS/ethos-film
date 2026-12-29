## 1. Cut

- [x] 1.1 Set `VERSION` to 2.1.8 and write the `CHANGELOG.md` `[Unreleased]` entry. Done when
      both are committed.
- [x] 1.2 Run `mise run check` and `openspec validate release-edition-2-1-8 --strict`. Done when
      both pass.

## 2. Edition

- [x] 2.1 Rebuild the version-stamped nodes (`entry`, `package-film:zh/en`, `scan-film:zh/en`)
      and run `verify --technical-only`. Done when every node is fresh and passed.
- [x] 2.2 Review round 31: `filmkit review prepare`, an independent review of both editions,
      `filmkit review record`. Done when the record is written.
- [x] 2.3 Write the recorded round-31 result into the `CHANGELOG.md` entry. Done when the entry
      states it.
- [x] 2.4 Cut 2.1.8: `filmkit deliver`, `filmkit release`, `filmkit verify --release`. Done when
      the release is staged and verified.
      (deliver ticket 51941; release 56650; verify --release 69870, 670 files hashed.)
