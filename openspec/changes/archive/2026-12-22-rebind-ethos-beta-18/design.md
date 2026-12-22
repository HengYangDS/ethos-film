## Context

See [proposal.md](proposal.md). The rebind follows ETHOS's successor-first adopter cutover: bind the
release in the lane, prove, publish for review, land, and publish the accepted head. The runtime
selection lives in the Git common directory, so binding in the lane moves the whole repository
family at once, and the predecessor stays as the rollback until the landing is accepted.

The pin is the native mise `github:HengYangDS/ethos` backend, so the declaration is one version
line and the lock's per-platform entries come from native `mise lock`. What only this repository's
own reading can show is what the paradigm reports on its files under the new release.

## Goals / Non-Goals

**Goals:**

- Run every gate and lifecycle command of the films, locally and in the hosted jobs, on
  0.2.0-beta.18.
- Keep the 0.2.0-beta.15 runtime as the rollback until the landing is accepted.
- Bring the paradigm report of this repository to the state 0.2.0-beta.18 requires, declaring
  `[screen].modules` only where the report names a screen write.

**Non-Goals:**

- Changing any film source, script, cast, manifest, picture, test, gate or declared command.
- Moving any other supply; a repository's next supply wave carries supply moves.
- A release; this Change cuts none and leaves `VERSION` at 2.1.3.

## Decisions

1. **The lock moves by native `mise lock`.** The pin changes from 0.2.0-beta.15 to 0.2.0-beta.18 in
   `.config/mise/config.toml`; `mise lock` rewrites the five platform entries of the ETHOS tool and
   leaves every other entry unchanged.
2. **`[screen].modules` is declared from the report, not from a guess.** The release adds the
   obligation with no verdict change. The lane reads `ethos status --json` under 0.2.0-beta.18;
   when it reports no `screen-output` or `structured-logging` gap, the profile keeps no `[screen]`
   section, because a declared entry that matches nothing is itself reported.
3. **The design owner anchor is repaired only when the report names it.** This repository has no
   `docs/governance/product-design-contract.md`; whether the paradigm requires that document is
   read from the report, and a gap left to its named owner is recorded in the tasks rather than
   invented here.

## Risks / Trade-offs

- [A gate that passed under 0.2.0-beta.15 fails under 0.2.0-beta.18] → The lane runs the
  repository's check and the full proof before it proposes. A failure is repaired at its owner, or
  the family binds the retained 0.2.0-beta.15 runtime again.
- [The first comparison of a stated gate reads `none` after the upgrade] → Expected by the release
  notes; the full proof records a fresh result under the new key and no verdict changes.

## Migration Plan

Move the pin and lock; install; bind; read the paradigm report and the CI projection; run the
repository's check, archive the Change and prove the archived head; then land, publish `dev` and
`main`, read the hosted runs back, and retire the lane. To roll back, bind the retained runtime
from a Work Lane with the current console's `hook install --runtime <0.2.0-beta.15 runtime>
--reason <text>` and restore the pin in a new Change.
