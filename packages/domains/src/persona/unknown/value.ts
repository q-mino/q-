import { z } from 'zod'

// The values of `unknown`, in the words of a face that introduces itself
// (GR-3): its own, even where they match the address book's, so that its
// surface stays when the address book changes (PER-17).

/** The name the face is introduced as: "Dario". Its user's, shown to whoever it bonds with. */
export const face_name = z.string().min(1).max(80)

/** A relay of Cumino's: its `https` URL, under the case's name. */
export const a_cumino_relay = z.strictObject({
  a_cumino_relay: z.strictObject({
    address: z.url({ protocol: /^https$/ }).max(2048),
  }),
})

/** A relay of Nostr's: its `wss` URL, under the case's name. */
export const a_nostr_relay = z.strictObject({
  a_nostr_relay: z.strictObject({
    address: z.url({ protocol: /^wss$/ }).max(2048),
  }),
})

/** The address of a relay (BND-4): a relay of Cumino's or a relay of Nostr's, each by its case. */
export const relay_address = z.union([a_cumino_relay, a_nostr_relay])

/** The relays of a mailbox: one to four. */
export const relays = z.array(relay_address).min(1).max(4)

/** A deposit address D, in the relay's form (MBX-1): base64url, at most 128 characters. */
export const deposit_address = z
  .string()
  .regex(/^[A-Za-z0-9_-]+$/)
  .max(128)

/** A deposit address on Nostr (SEA-10): the x-only public key of a mailbox's key on Nostr, 32 bytes in base64url, 43 characters. */
export const nostr_deposit_address = z.string().regex(/^[A-Za-z0-9_-]{42}[AEIMQUYcgkosw048]$/)

/**
 * The face's mailbox for the bond, as it declares it (F2): where the node it
 * introduces itself to deposits for it, its D, its relays and its deposit
 * address on Nostr if and only if a relay of it is Nostr's (BND-4).
 */
export const mailbox = z
  .strictObject({
    deposit_address: deposit_address,
    relays: relays,
    nostr_deposit_address: nostr_deposit_address.optional(),
  })
  .refine(
    (mailbox) =>
      mailbox.relays.some((relay) => 'a_nostr_relay' in relay) ===
      (mailbox.nostr_deposit_address !== undefined),
    "a deposit address on Nostr if and only if a relay is Nostr's",
  )

/** The secret of the ticket presented (BND-9): 64 bytes in base64url, 86 characters. */
export const ticket_secret = z.string().regex(/^[A-Za-z0-9_-]{85}[AQgw]$/)
