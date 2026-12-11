// generated

// The reactions of `reaction/ticket` from `reaction.ts` (DOM-25): the same
// objects under the same names, each schema with its output type under the same
// name, so that one import gives both. Only this module imports `reaction.ts`.

import * as reaction from './reaction.ts'

/**
 * When the address book asks for a ticket, the safe draws the key of the
 * mailbox of the bond to be, under the bond's id (SEA-4, BND-2): Anna shows
 * Bruno her QR, and its mailbox is hers for him.
 *
 * @see {@link reaction.the_safe_draws_the_key_of_the_ticket_s_mailbox}
 */
export const the_safe_draws_the_key_of_the_ticket_s_mailbox =
  reaction.the_safe_draws_the_key_of_the_ticket_s_mailbox

/**
 * When the safe has drawn a mailbox key, the address book keeps its D and
 * its deposit address on Nostr on the ticket, which is ready: of the safe's
 * fact, the key's id, its D and its address on Nostr only (absent on a key
 * drawn before the safe 1.1.0, SEA-10), never its collect secret (SEA-7).
 * In stage 1 every mailbox key of the node is a ticket's (BND-7).
 *
 * @see {@link reaction.the_ticket_gets_its_mailbox}
 */
export const the_ticket_gets_its_mailbox = reaction.the_ticket_gets_its_mailbox
