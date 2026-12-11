// A fixture of the cruiser's test (`../../../../the_cruiser.test.ts`): an adapter importing
// nostr-tools, which `secp256k1-and-nostr-in-the-adapters` allows.
import { verifyEvent } from 'nostr-tools/pure'

export const nostr_in_an_adapter = verifyEvent
