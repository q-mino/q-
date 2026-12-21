import { z } from 'zod'
import { calculation, value } from './_scope_calculation.ts'

// The calculations over a mailbox key, the subject of this file (DOM-18,
// SC-21): what the safe computes with the mailbox's key on Nostr, derived
// from its collect secret, which never leaves it (SEA-10, V5). Their value
// is the adapters', over the primitives port (`dsl.the_nostr_signature_of`).

/** The mailbox's key on Nostr signs a digest (BIP-340): a relay's challenge answered (NIP-42). */
export const the_signature_of_a_digest = calculation({
  subject: 'mailbox_key',
  parameters: z.strictObject({
    digest: value.digest,
  }),
  value: value.nostr_signature,
})
