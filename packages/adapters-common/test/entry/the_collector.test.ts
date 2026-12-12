import * as zz from '@q-mino/domains/library'
import { describe, expect, test } from 'vitest'
import {
  the_collector,
  type ADeposit,
  type AMailboxToCollect,
  type AnEnvelopeCollected,
} from '../../src/index.ts'

// The collector (DOM-17, BND-11, SEA-4; step 17), its reads, its collect
// port and the entry played: each deposit not seen yet handed once; one
// the entry throws on left unseen, the rest of its mailbox behind it; a
// collect that throws leaves its mailbox for the next pass; the others go
// on, and the first fault is thrown once the pass is over. On the oracle
// it runs under every story of the node (`memory/test/node/harness.ts`).

const clock = {
  now: () => zz.date_time.parse('2026-11-20T10:00:00.000Z'),
  time_zone: zz.time_zone.parse('UTC'),
}

/** A read's one snapshot, as a read port gives it. */
async function* a_snapshot<entry>(entries: readonly entry[]) {
  yield await Promise.resolve({ event: 'snapshot' as const, entries })
}

/** The relay of the story. */
const relays = [{ a_cumino_relay: { address: 'https://relay.q-mino.test' } }]

/**
 * Anna's phone collecting her mailboxes of L_b (D_mb) and L_c (D_mc), with
 * the R the safe keeps for each, unless the story says one has none; the
 * relay played, its deposits as the story puts them and its faults; the
 * entry played, throwing on the envelopes the story says, once each.
 */
const annas_collector = (story: {
  readonly deposits: ReadonlyMap<string, readonly ADeposit[]>
  readonly the_entry_throws_on?: readonly string[]
  readonly the_collect_throws_at?: readonly string[]
  readonly no_key_for?: string
  /** The envelope while whose entry the collector is told to forget, once. */
  readonly forgets_while_taking?: string
  /** L_c's mailbox on a Nostr relay alone (Nostr's part T3), with its deposit address on Nostr unless the story leaves it out. */
  readonly l_c_on_nostr?: { readonly nostr_deposit_address?: string }
}) => {
  const handed: AnEnvelopeCollected[] = []
  const asked_of_the_safe: string[] = []
  const mailboxes_collected: AMailboxToCollect[] = []
  let forgets_while_taking = story.forgets_while_taking
  const throws = new Set(story.the_entry_throws_on ?? [])
  const down = new Set(story.the_collect_throws_at ?? [])
  const { collects, forget } = the_collector({
    clock,
    address_book: {
      the_mailboxes_i_collect: () =>
        a_snapshot([
          { id: 'L_b', my_mailbox: { deposit_address: 'D_mb', relays } },
          story.l_c_on_nostr === undefined
            ? { id: 'L_c', my_mailbox: { deposit_address: 'D_mc', relays } }
            : {
                id: 'L_c',
                my_mailbox: {
                  deposit_address: 'D_mc',
                  relays: [{ a_nostr_relay: { address: 'wss://nostr.q-mino.test' } }],
                  nostr_deposit_address: story.l_c_on_nostr.nostr_deposit_address,
                },
              },
        ]),
    },
    safe: {
      the_key_of_a_mailbox: (_, input) => {
        asked_of_the_safe.push(`R of ${input.mailbox_key_id}`)
        return a_snapshot(
          input.mailbox_key_id === story.no_key_for
            ? []
            : [{ collect_secret: `R of ${input.mailbox_key_id}` }],
        )
      },
      a_digest_signed_by_a_mailbox_key: (_, input) => {
        asked_of_the_safe.push(`${input.digest} signed by ${input.mailbox_key_id}`)
        return a_snapshot(
          input.mailbox_key_id === story.no_key_for
            ? []
            : [{ signature: `${input.digest} by ${input.mailbox_key_id}` }],
        )
      },
    },
    collect: (mailbox) => {
      mailboxes_collected.push(mailbox)
      if (down.delete(mailbox.deposit_address))
        return Promise.reject(new Error(`the relay is down for ${mailbox.deposit_address}`))
      return Promise.resolve(
        story.deposits.get(
          mailbox.collect_secret ?? mailbox.key_on_nostr?.nostr_deposit_address ?? '',
        ) ?? [],
      )
    },
    entry: (collected) => {
      if (throws.delete(collected.envelope))
        return Promise.reject(new Error(`the entry fell on ${collected.envelope}`))
      handed.push(collected)
      if (forgets_while_taking === collected.envelope) {
        forgets_while_taking = undefined
        forget()
      }
      return Promise.resolve()
    },
  })
  return {
    collects,
    forget,
    handed: () => handed.map((each) => `${each.came_to}:${each.envelope}`),
    asked_of_the_safe: () => asked_of_the_safe,
    mailboxes_collected: () => mailboxes_collected,
  }
}

/** Deposits at a mailbox, by their envelopes, their ids the relay's order. */
const at = (...envelopes: readonly string[]): readonly ADeposit[] =>
  envelopes.map((envelope, index) => ({ deposit_id: String(index + 1), envelope }))

