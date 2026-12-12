import { schnorr } from '@noble/curves/secp256k1.js'
import {
  the_answer_to_a_wrap,
  the_nostr_client,
  the_wraps_checked_once,
  type Heard,
} from '@q-mino/adapters-web'
import * as zz from '@q-mino/domains/library'
import type { Deposited } from '@q-mino/domains/post/_dsl.ts'
import { SendingOnClosedConnection } from 'nostr-tools/abstract-relay'
import { finalizeEvent, generateSecretKey, verifyEvent, type NostrEvent } from 'nostr-tools/pure'
import { describe, expect, test, vi } from 'vitest'
import * as z from 'zod'
import { a_nostr_network, type ANostrRelay, type ARelaysWays } from './a_nostr_network.ts'

// The Nostr client (WEB-33; Nostr's stage 1, part T3), over a network of
// Nostr relays in memory (`a_nostr_network.ts`).

const base64url = (bytes: Uint8Array): string => Buffer.from(bytes).toString('base64url')
const hex = (bytes: Uint8Array): string => Buffer.from(bytes).toString('hex')

/** A mailbox's key on Nostr, as the safe would sign with it (SEA-10: auxiliary bytes 32 zeros). */
const a_mailbox_key = () => {
  const secret = schnorr.utils.randomSecretKey()
  const signed: string[] = []
  return {
    p: hex(schnorr.getPublicKey(secret)),
    signed,
    key: {
      nostr_deposit_address: base64url(schnorr.getPublicKey(secret)),
      signs: (digest: string) => {
        signed.push(digest)
        return Promise.resolve(
          base64url(schnorr.sign(Buffer.from(digest, 'base64url'), secret, new Uint8Array(32))),
        )
      },
    },
  }
}
type AMailboxKey = ReturnType<typeof a_mailbox_key>

const the_time = '2026-12-11T10:00:00.000Z'
const now = Math.floor(Date.parse(the_time) / 1000)

/** Anna's client over a network, its clock at the story's time, its waits never over unless the story says. */
const a_client = (
  network: ReturnType<typeof a_nostr_network>,
  elapsed: zz.Elapsed = () => new Promise(() => undefined),
) =>
  the_nostr_client({
    web_socket: network.web_socket,
    clock: { now: () => zz.date_time.parse(the_time), time_zone: zz.time_zone.parse('UTC') },
    elapsed,
    randomness: globalThis.crypto,
  })

/** The relays of a mailbox, by the Nostr relays of the network. */
const nostr_relays = (...relays: readonly ANostrRelay[]) =>
  relays.map((relay) => ({ a_nostr_relay: { address: relay.address } }))

/** A deposit of an envelope to a mailbox's deposit address on Nostr, at the relays. */
const a_deposit = (
  mailbox: AMailboxKey,
  relays: ReturnType<typeof nostr_relays>,
  envelope = 'an-envelope',
) => ({
  operation: 'op',
  deposit_address: 'D',
  relays,
  nostr_deposit_address: mailbox.key.nostr_deposit_address,
  envelope,
})

/** A collect of a mailbox at the relays, with its key on Nostr. */
const a_collect = (mailbox: AMailboxKey, relays: ReturnType<typeof nostr_relays>) => ({
  deposit_address: 'D',
  relays,
  key_on_nostr: mailbox.key,
})

/** A wrap another depositor left, signed by a key of its own, for a mailbox's `p`. */
const a_wrap_left_by_another = (
  p: string,
  content: string,
  when: { readonly expiration?: number } = {},
): NostrEvent =>
  finalizeEvent(
    {
      kind: 1059,
      created_at: now - 60,
      tags: [
        ['p', p],
        ['expiration', String(when.expiration ?? now + 3600)],
      ],
      content,
    },
    generateSecretKey(),
  )

/** A signature that does not hold: the first digit of one that does, changed. */
const another_signature = (sig: string): string =>
  sig.replace(/^./, (first) => (first === '0' ? '1' : '0'))

/** A wrap as it comes over the wire: its fields alone, none of what nostr-tools remembers of a check on the object. */
const as_from_the_wire = (wrap: NostrEvent): NostrEvent => ({
  id: wrap.id,
  pubkey: wrap.pubkey,
  created_at: wrap.created_at,
  kind: wrap.kind,
  tags: wrap.tags,
  content: wrap.content,
  sig: wrap.sig,
})

/** The one thing in a list, or a failure of the test. */
const the_only = <thing>(things: readonly thing[]): thing => {
  const [only, ...others] = things
  if (only === undefined || others.length > 0)
    throw new Error(`one was to be, ${String(things.length)} were`)
  return only
}

/** A message of the wire: its verb, then the rest. */
const a_message = z.tuple([z.string()], z.unknown())

/** What a relay heard of one verb: each message's connection and what follows the verb. */
const heard_as = (relay: ANostrRelay, verb: string) =>
  relay.heard().flatMap(({ connection, message }) => {
    const parsed = a_message.safeParse(message)
    return parsed.success && parsed.data[0] === verb
      ? [{ connection, rest: parsed.data.slice(1) }]
      : []
  })

/** Waits, a turn of the event loop at a time, until something is so. */
const until = async (is_so: () => boolean): Promise<void> => {
  for (let turn = 0; turn < 2000; turn += 1) {
    if (is_so()) return
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 1)
    })
  }
  throw new Error('it did not come to be')
}

