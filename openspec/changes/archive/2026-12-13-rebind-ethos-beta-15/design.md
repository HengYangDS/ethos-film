## Context

See [proposal.md](proposal.md). The rebind follows ETHOS's successor-first adopter cutover: bind the
release in the lane, prove, publish for review, land, and publish the accepted head. The runtime
selection lives in the Git common directory, so binding in the lane moves the whole repository
family at once, and the predecessor stays as the rollback until the landing is accepted.

Of the release's three breaking changes, none meets a tag argument in this repository's tracked
tree, no tool reads `sources[].sections`, and no gate reads the dropped docs-health fields. What
only this repository's own reading can show is what the paradigm reports on its files and whether
its pipelines drift from the common model. The December lane stays open at its own head while this
Change binds, and refreshes onto the landed head afterwards.

## Goals / Non-Goals

**Goals:**

- Run every gate and lifecycle command of the films, locally and in the hosted jobs, on
  0.2.0-beta.15.
- Keep the 0.2.0-beta.14 runtime as the rollback until the landing is accepted.
- Bring the paradigm gaps this repository owns to the state 0.2.0 requires.

**Non-Goals:**

- Changing any film source, script, cast, manifest, picture, test, gate or declared command.
- Moving any film content or the December edition; its lane refreshes onto the landed head in its
  own step after this Change lands.
- Moving other supply; a repository's next supply wave carries supply moves.
- A release; this Change cuts none.

## Decisions

1. **The declaration rows come from the release.** Each archive checksum equals that archive's
   published digest on the release, and the rows take the shape this repository keeps: the
   `[tools."http:ethos"]` version and the `[tools."http:ethos".platforms]` table with each row's
   `bin_path`. Alternative considered: the bare entry of `ethos lane repair-paradigm --pin`;
   rejected, as the repository keeps the table form.
2. **The bind runs now.** The owner asked on 13 December that the rebind proceed instead of waiting
   for the next day's wake-up. The bind moves the runtime of every worktree, the December lane
   included; that lane is at its own head and refreshes onto the landed head after this Change
   lands.
3. **The installed runtime must equal its manifest.** `hook install` refuses with
   `hook_runtime_payload_mismatch` when the installed runtime holds a file its manifest does not
   list, which a run of its interpreter without `-B` can leave. Every preview by that interpreter
   runs with `-B`.
4. **The generated CI files change only by the projection's patch.** `ethos lane project` previews
   the patch under 0.2.0-beta.15, and only that patch is applied; a conforming check applies
   nothing.
5. **The reported paradigm gaps are repaired here when this repository owns them.** This tree has
   no docs pages, so the docs-state obligations the release reports on filmkit do not reach it; the
   Changelog preamble names no format version already. Whatever the report does name is repaired in
   this Change when its repair is a declaration this repository owns, and otherwise recorded with
   its owner and left out of this phase.

## Risks / Trade-offs

- [A gate that passed under 0.2.0-beta.14 fails under 0.2.0-beta.15] → The lane runs the
  repository's check and the full proof before it proposes. A failure is repaired at its owner, or
  the family binds the retained 0.2.0-beta.14 runtime again.
- [`ethos status` reports a required paradigm gap that beta.14 did not] → The lane reads `status`
  right after the install and repairs what this repository owns, as decision 5 says.
- [The December lane's own bind conflicts with this one] → The runtime selection is common to the
  family, so the December lane does not bind its own; it refreshes its base onto the landed head
  and continues on the runtime this Change activates.

## Migration Plan

Move the declaration, lock and install; bind; check the projections, read the paradigm report, run
the repository's check, archive the Change and prove the archived head; then propose, read both
forges' review runs, land, and publish `dev` and `main`. Refresh the December lane onto the landed
head afterwards. To roll back, bind the retained runtime from a Work Lane with the current
console's `hook install --runtime <0.2.0-beta.14 runtime> --reason <text>` and restore the
declaration rows in a new Change.
