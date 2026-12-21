// A fixture of the cruiser's test (`../../../../the_cruiser.test.ts`): a configurator importing
// nostr-tools, which `secp256k1-and-nostr-in-the-adapters` refuses: it composes the adapters.
import { verifyEvent } from 'nostr-tools/pure'

export const nostr_in_a_configurator = verifyEvent