/** The time of the client's waits: it passes when the test says, for every wait then pending. */
const a_time_that_passes_when_told = () => {
  const waiting: (() => void)[] = []
  return {
    elapsed: (): Promise<void> =>
      new Promise<void>((resolve) => {
        waiting.push(resolve)
      }),
    passes: (): void => {
      for (const resolve of waiting.splice(0)) resolve()
    },
  }
}

/** A relay that has heard a message of a verb. */
const has_heard = (relay: ANostrRelay, verb: string): boolean => heard_as(relay, verb).length > 0

describe('the wrap of a deposit', () => {
  test('a kind 1059 to the mailbox, forgotten in seven days, moved back in time, signed by a key that is not the mailbox', async () => {
    const network = a_nostr_network(() => now)
    const one = network.relay('wss://one.nostr.test')
    const another = network.relay('wss://another.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const deposited = await client.mailbox.deposit(
      a_deposit(mailbox, nostr_relays(one, another), 'an-envelope'),
    )
    expect(deposited).toEqual({ outcome: 'kept' })
    const wrap = the_only(one.kept())
    expect(wrap.kind).toBe(1059)
    expect(wrap.tags).toEqual([
      ['p', mailbox.p],
      ['expiration', String(now + 604800)],
    ])
    expect(wrap.created_at).toBeGreaterThanOrEqual(now - 172800)
    expect(wrap.created_at).toBeLessThanOrEqual(now)
    expect(wrap.pubkey).not.toBe(mailbox.p)
    expect(wrap.content).toBe('an-envelope')
    expect(verifyEvent({ ...wrap })).toBe(true)
    expect(the_only(another.kept())).toEqual(wrap)
    client.closes()
  })

  test('a wrap is moved back at random: some of the wraps of many deposits are not at the true time', async () => {
    const network = a_nostr_network(() => now)
    const one = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    for (let deposit = 0; deposit < 12; deposit += 1)
      await client.mailbox.deposit(
        a_deposit(mailbox, nostr_relays(one), `envelope-${String(deposit)}`),
      )
    const times = one.kept().map((wrap) => wrap.created_at)
    expect(times).toHaveLength(12)
    expect(new Set(times).size).toBeGreaterThan(1)
    for (const time of times) {
      expect(time).toBeGreaterThanOrEqual(now - 172800)
      expect(time).toBeLessThanOrEqual(now)
    }
    client.closes()
  })

  test('two deposits of one envelope are two wraps, by two throwaway keys', async () => {
    const network = a_nostr_network(() => now)
    const one = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const relays = nostr_relays(one)
    await client.mailbox.deposit(a_deposit(mailbox, relays))
    await client.mailbox.deposit(a_deposit(mailbox, relays))
    const [first, second] = one.kept()
    expect(first).toBeDefined()
    expect(second).toBeDefined()
    expect(first?.id).not.toBe(second?.id)
    expect(first?.pubkey).not.toBe(second?.pubkey)
    expect(first?.content).toBe(second?.content)
    client.closes()
  })
})

describe("a relay's answer to a wrap", () => {
  test.each<{ readonly heard: Heard<string>; readonly says: string }>([
    { heard: { heard: 'it', value: '' }, says: 'kept' },
    { heard: { heard: 'nothing' }, says: 'unreachable' },
    {
      heard: { heard: 'a_fault', fault: new Error('duplicate: have this event') },
      says: 'kept_already',
    },
    { heard: { heard: 'a_fault', fault: new Error('auth-required: log in') }, says: 'challenged' },
    {
      heard: { heard: 'a_fault', fault: new Error('rate-limited: slow down') },
      says: 'unreachable',
    },
    { heard: { heard: 'a_fault', fault: new Error('error: down') }, says: 'unreachable' },
    { heard: { heard: 'a_fault', fault: new Error('publish timed out') }, says: 'unreachable' },
    {
      heard: { heard: 'a_fault', fault: new Error('relay connection closed') },
      says: 'unreachable',
    },
    {
      heard: { heard: 'a_fault', fault: new Error('relay connection failed') },
      says: 'unreachable',
    },
    {
      heard: { heard: 'a_fault', fault: new SendingOnClosedConnection('EVENT', 'wss://gone.test') },
      says: 'unreachable',
    },
    { heard: { heard: 'a_fault', fault: new Error('blocked: no') }, says: 'refused' },
    { heard: { heard: 'a_fault', fault: new Error('invalid: event too large') }, says: 'refused' },
    { heard: { heard: 'a_fault', fault: new Error('') }, says: 'refused' },
  ])('$heard is $says', ({ heard, says }) => {
    expect(the_answer_to_a_wrap(heard).outcome).toBe(says)
  })

  test("a refusal says why, in the relay's words; a fault that is no error is a fault", () => {
    expect(
      the_answer_to_a_wrap({ heard: 'a_fault', fault: new Error('pow: 28 bits needed') }),
    ).toEqual({
      outcome: 'refused',
      why: 'pow: 28 bits needed',
    })
    expect(
      the_answer_to_a_wrap({ heard: 'a_fault', fault: 'restricted: not on the list' }),
    ).toEqual({
      outcome: 'refused',
      why: 'restricted: not on the list',
    })
    expect(the_answer_to_a_wrap({ heard: 'a_fault', fault: 42 })).toEqual({
      outcome: 'refused',
      why: 'a fault',
    })
  })
})

