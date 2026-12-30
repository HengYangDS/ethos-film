## 1. Refresh the locks and the engine pin

- [x] 1.1 Move the filmkit pin to v0.59.0, update the constraint list and Vale to 3.33.2, hold pyyaml at 6.0.4, run `uv lock --upgrade` and `mise lock`; done when `git diff --stat` shows `pyproject.toml`, `uv.lock`, `.config/mise/config.toml`, `.config/mise/mise.lock` and `NOTICE`.
- [ ] 1.2 Run the repository's check command and proof as its governance declares; done when the checks pass on the lane head.
