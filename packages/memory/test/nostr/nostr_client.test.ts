import { schnorr } from '@noble/curves/secp256k1.js'
import { the_nostr_client } from '@q-mino/adapters-web'
import * as zz from '@q-mino/domains/library'
import { describe, expect, test } from 'vitest'
import { a_nostr_network } from './a_nostr_network.ts'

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

describe('the Nostr client (WEB-33)', () => {
  test('a deposit and its collect, through a relay open and one that challenges both', async () => {
    const network = a_nostr_network(() => now)
    const open = network.relay('wss://open.nostr.test')
    const guarded = network.relay('wss://guarded.nostr.test', {
      challenges_a_deposit: true,
      challenges_a_collect: true,
      challenges_at_once: true,
    })
    const client = a_client(network)
    const mailbox = a_mailbox_key()
    const relays = [
      { a_nostr_relay: { address: open.address } },
      { a_nostr_relay: { address: guarded.address } },
    ]
    const deposited = await client.mailbox.deposit({
      operation: 'op',
      deposit_address: 'D',
      relays,
      nostr_deposit_address: mailbox.key.nostr_deposit_address,
      envelope: 'an-envelope',
    })
    expect(deposited).toEqual({ outcome: 'kept' })
    expect(open.kept().map((each) => each.id)).toEqual(guarded.kept().map((each) => each.id))
    const collected = await client.collect({
      deposit_address: 'D',
      relays,
      key_on_nostr: mailbox.key,
    })
    expect(collected.map((each) => each.envelope)).toEqual(['an-envelope'])
    expect(mailbox.signed.length).toBe(1)
    client.closes()
  })
})