describe('a deposit at one relay', () => {
  const the_outcomes: readonly {
    readonly name: string
    readonly ways: ARelaysWays
    readonly outcome: Deposited
  }[] = [
    { name: 'a relay that keeps it', ways: {}, outcome: { outcome: 'kept' } },
    {
      name: 'a relay that has it already',
      ways: { refuses_with: 'duplicate: have this event' },
      outcome: { outcome: 'kept_already' },
    },
    {
      name: 'a relay that refuses it, with its words',
      ways: { refuses_with: 'blocked: no' },
      outcome: { outcome: 'refused', why: 'blocked: no' },
    },
    {
      name: 'a relay that takes no event so long',
      ways: { the_longest_event: 10 },
      outcome: { outcome: 'refused', why: 'invalid: event too large' },
    },
    {
      name: 'a relay that is rate limited',
      ways: { refuses_with: 'rate-limited: slow down' },
      outcome: { outcome: 'unreachable' },
    },
    {
      name: 'a relay that has an error',
      ways: { refuses_with: 'error: down' },
      outcome: { outcome: 'unreachable' },
    },
    {
      name: 'a relay that cannot be reached',
      ways: { unreachable: true },
      outcome: { outcome: 'unreachable' },
    },
    {
      name: 'a relay that closes the connection on the event',
      ways: { closes_on: 'EVENT' },
      outcome: { outcome: 'unreachable' },
    },
  ]

  test.each(the_outcomes)('$name: $outcome', async ({ ways, outcome }) => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test', ways)
    const client = a_client(network)
    const deposited = await client.mailbox.deposit(a_deposit(a_mailbox_key(), nostr_relays(relay)))
    expect(deposited).toEqual(outcome)
    client.closes()
  })

  test('a relay that is silent: unreachable in the longest wait, and its connection let go', async () => {
    const time = a_time_that_passes_when_told()
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://silent.nostr.test', { silent: true })
    const client = a_client(network, time.elapsed)
    expect(network.open()).toBe(0)
    const depositing = client.mailbox.deposit(a_deposit(a_mailbox_key(), nostr_relays(relay)))
    await until(() => has_heard(relay, 'EVENT'))
    expect(network.open()).toBe(1)
    time.passes()
    expect(await depositing).toEqual({ outcome: 'unreachable' })
    expect(network.open()).toBe(0)
    expect(client.the_relays.last(relay.address)).toBe('did_not_answer')
  })

  test('a connection a relay closed is opened again for the next deposit', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(relay)))
    expect(relay.connections_opened()).toBe(1)
    relay.drops_its_connections()
    await until(() => network.open() === 0)
    const again = await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(relay)))
    expect(again).toEqual({ outcome: 'kept' })
    expect(relay.connections_opened()).toBe(2)
    expect(relay.kept()).toHaveLength(2)
    client.closes()
  })

  test('a relay that challenges the deposit after the challenge was met refuses it: a second challenge', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test', {
      challenges_a_collect: true,
      challenges_at_once: true,
      refuses_with: 'auth-required: still',
    })
    const client = a_client(network)
    const deposited = await client.mailbox.deposit(a_deposit(a_mailbox_key(), nostr_relays(relay)))
    expect(deposited).toEqual({
      outcome: 'refused',
      why: 'auth-required: after the challenge was met',
    })
    expect(heard_as(relay, 'EVENT')).toHaveLength(2)
    client.closes()
  })
})

describe.each([
  { how: 'a challenge sent when the connection opens', challenges_at_once: true },
  { how: 'a challenge sent when the deposit is refused', challenges_at_once: false },
])('a deposit that is challenged: $how', ({ challenges_at_once }) => {
  test('it is met with a throwaway key of its own, and the wrap is sent again', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://guarded.nostr.test', {
      challenges_a_deposit: true,
      challenges_at_once,
    })
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const deposited = await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(relay)))
    expect(deposited).toEqual({ outcome: 'kept' })
    const wrap = the_only(relay.kept())
    const keys = the_only([...relay.proven().values()])
    const proven = the_only(keys)
    expect(proven).not.toBe(wrap.pubkey)
    expect(proven).not.toBe(mailbox.p)
    client.closes()
  })

  test('a later deposit of the client reuses the connection, and proves no second key', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://guarded.nostr.test', {
      challenges_a_deposit: true,
      challenges_at_once,
    })
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(relay)))
    const later = await client.mailbox.deposit(
      a_deposit(mailbox, nostr_relays(relay), 'a-later-one'),
    )
    expect(later).toEqual({ outcome: 'kept' })
    expect(relay.connections_opened()).toBe(1)
    expect(relay.kept()).toHaveLength(2)
    const proven = the_only([...relay.proven().values()])
    expect(proven).toHaveLength(1)
    for (const wrap of relay.kept()) expect(proven).not.toContain(wrap.pubkey)
    expect(proven).not.toContain(mailbox.p)
    client.closes()
  })
})

