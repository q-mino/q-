import * as zz from '@q-mino/domains/library'
import type { note_a_letter_of_theirs } from '@q-mino/domains/bonds/address_book/_usecase.ts'

// The confirmation at a later letter (BND-5; the open point of step 13): a
// letter of theirs opened at my mailbox of a bond, signed by their face,
// says they have me. The kernel's entry hands every letter of a face it
// opened here, once it is taken or served; the address book notes it while
// the bond's confirmation is awaited, and not after, so that no letter
// after the first records a fact. Its wiring is functions over the address
// book's ports, so that the oracle and the phone wire it alike.

/** A read's events as the kernel reads them: its snapshot's entries, or a refusal of its input. */
type ARead<entry> = AsyncIterable<
  | { readonly event: 'snapshot'; readonly entries: readonly entry[] }
  | { readonly event: 'invalid_request' }
>

/** The entries of a read's snapshot, its first event; none for a refused input. */
const the_entries_of = async <entry>(events: ARead<entry>): Promise<readonly entry[]> => {
  for await (const event of events) return event.event === 'snapshot' ? event.entries : []
  return []
}

/** The last event of a stream, once it ends: a command's outcome. */
const the_last_of = async <event>(events: AsyncIterable<event>): Promise<event | undefined> => {
  let last: event | undefined = undefined
  for await (const event of events) last = event
  return last
}

/**
 * The address book's ports the confirmation needs (BND-4, BND-5): the bond
 * kept at a mailbox of mine, with their face's key; a bond kept, by its id,
 * with its confirmation; and the command that notes a letter of theirs.
 */
export interface TheConfirmationsPorts {
  readonly the_bond_at_my_mailbox: (
    context: zz.RootContext,
    input: { readonly deposit_address: string },
  ) => ARead<{ readonly id: string; readonly their_face: { readonly key: string } }>
  readonly a_bond: (
    context: zz.RootContext,
    input: { readonly bond_id: string },
  ) => ARead<{ readonly id: string; readonly confirmation: { readonly state: string } }>
  readonly note_a_letter_of_theirs: zz.CommandUseCasePort<typeof note_a_letter_of_theirs>
}

/** The confirmation's wiring: the node's clock, for the reads and the command; the address book's ports. */
export interface TheConfirmationsWiring {
  readonly clock: zz.Clock
  readonly address_book: TheConfirmationsPorts
}

/** A letter of a face opened at a mailbox of mine (PST-4), as the kernel's entry tells it: its identity, the key that signed it, the mailbox it came to. */
interface ALetterOfAFace {
  readonly letter: string
  readonly face: string
  readonly mailbox: string
}

/** The path of the address book's use case, the scope of its operations (DOM-11) and its fingerprint (LIB-10). */
const noting = 'bonds/address_book/usecase/note_a_letter_of_theirs'

/**
 * The confirmation at a later letter (BND-5): the bond kept at the mailbox
 * the letter came to, with the key that signed it, its confirmation
 * awaited, notes the letter, under the letter's identity in the use case's
 * scope (a letter handed again meets its operation, DOM-11). A mailbox of
 * no bond, another key (a known key outside its bond, PER-25), a bond
 * confirmed already: nothing, no read of the command.
 */
export const the_confirmation_by_a_letter =
  (wiring: TheConfirmationsWiring) =>
  async (came: ALetterOfAFace): Promise<void> => {
    const when = (): zz.RootContext => ({
      now: wiring.clock.now(),
      time_zone: wiring.clock.time_zone,
    })
    const [here] = await the_entries_of(
      wiring.address_book.the_bond_at_my_mailbox(when(), { deposit_address: came.mailbox }),
    )
    if (here?.their_face.key !== came.face) return
    const [card] = await the_entries_of(wiring.address_book.a_bond(when(), { bond_id: here.id }))
    if (card?.confirmation.state !== 'awaited') return
    const input = { bond_id: here.id, key: came.face }
    await the_last_of(
      wiring.address_book.note_a_letter_of_theirs(
        {
          ...when(),
          operation: { id: zz.operation_id.parse(came.letter), scope: noting },
          correlation: zz.correlation.parse(came.letter),
          fingerprint: zz.fingerprint_of({ path: noting, input }),
        },
        input,
      ),
    )
  }
