## 1. Adoption

- [x] 1.1 Run `filmkit adopt v0.57.0` and `uv lock`. Done when `pyproject.toml`, `NOTICE` and
      `uv.lock` hold 0.57.0. (c66d7c4)
- [x] 1.2 Run `filmkit check` and settle its findings. Done when it passes. (c66d7c4: `chapter_hold = 0.8`)

## 2. Comparison

- [x] 2.1 Rebuild both editions and compare them with release 2.1.8. Done when the comparison is
      recorded and the next step (pin-only or new edition) is stated. (build/evidence/adopt-filmkit-0-57-0/comparison.md: chapter-card fade differs, 41 zh / 37 en frames below the 45 dB floor; next step is a new edition, awaiting the owner)

## 3. Edition 2.1.9

- [x] 3.1 Set `VERSION` 2.1.9 and the `CHANGELOG.md` entry, rebuild both editions and pass
      `verify --technical-only`. (3dcc8e7; `build/evidence/adopt-filmkit-0-57-0/edition-2.1.9`)
- [x] 3.2 Prepare and record review round 32 on the 2.1.9 films. Done when `review-zh.json` and
      `review-en.json` are recorded and `filmkit review record` passes. (zh 100.0 no finding; en 99.8 four notes, no material finding)
- [x] 3.3 Write the recorded round's scores into the CHANGELOG entry, run `mise run check` and
      commit. Done when the tree is clean and the check passes.
- [x] 3.4 Deliver, release and `verify --release` with its report. Done when `verify --release`
      passes (report `build/evidence/adopt-filmkit-0-57-0/verify-release-report.json`).