describe("the mailbox's outcome over its relays", () => {
  const the_cases: readonly {
    readonly name: string
    readonly at_the_first: ARelaysWays
    readonly at_the_second: ARelaysWays
    readonly outcome: Deposited
  }[] = [
    {
      name: 'kept and unreachable: kept',
      at_the_first: {},
      at_the_second: { unreachable: true },
      outcome: { outcome: 'kept' },
    },
    {
      name: 'kept already and refused: kept already',
      at_the_first: { refuses_with: 'duplicate: have this event' },
      at_the_second: { refuses_with: 'blocked: no' },
      outcome: { outcome: 'kept_already' },
    },
    {
      name: 'unreachable and refused: unreachable',
      at_the_first: { unreachable: true },
      at_the_second: { refuses_with: 'blocked: no' },
      outcome: { outcome: 'unreachable' },
    },
    {
      name: 'refused and refused: refused, with both whys',
      at_the_first: { refuses_with: 'blocked: no' },
      at_the_second: { the_longest_event: 10 },
      outcome: { outcome: 'refused', why: 'blocked: no; invalid: event too large' },
    },
  ]

  test.each(the_cases)('$name', async ({ at_the_first, at_the_second, outcome }) => {
    const network = a_nostr_network(() => now)
    const first = network.relay('wss://first.nostr.test', at_the_first)
    const second = network.relay('wss://second.nostr.test', at_the_second)
    const client = a_client(network)
    const deposited = await client.mailbox.deposit(
      a_deposit(a_mailbox_key(), nostr_relays(first, second)),
    )
    expect(deposited).toEqual(outcome)
    client.closes()
  })
})

describe('a collect', () => {
  test('asks for the wraps named to the mailbox of the last nine days and an hour, and closes the subscription', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    await client.collect(a_collect(mailbox, nostr_relays(relay)))
    const asked = the_only(heard_as(relay, 'REQ'))
    await until(() => has_heard(relay, 'CLOSE'))
    const [subscription, filter] = asked.rest
    expect(typeof subscription).toBe('string')
    expect(filter).toEqual({ kinds: [1059], '#p': [mailbox.p], since: now - 781200 })
    expect(the_only(heard_as(relay, 'CLOSE')).rest).toEqual([subscription])
    client.closes()
  })

  test('the wraps of two relays are the deposits of one: each wrap once, by its id', async () => {
    const network = a_nostr_network(() => now)
    const one = network.relay('wss://one.nostr.test')
    const another = network.relay('wss://another.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(one, another), 'in-both'))
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(one), 'only-in-one'))
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(another), 'only-in-another'))
    const collected = await client.collect(a_collect(mailbox, nostr_relays(one, another)))
    expect(collected.map((each) => each.envelope)).toEqual([
      'in-both',
      'only-in-one',
      'only-in-another',
    ])
    const in_both = the_only(one.kept().filter((wrap) => wrap.content === 'in-both'))
    expect(collected[0]?.deposit_id).toBe(in_both.id)
    expect(new Set(collected.map((each) => each.deposit_id)).size).toBe(3)
    client.closes()
  })

  test('a relay that sends each wrap twice gives each once', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test', { doubles: true })
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(relay), 'first-one'))
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(relay), 'second-one'))
    const collected = await client.collect(a_collect(mailbox, nostr_relays(relay)))
    expect(collected.map((each) => each.envelope)).toEqual(['first-one', 'second-one'])
    client.closes()
  })

  test("a wrap whose content is no envelope is no deposit of Cumino's", async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    relay.keeps(a_wrap_left_by_another(mailbox.p, 'this is not an envelope!'))
    relay.keeps(a_wrap_left_by_another(mailbox.p, 'an-envelope'))
    const collected = await client.collect(a_collect(mailbox, nostr_relays(relay)))
    expect(collected.map((each) => each.envelope)).toEqual(['an-envelope'])
    client.closes()
  })

  test('a wrap whose signature does not hold is skipped', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const forged = a_wrap_left_by_another(mailbox.p, 'a-forged-one')
    relay.keeps({ ...forged, sig: another_signature(forged.sig) })
    relay.keeps(a_wrap_left_by_another(mailbox.p, 'a-true-one'))
    const collected = await client.collect(a_collect(mailbox, nostr_relays(relay)))
    expect(collected.map((each) => each.envelope)).toEqual(['a-true-one'])
    client.closes()
  })

  test('a wrap whose signature does not hold is skipped at every collect, not only the first', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const forged = a_wrap_left_by_another(mailbox.p, 'a-forged-one')
    relay.keeps({ ...forged, sig: another_signature(forged.sig) })
    relay.keeps(a_wrap_left_by_another(mailbox.p, 'a-true-one'))
    for (let pass = 0; pass < 3; pass += 1) {
      const collected = await client.collect(a_collect(mailbox, nostr_relays(relay)))
      expect(collected.map((each) => each.envelope)).toEqual(['a-true-one'])
    }
    client.closes()
  })

  test('a wrap collected before, given again with its content changed under its id and signature, is skipped', async () => {
    const network = a_nostr_network(() => now)
    const one = network.relay('wss://one.nostr.test')
    const another = network.relay('wss://another.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const true_one = a_wrap_left_by_another(mailbox.p, 'the-true-one')
    one.keeps(true_one)
    const first = await client.collect(a_collect(mailbox, nostr_relays(one)))
    expect(first.map((each) => each.envelope)).toEqual(['the-true-one'])
    // Another relay gives the same id and signature over another content, before the true one:
    // taken, it would stand for the true one, which the client takes once by its id.
    another.keeps({ ...true_one, content: 'a-changed-one' })
    another.keeps(true_one)
    const second = await client.collect(a_collect(mailbox, nostr_relays(another)))
    expect(second).toEqual(first)
    client.closes()
  })

  test('a wrap of another mailbox is not read', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const another = a_mailbox_key()
    relay.keeps(a_wrap_left_by_another(another.p, 'for-another-one'))
    relay.keeps(a_wrap_left_by_another(mailbox.p, 'for-this-one'))
    const collected = await client.collect(a_collect(mailbox, nostr_relays(relay)))
    expect(collected.map((each) => each.envelope)).toEqual(['for-this-one'])
    client.closes()
  })

  test('a relay that forgets a wrap at its expiration does not give it', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test', { honours_expiration: true })
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    relay.keeps(a_wrap_left_by_another(mailbox.p, 'an-expired-one', { expiration: now - 1 }))
    relay.keeps(a_wrap_left_by_another(mailbox.p, 'a-living-one', { expiration: now + 60 }))
    const collected = await client.collect(a_collect(mailbox, nostr_relays(relay)))
    expect(collected.map((each) => each.envelope)).toEqual(['a-living-one'])
    client.closes()
  })

  test('a relay that loses one deposit in two is made up by the other: every envelope is collected', async () => {
    const network = a_nostr_network(() => now)
    const losing = network.relay('wss://losing.nostr.test', { keeps_one_in: 2 })
    const keeping = network.relay('wss://keeping.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const relays = nostr_relays(losing, keeping)
    const envelopes = ['envelope-1', 'envelope-2', 'envelope-3', 'envelope-4']
    for (const envelope of envelopes)
      expect(await client.mailbox.deposit(a_deposit(mailbox, relays, envelope))).toEqual({
        outcome: 'kept',
      })
    expect(losing.kept()).toHaveLength(2)
    expect(keeping.kept()).toHaveLength(4)
    const collected = await client.collect(a_collect(mailbox, relays))
    expect(collected.map((each) => each.envelope).toSorted()).toEqual(envelopes)
    client.closes()
  })

  test('a mailbox that nothing was deposited at is an empty collect, and its relay answered', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    expect(client.the_relays.last(relay.address)).toBe('not_met_yet')
    expect(await client.collect(a_collect(a_mailbox_key(), nostr_relays(relay)))).toEqual([])
    expect(client.the_relays.last(relay.address)).toBe('answered')
    client.closes()
  })
})