describe('the collector (DOM-17)', () => {
  test('each deposit not seen yet handed once, by the mailbox it came to', async () => {
    const deposits = new Map([
      ['R of L_b', at('b1', 'b2')],
      ['R of L_c', at('c1')],
    ])
    const anna = annas_collector({ deposits })
    await anna.collects()
    await anna.collects()
    expect(anna.handed()).toEqual(['D_mb:b1', 'D_mb:b2', 'D_mc:c1'])
  })

  test('a deposit the entry throws on stays unseen, its mailbox’s next ones behind it; the others go on; thrown once the pass is over', async () => {
    const deposits = new Map([
      ['R of L_b', at('b1', 'b2', 'b3')],
      ['R of L_c', at('c1')],
    ])
    const anna = annas_collector({ deposits, the_entry_throws_on: ['b2'] })
    await expect(anna.collects()).rejects.toThrow('the entry fell on b2')
    expect(anna.handed()).toEqual(['D_mb:b1', 'D_mc:c1'])
    await anna.collects()
    expect(anna.handed()).toEqual(['D_mb:b1', 'D_mc:c1', 'D_mb:b2', 'D_mb:b3'])
  })

  test('a collect that throws leaves its mailbox for the next pass; a mailbox with no key in the safe is a fault; the others go on', async () => {
    const deposits = new Map([
      ['R of L_b', at('b1')],
      ['R of L_c', at('c1')],
    ])
    const down = annas_collector({ deposits, the_collect_throws_at: ['D_mb'] })
    await expect(down.collects()).rejects.toThrow('the relay is down for D_mb')
    expect(down.handed()).toEqual(['D_mc:c1'])
    await down.collects()
    expect(down.handed()).toEqual(['D_mc:c1', 'D_mb:b1'])
    const no_key = annas_collector({ deposits, no_key_for: 'L_b' })
    await expect(no_key.collects()).rejects.toThrow('no key of the mailbox of L_b')
    expect(no_key.handed()).toEqual(['D_mc:c1'])
  })

  test('forgotten once an extension runs or is offered again: the next pass hands again what the relays keep (MSG-16)', async () => {
    const deposits = new Map([
      ['R of L_b', at('b1', 'b2')],
      ['R of L_c', at('c1')],
    ])
    const anna = annas_collector({ deposits })
    await anna.collects()
    anna.forget()
    await anna.collects()
    await anna.collects()
    expect(anna.handed()).toEqual([
      'D_mb:b1',
      'D_mb:b2',
      'D_mc:c1',
      'D_mb:b1',
      'D_mb:b2',
      'D_mc:c1',
    ])
  })

  test('forgotten while the entry takes a letter: that letter stays unseen, handed again at the next pass (MSG-16)', async () => {
    // Bruno's b1 meets silence (messaging off) while Anna activates it: the
    // activation's forget comes before the entry's answer on b1, so the pass
    // that began before the forget does not take b1 as seen.
    const deposits = new Map([['R of L_b', at('b1', 'b2')]])
    const anna = annas_collector({ deposits, forgets_while_taking: 'b1' })
    await anna.collects()
    await anna.collects()
    await anna.collects()
    expect(anna.handed()).toEqual(['D_mb:b1', 'D_mb:b2', 'D_mb:b1'])
  })

  test('a mailbox on a Nostr relay alone: its R not asked of the safe (V5), its key on Nostr given, whose digests the safe signs (SEA-10)', async () => {
    const deposits = new Map([
      ['R of L_b', at('b1')],
      ['N_mc', at('c1')],
    ])
    const anna = annas_collector({ deposits, l_c_on_nostr: { nostr_deposit_address: 'N_mc' } })
    await anna.collects()
    expect(anna.handed()).toEqual(['D_mb:b1', 'D_mc:c1'])
    expect(anna.asked_of_the_safe()).toEqual(['R of L_b'])
    const [l_b, l_c] = anna.mailboxes_collected()
    expect(l_b?.collect_secret).toBe('R of L_b')
    expect(l_b?.key_on_nostr).toBeUndefined()
    expect(l_c?.collect_secret).toBeUndefined()
    expect(l_c?.key_on_nostr?.nostr_deposit_address).toBe('N_mc')
    await expect(l_c?.key_on_nostr?.signs('the digest')).resolves.toBe('the digest by L_c')
    expect(anna.asked_of_the_safe()).toEqual(['R of L_b', 'the digest signed by L_c'])
  })

  test('a Nostr relay and no deposit address on Nostr is a fault of the wiring; a signature the safe does not give throws', async () => {
    const deposits = new Map([['R of L_b', at('b1')]])
    const no_address = annas_collector({ deposits, l_c_on_nostr: {} })
    await expect(no_address.collects()).rejects.toThrow(
      'no deposit address on Nostr for the mailbox of L_c',
    )
    expect(no_address.handed()).toEqual(['D_mb:b1'])
    const no_key = annas_collector({
      deposits,
      l_c_on_nostr: { nostr_deposit_address: 'N_mc' },
      no_key_for: 'L_c',
    })
    await no_key.collects()
    const l_c = no_key.mailboxes_collected()[1]
    await expect(l_c?.key_on_nostr?.signs('the digest')).rejects.toThrow(
      'no signature of the mailbox of L_c by the safe',
    )
  })
})
