package ci

// The installed verification is the whole pipeline: hosted CI runs the portable full proof on
// Apple-silicon macOS after the supply checks of `verification.toml`. They supply the film's
// pinned source and the voice's tokenizer files alone of its inputs
// (`filmkit supply source tokenizer`), where `filmkit check` reads them. The film gates that need
// the supplied models, a rebuild and the published release run only locally.