describe('the wraps checked once', () => {
  /** The check of the wraps over nostr-tools' own, the content of each wrap it was asked about kept. */
  const counted = () => {
    const asked: string[] = []
    const wraps = the_wraps_checked_once((wrap) => {
      asked.push(wrap.content)
      return verifyEvent(wrap)
    })
    return { wraps, asked }
  }

  /** A mailbox's `p`, for the wraps of these tests. */
  const p = 'ab'.repeat(32)

  test('a signature is checked the first time a wrap comes; met again, the wrap holds by its id', () => {
    const { wraps, asked } = counted()
    const wrap = a_wrap_left_by_another(p, 'a-wrap')
    for (let pass = 0; pass < 5; pass += 1) expect(wraps.holds(as_from_the_wire(wrap))).toBe(true)
    expect(asked).toEqual(['a-wrap'])
  })

  test('met again with a field changed under its id and signature, a wrap does not hold, by its id', () => {
    const { wraps, asked } = counted()
    const wrap = a_wrap_left_by_another(p, 'a-wrap')
    expect(wraps.holds(as_from_the_wire(wrap))).toBe(true)
    expect(wraps.holds(as_from_the_wire({ ...wrap, content: 'a-changed-one' }))).toBe(false)
    expect(wraps.holds(as_from_the_wire({ ...wrap, created_at: wrap.created_at - 1 }))).toBe(false)
    expect(wraps.holds(as_from_the_wire({ ...wrap, tags: [['p', 'cd'.repeat(32)]] }))).toBe(false)
    expect(asked).toEqual(['a-wrap'])
  })

  test('met again with another signature or another key, a wrap is checked again', () => {
    const { wraps, asked } = counted()
    const wrap = a_wrap_left_by_another(p, 'a-wrap')
    expect(wraps.holds(as_from_the_wire(wrap))).toBe(true)
    expect(wraps.holds(as_from_the_wire({ ...wrap, sig: another_signature(wrap.sig) }))).toBe(false)
    expect(wraps.holds(as_from_the_wire({ ...wrap, pubkey: 'cd'.repeat(32) }))).toBe(false)
    expect(asked).toEqual(['a-wrap', 'a-wrap', 'a-wrap'])
    // The one that held is still remembered.
    expect(wraps.holds(as_from_the_wire(wrap))).toBe(true)
    expect(asked).toHaveLength(3)
  })

  test('a wrap that did not hold is not remembered: met again, it is checked again', () => {
    const { wraps, asked } = counted()
    const wrap = a_wrap_left_by_another(p, 'a-forged-one')
    const forged = { ...as_from_the_wire(wrap), sig: another_signature(wrap.sig) }
    expect(wraps.holds(forged)).toBe(false)
    expect(wraps.holds(as_from_the_wire(forged))).toBe(false)
    expect(asked).toEqual(['a-forged-one', 'a-forged-one'])
  })

  test('those older than a time are forgotten: met again, their signature is checked again', () => {
    const { wraps, asked } = counted()
    const old = a_wrap_left_by_another(p, 'an-old-one')
    const recent = finalizeEvent(
      { kind: 1059, created_at: now, tags: [['p', p]], content: 'a-recent-one' },
      generateSecretKey(),
    )
    expect(wraps.holds(as_from_the_wire(old))).toBe(true)
    expect(wraps.holds(as_from_the_wire(recent))).toBe(true)
    wraps.forgets_those_before(now - 30)
    expect(wraps.holds(as_from_the_wire(old))).toBe(true)
    expect(wraps.holds(as_from_the_wire(recent))).toBe(true)
    expect(asked).toEqual(['an-old-one', 'a-recent-one', 'an-old-one'])
  })
})

