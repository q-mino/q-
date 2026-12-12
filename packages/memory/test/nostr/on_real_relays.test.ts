import { schnorr } from '@noble/curves/secp256k1.js'
import { the_nostr_client } from '@q-mino/adapters-web'
import * as zz from '@q-mino/domains/library'
import { describe, expect, test, vi } from 'vitest'

// The Nostr client on relays of the world (Nostr's stage 1, part T3;
// WEB-33): run by hand, never by `pnpm check`, with
// `Q_NOSTR_REAL_RELAYS=1 npx vitest run packages/memory/test/nostr/on_real_relays.test.ts`.
// Two mailboxes, each a key of its own, the safe played by noble (SEA-10's
// signature, auxiliary bytes 32 zeros); for each relay, a wrap deposited
// on it alone and collected from it alone. auth.nostr1.com challenges the
// deposit (met by a throwaway key) and the collect (met by the mailbox's
// key, on a connection of each mailbox's own); nos.lol challenges neither.
// The outcome is noted in the pull request of the part, not asserted
// beyond what the client promises. `Q_NOSTR_RELAYS` (addresses separated
// by commas) names other relays to try (part T4).

vi.setConfig({ testTimeout: 90_000 })

const the_relays = process.env['Q_NOSTR_RELAYS']?.split(',') ?? [
  'wss://auth.nostr1.com',
  'wss://nos.lol',
]

const base64url = (bytes: Uint8Array): string => Buffer.from(bytes).toString('base64url')

/** A mailbox's key on Nostr, its signatures noble's, as the safe's. */
const a_mailbox_key = () => {
  const secret = schnorr.utils.randomSecretKey()
  return {
    nostr_deposit_address: base64url(schnorr.getPublicKey(secret)),
    signs: (digest: string) =>
      Promise.resolve(
        base64url(schnorr.sign(Buffer.from(digest, 'base64url'), secret, new Uint8Array(32))),
      ),
  }
}

describe.skipIf(process.env['Q_NOSTR_REAL_RELAYS'] !== '1')(
  'the Nostr client on relays of the world',
  () => {
    test('a wrap deposited and collected at each relay, two mailboxes', async () => {
      const client = the_nostr_client({
        web_socket: WebSocket,
        clock: {
          now: () => zz.date_time.parse(new Date().toISOString()),
          time_zone: zz.time_zone.parse('UTC'),
        },
        elapsed: (milliseconds) =>
          new Promise((done) => {
            setTimeout(done, milliseconds)
          }),
        randomness: globalThis.crypto,
      })
      const mailboxes = [a_mailbox_key(), a_mailbox_key()]
      const seen: Record<string, unknown> = {}
      for (const relay of the_relays) {
        const relays = [{ a_nostr_relay: { address: relay } }]
        for (const [index, key] of mailboxes.entries()) {
          const envelope = base64url(globalThis.crypto.getRandomValues(new Uint8Array(3000)))
          const started = Date.now()
          const deposited = await client.mailbox.deposit({
            operation: `op-${String(index)}`,
            deposit_address: `D-${String(index)}`,
            relays,
            nostr_deposit_address: key.nostr_deposit_address,
            envelope,
          })
          const deposit_ms = Date.now() - started
          const collecting = Date.now()
          const collected = await client
            .collect({ deposit_address: `D-${String(index)}`, relays, key_on_nostr: key })
            .then(
              (deposits) => deposits.some((each) => each.envelope === envelope),
              (fault: unknown) => (fault instanceof Error ? fault.message : 'a fault'),
            )
          seen[`${relay} mailbox ${String(index)}`] = {
            deposited,
            deposit_ms,
            collected,
            collect_ms: Date.now() - collecting,
            met: client.the_relays.last(relay),
          }
        }
      }
      console.log(JSON.stringify(seen, null, 2))
      client.closes()
      for (const relay of the_relays)
        for (const index of [0, 1])
          expect(seen[`${relay} mailbox ${String(index)}`]).toMatchObject({
            deposited: { outcome: 'kept' },
            collected: true,
          })
    })
  },
)
