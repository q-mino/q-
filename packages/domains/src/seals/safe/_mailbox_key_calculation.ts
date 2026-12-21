// generated

// The calculations of `seals/safe` from `mailbox_key_calculation.ts` (DOM-25):
// the same objects under the same names, branded with their path (DOM-24), each
// schema with its output type under the same name, so that one import gives
// both. Only this module imports `mailbox_key_calculation.ts`.

import { z } from 'zod'
import * as calculation from './mailbox_key_calculation.ts'

/**
 * The mailbox's key on Nostr signs a digest (BIP-340): a relay's challenge answered (NIP-42).
 *
 * @see {@link calculation.the_signature_of_a_digest}
 */
export const the_signature_of_a_digest =
  calculation.the_signature_of_a_digest.brand<'seals/safe/calculation/mailbox_key/the_signature_of_a_digest'>()
export type the_signature_of_a_digest = z.output<typeof the_signature_of_a_digest>