describe.each([
  { how: 'a challenge sent when the connection opens', challenges_at_once: true },
  { how: 'a challenge sent when the collect is closed', challenges_at_once: false },
])('a collect that is challenged: $how', ({ challenges_at_once }) => {
  test("it is read again on a connection of the mailbox's own, which the mailbox's key proves, once", async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://guarded.nostr.test', {
      challenges_a_collect: true,
      challenges_at_once,
    })
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(relay), 'for-the-mailbox'))
    const collected = await client.collect(a_collect(mailbox, nostr_relays(relay)))
    expect(collected.map((each) => each.envelope)).toEqual(['for-the-mailbox'])
    expect(mailbox.signed).toHaveLength(1)
    const auth = the_only(heard_as(relay, 'AUTH'))
    const event = z.object({ id: z.string(), pubkey: z.string() }).parse(auth.rest[0])
    expect(event.pubkey).toBe(mailbox.p)
    expect(mailbox.signed[0]).toBe(base64url(Buffer.from(event.id, 'hex')))
    const asked = heard_as(relay, 'REQ')
    const connections = new Set(asked.map((each) => each.connection))
    expect(connections.size).toBe(2)
    expect(
      the_only([...relay.proven().entries()].filter(([, keys]) => keys.length > 0))[1],
    ).toEqual([mailbox.p])
    client.closes()
  })

  test('a second pass signs nothing more, and asks nothing of the shared connection for that mailbox', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://guarded.nostr.test', {
      challenges_a_collect: true,
      challenges_at_once,
    })
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(relay), 'for-the-mailbox'))
    const first_pass = await client.collect(a_collect(mailbox, nostr_relays(relay)))
    const opened = relay.connections_opened()
    const asked_so_far = heard_as(relay, 'REQ')
    const the_shared = asked_so_far[0]?.connection
    const asked_on_the_shared = asked_so_far.filter((each) => each.connection === the_shared).length
    const second_pass = await client.collect(a_collect(mailbox, nostr_relays(relay)))
    expect(second_pass).toEqual(first_pass)
    expect(mailbox.signed).toHaveLength(1)
    expect(relay.connections_opened()).toBe(opened)
    expect(heard_as(relay, 'AUTH')).toHaveLength(1)
    expect(heard_as(relay, 'REQ').filter((each) => each.connection === the_shared)).toHaveLength(
      asked_on_the_shared,
    )
    expect(heard_as(relay, 'REQ').length).toBeGreaterThan(asked_so_far.length)
    client.closes()
  })

  test('two mailboxes at that relay are two connections of their own, each proving its key, never two on one', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://guarded.nostr.test', {
      challenges_a_collect: true,
      challenges_at_once,
    })
    const client = a_client(network)
    const anna = a_mailbox_key()
    const bruno = a_mailbox_key()
    await client.mailbox.deposit(a_deposit(anna, nostr_relays(relay), 'for-anna'))
    await client.mailbox.deposit(a_deposit(bruno, nostr_relays(relay), 'for-bruno'))
    const for_anna = await client.collect(a_collect(anna, nostr_relays(relay)))
    const for_bruno = await client.collect(a_collect(bruno, nostr_relays(relay)))
    expect(for_anna.map((each) => each.envelope)).toEqual(['for-anna'])
    expect(for_bruno.map((each) => each.envelope)).toEqual(['for-bruno'])
    const keys_by_connection = [...relay.proven().values()]
    for (const keys of keys_by_connection) expect(keys.length).toBeLessThanOrEqual(1)
    expect(keys_by_connection.flat().toSorted()).toEqual([anna.p, bruno.p].toSorted())
    expect(anna.signed).toHaveLength(1)
    expect(bruno.signed).toHaveLength(1)
    // A second round: the same two connections, no key proven again.
    await client.collect(a_collect(anna, nostr_relays(relay)))
    await client.collect(a_collect(bruno, nostr_relays(relay)))
    expect(anna.signed).toHaveLength(1)
    expect(bruno.signed).toHaveLength(1)
    expect([...relay.proven().values()].flat().toSorted()).toEqual([anna.p, bruno.p].toSorted())
    client.closes()
  })

  test('a signature of the safe that does not hold for the mailbox is a fault of the collect', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://guarded.nostr.test', {
      challenges_a_collect: true,
      challenges_at_once,
    })
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const wrong = a_mailbox_key()
    // nostr-tools meets a challenge the moment the relay sends it (`onauth`), and the client's own
    // meeting of it is the same attempt (one per connection): the fault is the collect's, and
    // nostr-tools tells it again on the console, as "automatic auth failed". Expected here, where
    // the key that signs is not the mailbox's; nothing else is told there.
    const told = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    try {
      await expect(
        client.collect({
          deposit_address: 'D',
          relays: nostr_relays(relay),
          key_on_nostr: {
            nostr_deposit_address: mailbox.key.nostr_deposit_address,
            signs: wrong.key.signs,
          },
        }),
      ).rejects.toThrow(/signature does not hold/)
      expect(told.mock.calls).toEqual([
        [
          'automatic auth failed:',
          expect.objectContaining({
            message: `the safe's signature does not hold for ${mailbox.p}`,
          }),
        ],
      ])
    } finally {
      told.mockRestore()
    }
    expect([...relay.proven().values()].flat()).toEqual([])
    client.closes()
  })
})

