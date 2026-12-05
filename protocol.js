// base-package-haici's protocol: haici, human ai continuous improvement:
// feedback on a command, recorded in the request log, read back. Linked into an
// mrepo, its config is loaded by the runtime and its actions run. The
// config is the package's; the work is mrepo-base-haici's.
import { feedback, read } from './modules/pear-full-square/mrepo-base-haici/index.js'

export const protocols = {
  haici: {
    package: 'haiccing/base-package-haici',
    description: 'Human ai continuous improvement: feedback on a command, recorded in the request log, the command not executed; read back where it was left.',
    default: 'feedback',
    actions: {
      feedback: { uris: ['**'], args: ['text', 'command', 'arguments?'], description: 'Feedback on a command at its URI, recorded, the command not executed (--flags feedback <text> on a command is it): its request\'s record the store, a feedback entry in its log; its request\'s id answered, read back with haici/read.' },
      read: { uris: ['**'], description: 'The feedback recorded in this mrepo, newest first, from its request log: each its request and its feedback entry, in words; the whole mrepo\'s, whatever the URI, in this stage.' }
    }
  }
}

export const actions = {
  haici: { feedback, read }
}
