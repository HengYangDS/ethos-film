## 1. The floor

- [x] 1.1 Set the range, pin Python 3.14.10, point the tasks and the gates at 3.14, pin ETHOS 0.2.0-beta.14, and regenerate `uv.lock` and `mise.lock`; done when `uv lock --check` passes and no live tracked file names the Python 3.12 line.
- [x] 1.2 Run the repository's `check` on 3.14; done when every task in it passes.

## 2. The runtime

- [ ] 2.1 Install the locked supply and bind the repository family to the 0.2.0-beta.14 runtime with the locked console's `hook install`, keeping 0.2.0-beta.12 as the rollback; done when CURRENT names the 0.2.0-beta.14 runtime and ROLLBACK names the 0.2.0-beta.12 runtime, and `ethos status --json` reports the lane ready once the invocation actor is given.
- [ ] 2.2 Prove the lane head; done when `ethos prove --full` reports that head proven.

## 3. Close

- [ ] 3.1 `openspec validate --all --strict` passes and the change is archived into `openspec/specs/`.
