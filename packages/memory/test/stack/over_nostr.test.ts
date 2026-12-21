import { afterAll, expect, vi } from 'vitest'
import { libsodium_primitives, the_transports_by_relay } from '@q-mino/adapters-common'
import { the_nostr_client } from '@q-mino/adapters-web'
import type { Primitives } from '@q-mino/domains/seals/safe/_dsl.ts'
import { a_nostr_network, type ANostrRelay } from '../nostr/a_nostr_network.ts'
import { fake_primitives } from '../seals/primitives.ts'
import { the_cumino_relay, type AFactory } from './harness.ts'
import { stories_of_the_stack } from './stories.ts'

// The scenarios of stage 1 over Nostr relays (Nostr's stage 1, part T3;
// WEB-33, STK-7, TST-1, TST-4): the phones' tickets declare Nostr relays,
// and their transports are the transports by relay, the Nostr relays by the
// Nostr client over a network of relays in memory, on the story's clock.
// Two relays: one as auth.nostr1.com, which challenges a deposit and gives
// a mailbox's wraps only to its key proven, and honours `expiration`; one
// as an open relay with faults, each event of a collect sent twice and
// every other wrap lost though answered kept. With the stack's relay among
// the relays too, every letter comes twice, by Cumino's relay and by Nostr,
// and the kernel's entry meets the second as a duplicate (DOM-11). The
// fault plans decorate the transports by relay, as they decorate the
// stack's in process (ADP-5); the Nostr client's own faults are its tests'
// (`../nostr/nostr_client.test.ts`).

// Each test has fifteen seconds, as on the oracle (`stack.test.ts`).
vi.setConfig({ testTimeout: 15_000 })

/** A time that never passes: a relay is never unheard in a story (the longest wait is the client's own tests'). */
const no_time = (): Promise<void> => new Promise<void>(() => undefined)

/** The relay that challenges, as auth.nostr1.com. */
const guarded = 'wss://guarded.nostr.test'

/** The relay open to anyone, that doubles and loses. */
const lossy = 'wss://lossy.nostr.test'

/** The wraps the relays of every story kept. */
let kept_in_all = 0

/** The factory over Nostr (TST-1): the phones' relays, and a network of Nostr relays for each story. */
const over_nostr = (
  primitives: Primitives,
  with_cumino_s: 'and_the_stack_s_relay' | 'alone',
): AFactory => ({
  primitives,
  relays: [
    ...(with_cumino_s === 'and_the_stack_s_relay' ? [the_cumino_relay] : []),
    { a_nostr_relay: { address: guarded } },
    { a_nostr_relay: { address: lossy } },
  ],
  relay: (world) => {
    const network = a_nostr_network(() => Math.floor(Date.parse(world.clock.now()) / 1000))
    const relays: readonly ANostrRelay[] = [
      network.relay(guarded, {
        challenges_a_deposit: true,
        challenges_a_collect: true,
        challenges_at_once: true,
        honours_expiration: true,
      }),
      network.relay(lossy, { doubles: true, keeps_one_in: 2 }),
    ]
    const closes: (() => void)[] = []
    return Promise.resolve({
      transports: (in_process) => {
        const nostr = the_nostr_client({
          web_socket: network.web_socket,
          clock: world.clock,
          elapsed: no_time,
          randomness: globalThis.crypto,
        })
        closes.push(nostr.closes)
        return the_transports_by_relay({ of_cumino: in_process, of_nostr: nostr, elapsed: no_time })
      },
      stops: () => {
        for (const each of closes) each()
        kept_in_all += relays.reduce((sum, each) => sum + each.kept().length, 0)
        return Promise.resolve()
      },
    })
  },
})

// Five runs of the seven: on the Nostr relays alone and with the stack's
// relay, under both fault plans, with the fake primitives; and over
// libsodium's, under the lossy plan, so that letters sealed and signed as a
// phone seals and signs them (their sizes, their Ed25519, their sealed
// boxes) go through the Nostr wraps too, as on the oracle (`stack.test.ts`).
// The noble secp256k1 of the wraps is the same in both (SEA-10); the rest
// of the safe's machine is not.
stories_of_the_stack(
  'over Nostr relays alone, fake primitives',
  over_nostr(fake_primitives, 'alone'),
)
stories_of_the_stack(
  "over Nostr relays and the stack's relay, fake primitives",
  over_nostr(fake_primitives, 'and_the_stack_s_relay'),
)
stories_of_the_stack(
  'over Nostr relays alone, libsodium',
  over_nostr(await libsodium_primitives(), 'alone'),
  ['lossy'],
)

// The stories went over Nostr: the relays kept their wraps.
afterAll(() => {
  expect(kept_in_all).toBeGreaterThan(0)
})
