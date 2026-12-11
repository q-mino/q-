import * as zz from '@q-mino/domains/library'
import type * as address_book_value from '@q-mino/domains/bonds/address_book/_value.ts'
import type { AnEnvelopeCollected } from './the_kernels_entry.ts'

// The collector (DOM-17, BND-11, SEA-4, PER-25; step 17): one pass over the
// mailboxes the node collects, each read at its relays with its collect
// secret R from the safe, or its key on Nostr (SEA-10, Nostr's part T3),
// through a collect port the configurator gives (the relay's oracle in
// `memory`, HTTP from step 20, the transports by relay since Nostr's part
// T3, STK-7); each deposit not seen
// yet handed to the kernel's entry. A deposit the entry throws on stays
// unseen, and the mailbox's next deposits wait behind it for the next pass
// (DOM-17: the position does not advance past a fault); the other mailboxes
// go on. Its wiring is functions, so that the oracle and the phone wire it
// alike.

/** A read's events as the collector reads them: its snapshot's entries, or a refusal of its input. */
type ARead<entry> = AsyncIterable<
  | { readonly event: 'snapshot'; readonly entries: readonly entry[] }
  | { readonly event: 'invalid_request' }
>

/** The entries of a read's snapshot, its first event; none for a refused input. */
const the_entries_of = async <entry>(events: ARead<entry>): Promise<readonly entry[]> => {
  for await (const event of events) return event.event === 'snapshot' ? event.entries : []
  return []
}

/**
 * A mailbox's key on Nostr as a collect at a Nostr relay uses it (SEA-10,
 * NIP-42): its deposit address on Nostr, which its wraps name, and the
 * safe's signature of a digest by the key, which proves the mailbox to a
 * relay that challenges; base64url both, as the safe gives them (the
 * wire's hexadecimal is the Nostr client's, WEB-33). A signature the safe
 * does not give throws. [Q, C, 11 Dec 2026]
 */
export interface TheKeyOnNostr {
  readonly nostr_deposit_address: string
  readonly signs: (digest: string) => Promise<string>
}

/**
 * A mailbox of mine as the collector reads it at its relays (MBX-6): its D,
 * the relays; the R that shows it is mine to a Cumino relay, asked of the
 * safe only when one of its relays is Cumino's, so that R does not leave
 * the safe for a mailbox on Nostr relays alone (V5); its key on Nostr when
 * one of its relays is a Nostr relay (SEA-10). [Q, C, 11 Dec 2026]
 */
export interface AMailboxToCollect {
  readonly deposit_address: string
  readonly relays: readonly address_book_value.relay_address[]
  readonly collect_secret?: string | undefined
  readonly key_on_nostr?: TheKeyOnNostr | undefined
}

/** A deposit at a mailbox, as the relay keeps it: its id at the relay, the envelope's text. */
export interface ADeposit {
  readonly deposit_id: string
  readonly envelope: string
}

/**
 * The collect port (MBX-6): the deposits a relay keeps at a mailbox, in its
 * order, read with its R (the relay's snapshot). A transport that fails
 * throws.
 */
export type ACollect = (mailbox: AMailboxToCollect) => Promise<readonly ADeposit[]>

/**
 * The collector's wiring: the clock, for the reads; the address book's read
 * of the mailboxes I collect (BND-11), each by the id of its key; the safe's
 * read of a mailbox's key, its R (SEA-4), and its signature of a digest by
 * the mailbox's key on Nostr (SEA-10); the collect port; the kernel's
 * entry; and, if given, who is told each envelope the entry took (F6).
 */
export interface TheCollectorsWiring {
  readonly clock: zz.Clock
  readonly address_book: {
    readonly the_mailboxes_i_collect: (
      context: zz.RootContext,
      input: Readonly<Record<string, never>>,
    ) => ARead<{
      readonly id: string
      readonly my_mailbox: {
        readonly deposit_address: string
        readonly relays: readonly address_book_value.relay_address[]
        readonly nostr_deposit_address?: string | undefined
      }
    }>
  }
  readonly safe: {
    readonly the_key_of_a_mailbox: (
      context: zz.RootContext,
      input: { readonly mailbox_key_id: string },
    ) => ARead<{ readonly collect_secret: string }>
    readonly a_digest_signed_by_a_mailbox_key: (
      context: zz.RootContext,
      input: { readonly mailbox_key_id: string; readonly digest: string },
    ) => ARead<{ readonly signature: string }>
  }
  readonly collect: ACollect
  readonly entry: (collected: AnEnvelopeCollected) => Promise<void>
  readonly handed?: (collected: AnEnvelopeCollected) => void
}

/**
 * The mailboxes the node collects now (BND-11): each with its R from the
 * safe (SEA-4) when one of its relays is Cumino's, and its key on Nostr when
 * one is a Nostr relay (SEA-10, V5); one with no key, or a Nostr relay and no
 * deposit address on Nostr, is a fault of the wiring.
 */
