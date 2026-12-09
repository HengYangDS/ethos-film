## Context

See [proposal.md](proposal.md). The move follows the successor-first adopter cutover that the
0.2.0-beta.10, 0.2.0-beta.11 and 0.2.0-beta.12 binds took: bind the release in the lane, prove,
publish for review, land, and publish the accepted head. Of the release's three breaking changes,
the end of Python 3.12 and 3.13 meets only the runtime the archive brings, Windows left this
repository in the 0.2.0-beta.12 rebind, and the derived release tag meets a command whose derived
name this repository already uses. What only this repository's own reading can show is what the two
new paradigm obligations report on its files and whether its pipelines drift from the common model.

The accepted branch moved the pin and the lock itself while this lane was open: the Python 3.14
Change carries the same declaration (`84edef7`). That landing leaves this Change the runtime
binding, the workflow projection and the Changelog entry, which the accepted branch did not take
with it. The lane first wrote those rows alone, at 20:52, and the refresh at 21:18 kept them
identical to the ones the branch now holds.

## Goals / Non-Goals

**Goals:**

- Run every gate and lifecycle command of the film, locally and in the hosted jobs, on
  0.2.0-beta.14.
- Keep the 0.2.0-beta.12 runtime as the rollback until the landing is accepted.
- Record what the `changelog-preamble` and `agents-entry` obligations report on this repository,
  for the Change that answers them.

**Non-Goals:**

- Changing any film source, script, cast, manifest, picture, test, gate or declared command.
- Answering the new obligations here: each changes a file that readers or Agents read first, the
  Changelog's preamble and `AGENTS.md`, and is its own reviewed Change.
- Moving the repository's own Node, Python and uv declarations or the hosted job's Mise, which the
  supply move of 8 December 2026 set and the Python 3.14 Change of 9 December 2026 moved on.
- Renaming the gate providers to catalog IDs: both releases still resolve the legacy name, and each
  proof carries the note `gate_provider_legacy_name`, which is expected and not a gap.

## Decisions

1. **The pin keeps the published rows unchanged.** The three rows sit in the
   `[tools."http:ethos"]` table, the form the repository holds, after each checksum is checked
   against the release's `SHA256SUMS` and each archive's digest is checked against the digest the
   release page publishes. This lane wrote them first and the accepted branch now carries them, so
   the lane confirms them with `mise install --locked` instead of writing a second diff.
   Alternative considered: the rows another governed repository already binds; used only as a
   cross-check, since a copy of a copy carries its errors. The lock holds one entry per platform of
   `lockfile_platforms`, so the two musl entries take the same archive and checksum as their
   non-musl platform, as they do today.
2. **The runtime is bound through the locked console's `hook install`**, which keeps the selection
   it replaces as the rollback. One installed runtime decides every lane of the family, and a
   rollback is an activation of the held runtime, not a second declaration.
3. **Install with byte-code writing off and compare the installed runtime's files with its
   manifest before binding.** `hook install` refuses with `hook_runtime_payload_mismatch` when the
   installed runtime holds a file its manifest does not list, which an interpreter run that writes
   byte code can leave. Only files outside the manifest's inventory, `.pyc` files and `__pycache__`
   directories, may be removed, and the inventory is compared again before binding.
4. **Every local proof launches as the generated hosted job does:** `mise exec --locked --` around
   the lane runtime's `ethos prove`, in the work tree, never with Mise's activation variables
   removed alone.
5. **The projection changes only for the drift the check reports.** `ethos lane project --check`
   is the reading; a drift is applied through the preview and apply of the same command, and the
   patch is read before it is applied.
6. **The Changelog changes one existing entry.** The `Unreleased` entry that names the ETHOS
   release the repository runs is edited to name 0.2.0-beta.14, rather than gaining a second entry:
   the edition in preparation runs one release, and the entry says which.
7. **The two new obligations are read, not answered.** Their reports are recorded in `tasks.md` and
   handed to the Change that answers them.

## Risks / Trade-offs

- [A gate that passed under 0.2.0-beta.12 fails under 0.2.0-beta.14] → The release reports no new
  refusal on the governed trees it read before its tag, which does not name them; this
  repository's own check and proof decide for itself. A failure is repaired at its owner, or the
  repository restores the 0.2.0-beta.12 declaration in a new Change and binds the retained runtime.
- [The projection patch changes more than predicted] → Apply only what the check reports, read
  before it is applied.
- [A reporting obligation is armed in a later release] → Its gaps are read in this lane and handed
  to the Change that answers them before the release that arms them is bound.
- [A local verdict depends on the launch environment] → Launch as decision 4 says; the proposal's
  hosted runs on both Forges decide, and they are read before landing.

## Migration Plan

Copy the declaration and lock it, install the locked supply, check the runtime's inventory, bind the
runtime, check the pipelines, read the obligations' reports, record the move, run the repository's
check, archive the Change and prove the archived head; then propose, read both Forges' review runs,
land, and publish `dev` and `main`. To roll back, restore the 0.2.0-beta.12 declaration in a new
Change, then bind the retained runtime from a Work Lane with the current console's
`hook install --runtime <0.2.0-beta.12 runtime> --reason <text>`.