describe('a collect that finds a relay at fault', () => {
  test("one relay silent, one answering: the answering one's wraps, the silent one did not answer", async () => {
    const time = a_time_that_passes_when_told()
    const network = a_nostr_network(() => now)
    const silent = network.relay('wss://silent.nostr.test', { silent: true })
    const answering = network.relay('wss://answering.nostr.test')
    const client = a_client(network, time.elapsed)
    const mailbox = a_mailbox_key()
    answering.keeps(a_wrap_left_by_another(mailbox.p, 'from-the-answering'))
    const collecting = client.collect(a_collect(mailbox, nostr_relays(silent, answering)))
    await until(() => has_heard(silent, 'REQ') && has_heard(answering, 'CLOSE'))
    time.passes()
    const collected = await collecting
    expect(collected.map((each) => each.envelope)).toEqual(['from-the-answering'])
    expect(client.the_relays.last(silent.address)).toBe('did_not_answer')
    expect(client.the_relays.last(answering.address)).toBe('answered')
    client.closes()
  })

  test('every relay silent: the collect is a fault, and no relay answered', async () => {
    const time = a_time_that_passes_when_told()
    const network = a_nostr_network(() => now)
    const one = network.relay('wss://one.nostr.test', { silent: true })
    const another = network.relay('wss://another.nostr.test', { silent: true })
    const client = a_client(network, time.elapsed)
    const mailbox = a_mailbox_key()
    const collecting = client.collect(a_collect(mailbox, nostr_relays(one, another)))
    const rejection = expect(collecting).rejects.toThrow(/the collect at wss:\/\/one\.nostr\.test/)
    await until(() => has_heard(one, 'REQ') && has_heard(another, 'REQ'))
    time.passes()
    await rejection
    expect(client.the_relays.last(one.address)).toBe('did_not_answer')
    expect(client.the_relays.last(another.address)).toBe('did_not_answer')
    expect(network.open()).toBe(0)
  })

  test('every relay unreachable: the collect is a fault', async () => {
    const network = a_nostr_network(() => now)
    const one = network.relay('wss://one.nostr.test', { unreachable: true })
    const another = network.relay('wss://another.nostr.test', { unreachable: true })
    const client = a_client(network)
    await expect(
      client.collect(a_collect(a_mailbox_key(), nostr_relays(one, another))),
    ).rejects.toThrow(/the collect at wss:\/\/one\.nostr\.test/)
    expect(client.the_relays.last(one.address)).toBe('did_not_answer')
    expect(client.the_relays.last(another.address)).toBe('did_not_answer')
  })

  test('one relay unreachable, one answering: what the answering one keeps', async () => {
    const network = a_nostr_network(() => now)
    const gone = network.relay('wss://gone.nostr.test', { unreachable: true })
    const answering = network.relay('wss://answering.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    answering.keeps(a_wrap_left_by_another(mailbox.p, 'from-the-answering'))
    const collected = await client.collect(a_collect(mailbox, nostr_relays(gone, answering)))
    expect(collected.map((each) => each.envelope)).toEqual(['from-the-answering'])
    client.closes()
  })

  test('a relay that closes the subscription is a relay at fault, and the other one answers', async () => {
    const network = a_nostr_network(() => now)
    const closing = network.relay('wss://closing.nostr.test', { closes_on: 'REQ' })
    const answering = network.relay('wss://answering.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    answering.keeps(a_wrap_left_by_another(mailbox.p, 'from-the-answering'))
    const collected = await client.collect(a_collect(mailbox, nostr_relays(closing, answering)))
    expect(collected.map((each) => each.envelope)).toEqual(['from-the-answering'])
    client.closes()
  })

  test('a relay that drops its connections between two passes: the second pass opens a new connection and collects', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    relay.keeps(a_wrap_left_by_another(mailbox.p, 'a-kept-one'))
    const first = await client.collect(a_collect(mailbox, nostr_relays(relay)))
    expect(first.map((each) => each.envelope)).toEqual(['a-kept-one'])
    expect(relay.connections_opened()).toBe(1)
    relay.drops_its_connections()
    await until(() => network.open() === 0)
    const second = await client.collect(a_collect(mailbox, nostr_relays(relay)))
    expect(second).toEqual(first)
    expect(relay.connections_opened()).toBe(2)
    client.closes()
  })

  test('a connection kept is the one the next pass reads on', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    await client.collect(a_collect(mailbox, nostr_relays(relay)))
    await client.collect(a_collect(mailbox, nostr_relays(relay)))
    expect(relay.connections_opened()).toBe(1)
    expect(heard_as(relay, 'REQ')).toHaveLength(2)
    client.closes()
  })
})

