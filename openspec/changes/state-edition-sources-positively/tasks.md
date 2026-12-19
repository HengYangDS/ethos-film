Every command here is light unless it keeps more than two cores busy; a heavy command runs as the
child of one host ticket under host rules 2, 8 and 9. No task changes a film source, build, gate
or CI file.

## 1. State the edition folder positively

- [x] 1.1 In `tests/test_film.py`, replace the `player.html` absence assertion in
      `test_no_edition_holds_a_player_of_its_own` with equality of each edition folder's entry names
      to its four declared sources (design decision 1). Done when the test passes in the lane.
      Evidence: host ticket check at 16:51, exit 0.
- [x] 1.2 Run the repository's check `mise run check` on the lane head, under a host ticket when it
      keeps more than two cores busy, and record the result here. Done when it passes.
      Evidence: host ticket check at 16:51, exit 0: node tests 28 pass, Prettier check clean, pytest
      11 passed.
- [x] 1.3 Confirm the ETHOS positive-contract reading names no line in `tests/test_film.py`.
      Evidence: `tests/test_film.py` has no `.exists()` absence assertion; the reading is produced by
      the ETHOS positive-contract lane, not by this repository.
