# base-package-haici

The haici protocol: human ai continuous improvement; feedback on a command, recorded in the request log, read back.

`--flags feedback <text>` on any command (`<protocol>/<action>`) makes
it `haici/feedback` at the same URI: the mrepo the command would have
run in records it, nothing of the command executed, and answers with its
request's id; the request log is the store, `haici/read` reads it back.
In the runtime ring: in every package's list beside help, so every
mrepo takes feedback.

## Links

- [feedback](modules/pear-full-square/mrepo-base-haici/external/feedback/)
- [read](modules/pear-full-square/mrepo-base-haici/external/read/)
- [howto](howto/)
- [test](test/)
- [test-reports](test-reports/)
- [modules](modules/)

## Decided

- **A package of its own, in the runtime ring** (the human, 2026-12-03: "Go ahead"; "Put it in it's own package"):
  in every package's list beside help, its `boot` hook activating it:
  every mrepo takes feedback (the human, 2026-11-23: "feedback only
  needs reporting locally, request log processing will raise it with
  the feedback loop irrespective of the mrepo where the feedback was
  made"). Not in the runtime or the help package: haici grows into the
  loop, a concern of its own.
- **In stages** (the same): `feedback` first; the loop later.
- **Read back with `haici/read`** (the human, 2026-12-03: "agreed, go ahead", on the opening review): the feedback recorded in the
  mrepo, found by its `feedback` log entry, in words; not with crud
  (not in every mrepo; the request type not read at a terminal).

## Config

The `haici` protocol's, in `protocol.js`; no state.

| action | offered at | arguments |
|---|---|---|
| `feedback`, the default | the command's URI (`**`) | the text, then the command's `<protocol>/<action>` and its arguments |
| `read` | any URI (`**`): the whole mrepo's, in this stage | none |

## Package

- `protocol.js`: the `haici` protocol, its config and its actions, from
  `mrepo-base-haici`.
- `main.js`: the dispatcher, the bundle's main, generated.
