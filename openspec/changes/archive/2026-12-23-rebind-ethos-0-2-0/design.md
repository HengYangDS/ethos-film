## Context

See [proposal.md](proposal.md). The pin is the `github:HengYangDS/ethos` entry in
`.config/mise/config.toml`, so this move changes one value and what native `mise lock` derives
from it. The runtime selection lives in the Git common directory, so binding in the lane moves
the whole repository family at once, and 0.2.0-beta.18 stays as the rollback until the landing is
accepted.

## Goals / Non-Goals

**Goals:**

- The locked supply installs ETHOS 0.2.0 on every declared platform, each archive checked against
  its release attestation and digest.
- Keep the 0.2.0-beta.18 runtime as the rollback until the landing is accepted.
- Bring the paradigm report of this repository to the state 0.2.0 reports, with no new obligation
  invented here.

**Non-Goals:**

- Changing any film source, script, cast, manifest, picture, test, gate or declared command.
- Moving any other supply; a repository's next supply wave carries supply moves.
- A release; this Change cuts none and leaves `VERSION` at 2.1.3.

## Decisions

1. **The pin moves to 0.2.0 and the lock moves by native `mise lock`.** The lock's
   per-platform entries are compared with the release's `SHA256SUMS` asset and each archive's
   published digest, and the lock keeps `lockfile_version = 3` and `provenance =
"github-attestations"` on each platform.
2. **The bind names the installed 0.2.0 runtime.** The mise-installed launcher delegates to the
   runtime named by the Git-common `CURRENT` binding, so `ethos hook install` is given the
   installed 0.2.0 runtime path and a reason; CURRENT becomes the 0.2.0 runtime and ROLLBACK the
   0.2.0-beta.18 runtime.
3. **`[screen].modules` is declared from the report, not from a guess.** The profile keeps no
   `[screen]` section unless the report names a screen write, because a declared entry that
   matches no tracked path is itself reported.

## Risks / Trade-offs

- [A gate that passed under 0.2.0-beta.18 fails under 0.2.0] → The lane runs the repository's
  check and the full proof before it proposes. A failure is repaired at its owner, or the family
  binds the retained 0.2.0-beta.18 runtime again.
- [A fresh `mise install --locked` from the new lock is not observed in hosted CI before landing]
  → this host installs 0.2.0 from the lock, and hosted CI runs the locked release after
  publication.

## Migration Plan

Move the pin and lock; install; bind; read the paradigm report and the CI projection; run the
repository's check, archive the Change and prove the archived head; then land, publish `dev` and
`main`, read the hosted runs back, and retire the lane. To roll back, bind the retained runtime
from a Work Lane with `ethos hook install --runtime <0.2.0-beta.18 runtime> --reason <text>` and
restore the pin in a new Change.
