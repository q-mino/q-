// A fixture of the cruiser's test (`../../../../the_cruiser.test.ts`): a domain importing
// nostr-tools, which `secp256k1-and-nostr-in-the-adapters` refuses, as `domains-npm-allowlist` does.
import { verifyEvent } from 'nostr-tools/pure'

export const nostr_in_a_domain = verifyEvent
