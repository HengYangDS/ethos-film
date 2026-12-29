## 1. Correction

- [x] 1.1 Correct the `[2.1.7]` review sentence in `CHANGELOG.md` to the recorded round-30
      result. Done when the sentence states 99.8 with four notes.
- [x] 1.2 Run `mise run check` and `openspec validate correct-2-1-7-changelog --strict`. Done
      when both pass.

## 2. Release

- [ ] 2.1 Prove the head, archive the Change, land and close out. Done when dev holds the
      corrected commit.
- [ ] 2.2 Re-create tag `v2.1.7` at the corrected head (`ethos land --retag`), publish dev,
      main and the tag, and publish the release page. Done when the page carries the recorded
      numbers.
