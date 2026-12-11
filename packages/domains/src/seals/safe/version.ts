import { version } from './_scope_version.ts'

// The version of the safe (PER-17, DOM-22): the one its facts are written at
// (DOM-10). No major has passed: no folder of one. 1.1.0 (11 Dec 2026,
// SEA-10): a mailbox key has its deposit address on Nostr, and its key on
// Nostr signs a digest; every shape of 1.0.0 still parses (a minor), and a
// node of 1.0.0 that meets a fact of 1.1.0 stops rather than guess.

/** The safe, as the node has kept its secrets since stage 1, its mailbox keys on Nostr since 1.1.0. */
export const safe = version('1.1.0')