describe('a mailbox the client cannot serve', () => {
  const relay_of_cumino = { a_cumino_relay: { address: 'https://relay.q-mino.test' } }

  test('a deposit at a mailbox with only Cumino relays throws', async () => {
    const network = a_nostr_network(() => now)
    const client = a_client(network)
    await expect(
      client.mailbox.deposit({
        ...a_deposit(a_mailbox_key(), []),
        relays: [relay_of_cumino],
      }),
    ).rejects.toThrow(/no Nostr relay/)
    expect(network.open()).toBe(0)
  })

  test('a deposit at a mailbox with no deposit address on Nostr throws', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    await expect(
      client.mailbox.deposit({
        operation: 'op',
        deposit_address: 'D',
        relays: nostr_relays(relay),
        envelope: 'an-envelope',
      }),
    ).rejects.toThrow(/no deposit address on Nostr/)
    expect(relay.kept()).toEqual([])
    expect(relay.connections_opened()).toBe(0)
  })

  test('a collect at a mailbox with only Cumino relays throws', async () => {
    const network = a_nostr_network(() => now)
    const client = a_client(network)
    await expect(
      client.collect({
        deposit_address: 'D',
        relays: [relay_of_cumino],
        key_on_nostr: a_mailbox_key().key,
      }),
    ).rejects.toThrow(/no Nostr relay/)
  })

  test('a collect with no key on Nostr throws, and asks nothing of the relay', async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    await expect(
      client.collect({ deposit_address: 'D', relays: nostr_relays(relay) }),
    ).rejects.toThrow(/no key on Nostr/)
    expect(relay.heard()).toEqual([])
  })

  test("a Cumino relay among Nostr relays is not the client's: only the Nostr ones are reached", async () => {
    const network = a_nostr_network(() => now)
    const relay = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const relays = [relay_of_cumino, ...nostr_relays(relay)]
    expect(await client.mailbox.deposit({ ...a_deposit(mailbox, []), relays })).toEqual({
      outcome: 'kept',
    })
    const collected = await client.collect({
      deposit_address: 'D',
      relays,
      key_on_nostr: mailbox.key,
    })
    expect(collected.map((each) => each.envelope)).toEqual(['an-envelope'])
    expect(network.open()).toBe(2)
    client.closes()
  })
})

describe('the relays as the client last met them', () => {
  test('not met yet, then answered by a deposit kept; told when it changes, once', async () => {
    const network = a_nostr_network(() => now)
    const one = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    let told = 0
    const stops = client.the_relays.when_it_changes(() => {
      told += 1
    })
    expect(client.the_relays.last(one.address)).toBe('not_met_yet')
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(one)))
    expect(client.the_relays.last(one.address)).toBe('answered')
    expect(told).toBe(1)
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(one)))
    expect(told).toBe(1)
    stops()
    client.closes()
  })

  test('a relay that gives no answer is met so; its listener told no more once it stops', async () => {
    const network = a_nostr_network(() => now)
    const gone = network.relay('wss://gone.nostr.test', { unreachable: true })
    const one = network.relay('wss://one.nostr.test')
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    let told = 0
    const stops = client.the_relays.when_it_changes(() => {
      told += 1
    })
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(gone, one)))
    expect(client.the_relays.last(gone.address)).toBe('did_not_answer')
    expect(client.the_relays.last(one.address)).toBe('answered')
    expect(told).toBe(2)
    stops()
    const other = network.relay('wss://other.nostr.test')
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(other)))
    expect(client.the_relays.last(other.address)).toBe('answered')
    expect(told).toBe(2)
    client.closes()
  })

  test('a relay that refuses has answered', async () => {
    const network = a_nostr_network(() => now)
    const refusing = network.relay('wss://refusing.nostr.test', { refuses_with: 'blocked: no' })
    const client = a_client(network)
    await client.mailbox.deposit(a_deposit(a_mailbox_key(), nostr_relays(refusing)))
    expect(client.the_relays.last(refusing.address)).toBe('answered')
    client.closes()
  })
})

describe('the end of the client', () => {
  test('closes every connection it has open', async () => {
    const network = a_nostr_network(() => now)
    const one = network.relay('wss://one.nostr.test')
    const another = network.relay('wss://another.nostr.test', {
      challenges_a_collect: true,
      challenges_at_once: true,
    })
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    await client.mailbox.deposit(a_deposit(mailbox, nostr_relays(one, another)))
    await client.collect(a_collect(mailbox, nostr_relays(one, another)))
    expect(network.open()).toBeGreaterThan(2)
    client.closes()
    await until(() => network.open() === 0)
    expect(network.open()).toBe(0)
  })

  test('a client with nothing open ends with nothing to close', () => {
    const network = a_nostr_network(() => now)
    const client = a_client(network)
    client.closes()
    expect(network.open()).toBe(0)
  })
})
