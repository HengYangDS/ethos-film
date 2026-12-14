Every command named here is light and runs at nice 15; each of ETHOS's documentation gates runs
alone. The lane's one closeout proof, which proves this Change with the edition under its host
ticket, is the lane's and no task here. No task changes a file under `picture/`, `content/`,
`assets/` or `tests/`, or the Change `ethos-film-december-edition`.

## 1. The root and its page

- [ ] 1.1 Add `docs/architecture/sources-and-engine.md` with ETHOS's front matter (role
      `explanation`, state `canonical`), holding the README's layout table and which tool reads
      each part. Done when its six rows equal the README's at `159b1b8` cell for cell, and each
      other claim stands in the design's table "The page's sources".
- [ ] 1.2 Cut the README's section "Layout" to its heading and one sentence that routes to the
      page. Done when the README holds no row of the table and its link to the page resolves.
- [ ] 1.3 Name `docs/**/*.md` in `package.json`'s scripts `format:markdown` and
      `format:markdown:check`. Done when `npm run format:markdown:check` passes with the page among
      the files it checks.

## 2. The requirement and the record

- [ ] 2.1 Record the root under `Added` in the Changelog's `Unreleased` section. Done when
      `npm run format:markdown:check` passes.
- [ ] 2.2 Validate the Change with `openspec validate give-the-film-a-documentation-root --strict`.
      Done when it passes.

## 3. Acceptance

- [ ] 3.1 Run ETHOS's four documentation gates, each alone, on the lane's head that holds tasks 1.1
      to 2.1: `ethos prove --execute --gate <id> --json` for `docs-registry`, `markdown-links`,
      `markdown-lint` and `prose`. Done when each passes and the docs registry reads one page and
      reports no gap.
- [ ] 3.2 Have the whole Change reviewed once by a reader that has not seen it, and answer each
      finding in the page or the design. Done when the design records the review's verdict.
