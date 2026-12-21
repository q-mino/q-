// The compact form of a ticket (WEB-1): its bytes as they are, not their
// base64url inside a JSON inside another base64url, and each relay by a
// short name of one byte, so that the QR of its link is sparse enough for a
// phone's camera. A ticket it cannot tell whole (a relay with no short name,
// a deposit address of another length) has none, and its link carries its
// JSON. [Q, C, high impact: A to discuss, 21 Dec 2026]

import type { their_ticket } from '@q-mino/domains/bonds/address_book/_value.ts'
import { base64url_of, bytes_of_base64url } from '../base64url/index.ts'

/** A relay as a ticket declares it, by its case (BND-4). */
type ARelay = their_ticket['mailbox']['relays'][number]

/**
 * The relays with a short name: its number in the compact form is its place
 * here, from 1. **Append only**: a number given is never given to another
 * relay, nor taken away, or a ticket shown by one release would name another
 * relay to the next. A release that does not know a number reads the ticket
 * as out of its form; its page's policy would not reach that relay anyway
 * (REL-8).
 */
export const the_relays_with_a_short_name: readonly ARelay[] = [
  { a_cumino_relay: { address: 'https://relay.cumino.aleclofabbro.it' } },
  { a_nostr_relay: { address: 'wss://auth.nostr1.com' } },
  { a_nostr_relay: { address: 'wss://nip17.com' } },
  { a_nostr_relay: { address: 'wss://nos.lol' } },
  { a_nostr_relay: { address: 'wss://relay.primal.net' } },
]

/** The first byte of the compact form: no JSON of a ticket begins with it (a JSON's is `{`). */
const the_mark_of_the_form = 1

/** The bytes of a key, of a deposit address and of a deposit address on Nostr (SEA-4, SEA-10), and of a ticket's secret (BND-9). */
const the_bytes_of_a_key = 32
const the_bytes_of_a_secret = 64

const is_the_same_relay = (one: ARelay, other: ARelay): boolean =>
  'a_cumino_relay' in one
    ? 'a_cumino_relay' in other && one.a_cumino_relay.address === other.a_cumino_relay.address
    : 'a_nostr_relay' in other && one.a_nostr_relay.address === other.a_nostr_relay.address

/** The bytes a text in base64url tells, when they are so many and tell the same text back. */
const so_many_bytes_of = (text: string, length: number): readonly Uint8Array[] => {
  const bytes = bytes_of_base64url(text)
  return bytes?.length === length && base64url_of(bytes) === text ? [bytes] : []
}

/**
 * A ticket in the compact form: the form's mark; how many relays, and the
 * number of each; the key, D, the secret, and D on Nostr when it has one;
 * the name in UTF-8, to the end. None when it cannot tell the ticket whole.
 */
export const the_compact_form_of = (ticket: their_ticket): Uint8Array | undefined => {
  const { relays, deposit_address, nostr_deposit_address } = ticket.mailbox
  const numbers = relays.map(
    (relay) => 1 + the_relays_with_a_short_name.findIndex((each) => is_the_same_relay(each, relay)),
  )
  const fields = [
    so_many_bytes_of(ticket.key, the_bytes_of_a_key),
    so_many_bytes_of(deposit_address, the_bytes_of_a_key),
    so_many_bytes_of(ticket.secret, the_bytes_of_a_secret),
    ...(nostr_deposit_address === undefined
      ? []
      : [so_many_bytes_of(nostr_deposit_address, the_bytes_of_a_key)]),
  ]
  if (numbers.includes(0) || fields.some((field) => field.length === 0)) return undefined
  return Uint8Array.from([
    the_mark_of_the_form,
    numbers.length,
    ...numbers,
    ...fields.flat().flatMap((bytes) => [...bytes]),
    ...new TextEncoder().encode(ticket.introduced_as),
  ])
}

/** Whether bytes are a ticket in the compact form, by their mark. */
export const is_in_the_compact_form = (bytes: Uint8Array): boolean =>
  bytes[0] === the_mark_of_the_form

/**
 * What a compact form tells, to be parsed with the domain's schema as any
 * data from outside; none when a relay's number is not known, it ends
 * before its fields do, or its name is no UTF-8.
 */
export const what_a_compact_form_tells = (bytes: Uint8Array<ArrayBuffer>): unknown => {
  const how_many = bytes[1] ?? 0
  const numbers = [...bytes.subarray(2, 2 + how_many)]
  const relays = numbers.flatMap((number) => the_relays_with_a_short_name[number - 1] ?? [])
  if (relays.length !== how_many) return undefined
  const on_nostr = relays.some((relay) => 'a_nostr_relay' in relay)
  const key = 2 + how_many
  const deposit_address = key + the_bytes_of_a_key
  const secret = deposit_address + the_bytes_of_a_key
  const nostr_deposit_address = secret + the_bytes_of_a_secret
  const name = nostr_deposit_address + (on_nostr ? the_bytes_of_a_key : 0)
  if (bytes.length < name) return undefined
  const text_of = (from: number, to: number): string => base64url_of(bytes.subarray(from, to))
  try {
    return {
      key: text_of(key, deposit_address),
      introduced_as: new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(
        bytes.subarray(name),
      ),
      mailbox: {
        deposit_address: text_of(deposit_address, secret),
        relays,
        ...(on_nostr ? { nostr_deposit_address: text_of(nostr_deposit_address, name) } : {}),
      },
      secret: text_of(secret, nostr_deposit_address),
    } satisfies Record<keyof their_ticket, unknown>
  } catch {
    // A name that is no UTF-8.
    return undefined
  }
}