const the_mailboxes_of = async (
  wiring: TheCollectorsWiring,
  faults: unknown[],
): Promise<readonly AMailboxToCollect[]> => {
  const now = (): zz.RootContext => ({
    now: wiring.clock.now(),
    time_zone: wiring.clock.time_zone,
  })
  const mailboxes = await the_entries_of(wiring.address_book.the_mailboxes_i_collect(now(), {}))
  const each = await Promise.all(
    mailboxes.map(async (mailbox): Promise<AMailboxToCollect | undefined> => {
      const { deposit_address, relays, nostr_deposit_address } = mailbox.my_mailbox
      const on_cumino = relays.some((relay) => typeof relay === 'string')
      const on_nostr = relays.some((relay) => typeof relay !== 'string')
      const [key] = on_cumino
        ? await the_entries_of(
            wiring.safe.the_key_of_a_mailbox(now(), { mailbox_key_id: mailbox.id }),
          )
        : []
      if (on_cumino && key === undefined) {
        faults.push(new Error(`no key of the mailbox of ${mailbox.id} in the safe (SEA-4)`))
        return undefined
      }
      if (on_nostr && nostr_deposit_address === undefined) {
        faults.push(new Error(`no deposit address on Nostr for the mailbox of ${mailbox.id}`))
        return undefined
      }
      const signs = async (digest: string): Promise<string> => {
        const [signed] = await the_entries_of(
          wiring.safe.a_digest_signed_by_a_mailbox_key(now(), {
            mailbox_key_id: mailbox.id,
            digest,
          }),
        )
        if (signed === undefined)
          throw new Error(`no signature of the mailbox of ${mailbox.id} by the safe (SEA-10)`)
        return signed.signature
      }
      return {
        deposit_address,
        relays,
        collect_secret: key?.collect_secret,
        key_on_nostr:
          on_nostr && nostr_deposit_address !== undefined
            ? { nostr_deposit_address, signs }
            : undefined,
      }
    }),
  )
  return each.filter((mailbox) => mailbox !== undefined)
}

/**
 * The collector as the node runs it: `collects()`, one pass; `forget()`,
 * what it saw forgotten, so that its next pass hands again every deposit
 * the relays keep (MSG-16).
 */
export interface TheCollector {
  readonly collects: () => Promise<void>
  readonly forget: () => void
}

/**
 * The collector (DOM-17): `collects()`, one pass. For each mailbox the node
 * collects, its deposits at the relay, in the relay's order; each not seen
 * yet (by its D and its deposit id, kept while the node runs) handed to the
 * entry as `{ came_to, envelope }`, then seen (unless a `forget()` came
 * while the entry took it: then it stays unseen). One the entry throws on stays
 * unseen, and the rest of that mailbox waits behind it for the next pass. A
 * collect that throws (the transport down) leaves that mailbox for the next
 * pass. Either way the other mailboxes go on, and the first fault is thrown
 * once the pass is over, so that a pass that met one says so: a collect's
 * fault as an entry's, not one that stops the pass (a relay down would keep
 * the node from the mailboxes at the others). A mailbox the safe has no key
 * of is a fault of the wiring, thrown likewise.
 *
 * `forget()` (MSG-16, K-12; [Q, C, high impact: A to discuss], 26 Nov
 * 2026): called by the node once an extension starts running (an
 * activation, the node's start) or is offered again to a bond, so that a
 * request met with silence while it was not active, or not offered (F8),
 * reaches it at the next pass, not at the asker's next sending (a quarter
 * of its time: almost two days for a message) nor at the next start. The
 * letters answered already meet their duplicate branches, each response
 * the request it names (as at every start, K-6). Rejected: the letters
 * silenced kept by the kernel to hand again (the kernel would keep what a
 * silence promised not to look at, F8); the silence kept until the asker's
 * next sending.
 */
export const the_collector = (wiring: TheCollectorsWiring): TheCollector => {
  const seen = new Set<string>()
  /**
   * How many times it forgot (MSG-16): a deposit handed before a forget and
   * answered after it is not seen, so that a letter met with silence while
   * its extension came to run is handed again at the next pass, not taken
   * as seen by a pass that began before the forget. [Q, C, 27 Nov 2026]
   * (part M7 of messaging; found by the review: the activation's forget
   * fell between the entry's silence and its `seen`)
   */
  let forgotten = 0
  const collects = async (): Promise<void> => {
    const faults: unknown[] = []
    for (const mailbox of await the_mailboxes_of(wiring, faults)) {
      let deposits: readonly ADeposit[]
      try {
        deposits = await wiring.collect(mailbox)
      } catch (fault) {
        faults.push(fault)
        continue
      }
      for (const deposit of deposits) {
        const at = `${mailbox.deposit_address}/${deposit.deposit_id}`
        if (seen.has(at)) continue
        const collected = { came_to: mailbox.deposit_address, envelope: deposit.envelope }
        const before = forgotten
        try {
          await wiring.entry(collected)
        } catch (fault) {
          faults.push(fault)
          break
        }
        if (before === forgotten) seen.add(at)
        wiring.handed?.(collected)
      }
    }
    if (faults.length > 0) throw faults[0]
  }
  return {
    collects,
    forget: () => {
      forgotten += 1
      seen.clear()
    },
  }
}
