# test/mounted/

The package's own test: its protocol as it is mounted, without an mrepo.

The package's `protocol.js` is what a runtime loads. It is loaded here
and checked: what it provides, its config, and its action run on a
minimal execution.

## What it checks

- **What it provides**: one protocol, `haici`, with a function for every
  action configured and no other.
- **Its config, value by value**: the package that brings it;
  `feedback`, its default action, wherever the command would run, its
  arguments the text and the command's; `read`, at any URI, no
  argument; no state, no target.
- **`feedback`**: feedback on a command recorded on a minimal execution,
  in words, its `feedback` entry in the log; nothing written.
- **`read`**: the feedback in a request log stood in, in words.
- **Nothing forgotten**: the last test fails when the config names an
  action that was not run here, or one that wrote nothing into the
  request's log as it ran.

## Not here

The feedback flag on a command in a running mrepo, through the inbox,
read back with `haici/read`: the runtime package's `deployed` test,
`core.sh`, and the how-to `feedback`.
