## Context

See [proposal.md](proposal.md). The 0.55.0 codemod replaced every `L(...)` call with
`word(...)` and left `import { L } from ".../edition.js"` in nine modules whose remaining code no
longer calls it. The product's eslint gate (`native-static`) refuses unused bindings.

## Goals / Non-Goals

**Goals:**

- Every picture module imports only the edition helpers it uses.
- Edition 2.1.6 is rebuilt from the fixed modules, and its review record and release record
  bind the films as rebuilt.

**Non-Goals:**

- Changing any drawn text, layout, timing, script or narration.

## Decisions

1. **Drop only the unused name.** A module that still uses `en` keeps `import { en }`; a module
   that uses neither loses the import line. No other code changes.
2. **Rebuild and re-record.** The modules are film-bound sources and the composition script
   changes textually, so the stale nodes rebuild, and the review record and release record are
   made again against the rebuilt films and composition before `filmkit verify --release` passes.

## Risks / Trade-offs

- [A rebuilt film could differ in bytes from the reviewed one] → the films' drawn frames and
  soundtrack are unchanged; `filmkit review record` refuses media whose SHA-256 differs from the
  current films, and a difference means a new review round.
