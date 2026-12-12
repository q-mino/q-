// The Nostr client (WEB-33; Nostr's stage 1, part T3; ADP-1, ADP-4, PST-10,
// STK-3, SEA-10): the two transports between a phone and the Nostr relays of
// a mailbox, as the relay's HTTP client carries them to Cumino's (WEB-6),
// over NIP-01 with nostr-tools (decision 2 of the stage, A, 11 Dec 2026). A
// deposit is a **wrap**, a kind 1059 (NIP-59) whose content is the envelope
// as it is, named to the mailbox by its deposit address on Nostr (`p`),
// asked to be forgotten in seven days (NIP-40), signed by a **throwaway
// key**, one per attempt; a collect reads the wraps named to the mailbox,
// proving it with the mailbox's key on Nostr, which the safe signs with
// (NIP-42, SEA-10). It keeps the connections to the relays open, and
// nothing else; it tries nothing again (ADP-4): the post sends again
// (PST-6), the collector collects again (STK-3).
//
// The page's WebSocket is given (WEB-5), the device's clock, the time that
// passes (WEB-4) and the device's randomness, by which a wrap's time is moved
// back. nostr-tools and its noble are imported here and in no domain (the
// cruiser's `secp256k1-and-nostr-in-the-adapters`): `pure` (an event's id,
// its signature, its check) and `abstract-relay` (the connection to a
// relay, NIP-01 and NIP-42).

import type { ACollect, ADeposit, TheKeyOnNostr } from '@q-mino/adapters-common'
import { the_outcome_of_a_mailbox } from '@q-mino/adapters-common'
import { envelope } from '@q-mino/domains/desk/holder/_value.ts'
import type * as zz from '@q-mino/domains/library'
import type { Deposited, MailboxPort } from '@q-mino/domains/post/_dsl.ts'
import type * as post_value from '@q-mino/domains/post/_value.ts'
import { AbstractRelay, SendingOnClosedConnection } from 'nostr-tools/abstract-relay'
import {
  finalizeEvent,
  generateSecretKey,
  getEventHash,
  validateEvent,
  verifyEvent,
  type Event,
  type EventTemplate,
  type VerifiedEvent,
} from 'nostr-tools/pure'
import { base64url_of, bytes_of_base64url } from '../base64url/index.ts'
import type { CryptographicRandomness } from '../randomness/index.ts'
import type { TheRelayMet } from '../relay_client/index.ts'

/** What the client is given (WEB-5, WEB-4): the page's WebSocket, the device's clock, the time that passes, its randomness. */
export interface TheNostrWiring {
  readonly web_socket: typeof WebSocket
  readonly clock: zz.Clock
  readonly elapsed: zz.Elapsed
  readonly randomness: CryptographicRandomness
}

/** The kind of a wrap (NIP-59's gift wrap): the one kind of event the client deposits and collects. */
export const the_kind_of_a_wrap = 1059

/** A day, in the seconds of Nostr's times. */
const a_day = 24 * 60 * 60

/** How long a wrap asks to be kept (NIP-40): seven days from the true time, as Cumino's relay keeps a deposit (MBX-2). */
export const the_life_of_a_wrap = 7 * a_day

/** How far back a wrap's `created_at` is moved, at random: up to two days, as NIP-59 asks, so that it says nothing of when it was sent. */
export const the_most_a_wrap_is_moved_back = 2 * a_day

/**
 * The window of a collect: the wraps of the last nine days and an hour, as
 * long as a wrap lives (seven days, from a time moved back two days at
 * most), and an hour for the clocks that disagree. A collect is a snapshot
 * of what the relays keep, as Cumino's relay gives it (STK-3), so that the
 * collector's `forget` hands again every deposit kept (MSG-16).
 */
export const the_window_of_a_collect = the_life_of_a_wrap + the_most_a_wrap_is_moved_back + 60 * 60

/** The longest the client waits for a Nostr relay at a time: to open, to answer a deposit, a challenge, or a collect up to its end. */
export const the_longest_wait_for_a_nostr_relay = 30_000

/** How long a connection to a relay stays open with nothing asked on it: a minute, so that the collector's passes keep it. */
export const the_idle_time_of_a_connection = 60_000

/** A check of a wrap (NIP-01): its id the hash of its fields, its signature its key's over the id; nostr-tools' `verifyEvent`. */
export type ACheckOfAWrap = (wrap: Event) => boolean

/** A wrap whose check held, as it is remembered: its key, its signature, its time (forgotten once out of a collect's window). */
interface AWrapThatHeld {
  readonly pubkey: string
  readonly sig: string
  readonly created_at: number
}

/** The wraps checked once: whether a wrap holds; those older than a time forgotten. */
export interface TheWrapsCheckedOnce {
  readonly holds: (wrap: Event) => boolean
  readonly forgets_those_before: (since: number) => void
}

/**
 * The wraps checked once (WEB-33): a collect is a snapshot of what the
 * relays keep (STK-3), so each pass of the collector meets again every wrap
 * of the window, and a relay may send each twice. A wrap's signature is
 * checked the first time it comes (noble's Schnorr: milliseconds on a
 * phone, a wrap at a time); met again with the same id, key and signature,
 * it is checked by its id alone, the hash of its fields, which the
 * signature that held is over: it holds as it held, and a wrap whose
 * content changed under the same id does not. A wrap that did not hold is
 * not remembered: met again, it is checked again. Those older than a
 * collect's window are forgotten at each collect: no relay gives them any
 * more. [Q, C, 12 Dec 2026]
 */
export const the_wraps_checked_once = (check: ACheckOfAWrap = verifyEvent): TheWrapsCheckedOnce => {
  const held = new Map<string, AWrapThatHeld>()
  return {
    holds: (wrap) => {
      const remembered = held.get(wrap.id)
      // Data from outside: a field out of form is no wrap, and would make the hash throw.
      if (remembered?.pubkey === wrap.pubkey && remembered.sig === wrap.sig)
        return validateEvent(wrap) && getEventHash(wrap) === wrap.id
      if (!check(wrap)) return false
      held.set(wrap.id, { pubkey: wrap.pubkey, sig: wrap.sig, created_at: wrap.created_at })
      return true
    },
    forgets_those_before: (since) => {
      for (const [id, wrap] of held) if (wrap.created_at < since) held.delete(id)
    },
  }
}

/** The relays as the client last met them (UI-5's strip, relay by relay): by a relay's address, how it last met it. */
export interface TheNostrRelaysAsMet {
  readonly last: (relay: string) => TheRelayMet
  readonly when_it_changes: (tell: () => void) => () => void
}

/** The Nostr relays of a mailbox: their `wss` addresses, each once (a relay named twice is deposited on once). */
const the_nostr_relays_of = (relays: readonly post_value.relay_address[]): readonly string[] => [
  ...new Set(
    relays.flatMap((relay) => (typeof relay === 'string' ? [] : [relay.a_nostr_relay.address])),
  ),
]

/** Bytes in hexadecimal, as Nostr's wire writes keys, ids and signatures. */
const hex_of = (bytes: Uint8Array): string =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')

/** Hexadecimal's bytes (an event's id, from nostr-tools: lowercase, of even length). */
const bytes_of_hex = (hex: string): Uint8Array<ArrayBuffer> =>
  Uint8Array.from(hex.match(/[0-9a-f]{2}/g) ?? [], (pair) => Number.parseInt(pair, 16))

/** A value of the safe's, base64url, in Nostr's hexadecimal; a value out of form is a fault. */
const the_hex_of = (value: string, what: string): string => {
  const bytes = bytes_of_base64url(value)
  if (bytes === undefined) throw new Error(`${what} is not base64url`)
  return hex_of(bytes)
}

/** What came of a wait for a relay: what it gave, a fault it ended with, or nothing in the longest wait. */
export type Heard<value> =
  | { readonly heard: 'it'; readonly value: value }
  | { readonly heard: 'a_fault'; readonly fault: unknown }
  | { readonly heard: 'nothing' }

/** A fault's words: an `Error`'s message (nostr-tools rejects with the relay's reason as one). */
const the_words_of = (fault: unknown): string =>
  fault instanceof Error ? fault.message : typeof fault === 'string' ? fault : 'a fault'

/**
 * The words by which nostr-tools tells a deposit or a challenge unanswered:
 * its own wait over, the connection closed or failed. They are the pinned
 * version's (2.26.1): a version that changes them fails the client's tests.
 */
const the_library_s_no_answer = new Set([
  'publish timed out',
  'auth timed out',
  'relay connection closed',
  'relay connection closed by us',
  'relay connection failed',
  'relay connection timed out',
])

/** A relay's answer to a deposit, before a challenge is met: the post's words, or a challenge. */
export type AnAnswerToAWrap = Deposited | { readonly outcome: 'challenged' }

/**
 * A relay's answer to a wrap, in the post's words (NIP-01's `OK` and its
 * prefixes, PST-10): `OK true` kept; `duplicate:` kept already; a challenge
 * (`auth-required:`) met then; `rate-limited:` and `error:` unreachable, the
 * relay's own "try again later"; any other refusal (`blocked:`,
 * `restricted:`, `invalid:`, a wrap too large, `pow:`, `mute:`, none) refused
 * with the relay's words; no answer in the longest wait, or the connection
 * lost, unreachable. [Q, C, 11 Dec 2026]
 */
export const the_answer_to_a_wrap = (heard: Heard<string>): AnAnswerToAWrap => {
  if (heard.heard === 'it') return { outcome: 'kept' }
  if (heard.heard === 'nothing') return { outcome: 'unreachable' }
  if (heard.fault instanceof SendingOnClosedConnection) return { outcome: 'unreachable' }
  const why = the_words_of(heard.fault)
  if (the_library_s_no_answer.has(why)) return { outcome: 'unreachable' }
  if (why.startsWith('duplicate:')) return { outcome: 'kept_already' }
  if (why.startsWith('auth-required:')) return { outcome: 'challenged' }
  if (why.startsWith('rate-limited:') || why.startsWith('error:')) return { outcome: 'unreachable' }
  return { outcome: 'refused', why }
}

/** What a read of a mailbox at a relay came to: its wraps to the end; a challenge; the subscription closed by the relay; nothing heard. */
type ARead =
  | { readonly is: 'the_wraps'; readonly wraps: readonly Event[] }
  | { readonly is: 'challenged' }
  | { readonly is: 'closed'; readonly why: string }
  | { readonly is: 'unheard' }

/** A signer of the AUTH event of a challenge (NIP-42). */
type ASigner = (template: EventTemplate) => Promise<VerifiedEvent>

/** A connection's challenge: met by a signer, once the relay has sent it. */
interface AChallenge {
  readonly met_by: (signs: ASigner) => Promise<string>
}

/**
 * The challenge of a connection (NIP-42). nostr-tools meets the challenge
 * the moment the relay sends it, by the signer it is then given (`onauth`),
 * and a refusal that asks for it (`auth-required:`) may come before the
 * relay sends it: the signer is given when the refusal asks, and the
 * challenge met once both have come, within the longest wait. One challenge
 * per connection, as nostr-tools meets one.
 */
const a_challenge_on = (relay: AbstractRelay): AChallenge => {
  const signer = Promise.withResolvers<ASigner>()
  const come = Promise.withResolvers<undefined>()
  relay.onauth = async (template) => {
    come.resolve(undefined)
    return (await signer.promise)(template)
  }
  return {
    met_by: async (signs) => {
      signer.resolve(signs)
      await come.promise
      return relay.auth(signs)
    },
  }
}

/** A connection to a relay: open, or not, and why. */
type AConnection =
  | { readonly is: 'open'; readonly relay: AbstractRelay; readonly challenge: AChallenge }
  | { readonly is: 'not_open'; readonly why: string }

/**
 * The Nostr client (WEB-33): the post's mailbox port and the collector's
 * collect port over the Nostr relays of a mailbox, the relays as it last met
 * them, and its end, every connection closed.
 */
export const the_nostr_client = (
  wiring: TheNostrWiring,
): {
  readonly mailbox: MailboxPort
  readonly collect: ACollect
  readonly the_relays: TheNostrRelaysAsMet
  readonly closes: () => void
} => {
  const met_so_far = new Map<string, TheRelayMet>()
  const listening = new Set<() => void>()
  /** A meeting with a relay: kept, and told when it changes what she is shown. */
  const met = (relay: string, now: 'answered' | 'did_not_answer'): void => {
    if (met_so_far.get(relay) === now) return
    met_so_far.set(relay, now)
    for (const tell of listening) tell()
  }
  const the_relays: TheNostrRelaysAsMet = {
    last: (relay) => met_so_far.get(relay) ?? 'not_met_yet',
    when_it_changes: (tell) => {
      listening.add(tell)
      return () => {
        listening.delete(tell)
      }
    },
  }

  /** The wraps the collects met, each signature checked once (on every connection: the check is not a relay's). */
  const checked = the_wraps_checked_once()

  /** A wait for a relay, within the longest. */
  const within_the_wait = async <value>(waiting: Promise<value>): Promise<Heard<value>> =>
    Promise.race([
      waiting.then(
        (value): Heard<value> => ({ heard: 'it', value }),
        (fault: unknown): Heard<value> => ({ heard: 'a_fault', fault }),
      ),
      wiring
        .elapsed(the_longest_wait_for_a_nostr_relay)
        .then((): Heard<value> => ({ heard: 'nothing' })),
    ])

  /** The true time, in Nostr's seconds. */
  const now = (): number => Math.floor(Date.parse(wiring.clock.now()) / 1000)

  /** A number of seconds from 0 to `most`, at random (32 bits of the device's randomness: a bias below one in ten thousand). */
  const at_random_up_to = (most: number): number => {
    const bytes = wiring.randomness.getRandomValues(new Uint8Array(4))
    return new DataView(bytes.buffer).getUint32(0) % (most + 1)
  }

  /**
   * The connections kept, by what they are for: one per relay for the
   * deposits; one per relay for the collects of the mailboxes it does not
   * challenge; one per relay and mailbox for those it challenged. A
   * connection closed, by the relay or after its idle time, is dropped,
   * and opened again when asked for.
   */
  const connections = new Map<string, Promise<AConnection>>()

  /** The connection kept under a name, or one opened to the relay within the longest wait. */
  const the_connection = async (name: string, relay: string): Promise<AConnection> => {
    const kept = connections.get(name)
    if (kept !== undefined) {
      const connection = await kept
      if (connection.is === 'open' && connection.relay.connected) return connection
      if (connections.get(name) === kept) connections.delete(name)
    }
    const opening = (async (): Promise<AConnection> => {
      const connected = new AbstractRelay(relay, {
        verifyEvent: checked.holds,
        websocketImplementation: wiring.web_socket,
        idleTimeout: the_idle_time_of_a_connection,
      })
      connected.publishTimeout = the_longest_wait_for_a_nostr_relay
      connected.baseEoseTimeout = 2 * the_longest_wait_for_a_nostr_relay
      connected.onnotice = () => undefined
      const challenge = a_challenge_on(connected)
      const heard = await within_the_wait(
        connected.connect({ timeout: the_longest_wait_for_a_nostr_relay }),
      )
      if (heard.heard !== 'it') {
        connected.close()
        return {
          is: 'not_open',
          why: heard.heard === 'nothing' ? 'unheard' : the_words_of(heard.fault),
        }
      }
      return { is: 'open', relay: connected, challenge }
    })()
    connections.set(name, opening)
    const connection = await opening
    if (connection.is === 'open')
      connection.relay.onclose = () => {
        if (connections.get(name) === opening) connections.delete(name)
      }
    else if (connections.get(name) === opening) connections.delete(name)
    return connection
  }

  /** A wrap of an envelope to a mailbox's deposit address on Nostr (`p`, hexadecimal), signed by a throwaway key. */
  const a_wrap = (p: string, content: string): VerifiedEvent => {
    const true_time = now()
    return finalizeEvent(
      {
        kind: the_kind_of_a_wrap,
        created_at: true_time - at_random_up_to(the_most_a_wrap_is_moved_back),
        tags: [
          ['p', p],
          ['expiration', String(true_time + the_life_of_a_wrap)],
        ],
        content,
      },
      generateSecretKey(),
    )
  }

  /** A challenge met by a key: the AUTH event signed by it, sent, and the relay's answer within the longest wait. */
  const meets_the_challenge = (connection: AChallenge, signs: ASigner): Promise<Heard<string>> =>
    within_the_wait(connection.met_by(signs))

  /**
   * A wrap deposited at a relay (NIP-01's `EVENT`): its answer in the post's
   * words. A relay that challenges a deposit (auth.nostr1.com) is met with a
   * throwaway key of its own, drawn for that connection, which tells the
   * relay nothing (neither the wrap's key nor a mailbox's), then the wrap is
   * sent again; a second challenge is a refusal. A relay unheard in the
   * longest wait has its connection let go.
   */
  const deposited_at = async (relay: string, wrap: VerifiedEvent): Promise<Deposited> => {
    const connection = await the_connection(`deposit ${relay}`, relay)
    if (connection.is !== 'open') {
      met(relay, 'did_not_answer')
      return { outcome: 'unreachable' }
    }
    const sent = async (): Promise<AnAnswerToAWrap> => {
      const heard = await within_the_wait(connection.relay.publish(wrap))
      if (heard.heard === 'nothing') connection.relay.close()
      return the_answer_to_a_wrap(heard)
    }
    const first = await sent()
    let answer = first
    if (first.outcome === 'challenged') {
      const throwaway = generateSecretKey()
      const heard = await meets_the_challenge(connection.challenge, (template) =>
        Promise.resolve(finalizeEvent(template, throwaway)),
      )
      if (heard.heard === 'nothing') connection.relay.close()
      answer =
        heard.heard === 'it'
          ? await sent()
          : heard.heard === 'nothing'
            ? { outcome: 'unreachable' }
            : { outcome: 'refused', why: `the challenge: ${the_words_of(heard.fault)}` }
    }
    const told: Deposited =
      answer.outcome === 'challenged'
        ? { outcome: 'refused', why: 'auth-required: after the challenge was met' }
        : answer
    met(relay, told.outcome === 'unreachable' ? 'did_not_answer' : 'answered')
    return told
  }

  /**
   * The wraps a relay keeps for a mailbox (NIP-01's `REQ`), to the end of
   * what it keeps (`EOSE`), the subscription closed then (`CLOSE`); a
   * challenge, the subscription closed by the relay, or nothing heard in
   * the longest wait, which lets the connection go.
   */
  const read_at = (connection: AbstractRelay, p: string): Promise<ARead> =>
    new Promise<ARead>((resolve) => {
      const wraps: Event[] = []
      let over = false
      const ends = (read: ARead): void => {
        if (over) return
        over = true
        resolve(read)
      }
      const subscription = connection.subscribe(
        [{ kinds: [the_kind_of_a_wrap], '#p': [p], since: now() - the_window_of_a_collect }],
        {
          onevent: (wrap) => {
            wraps.push(wrap)
          },
          oneose: () => {
            ends({ is: 'the_wraps', wraps })
            subscription.close()
          },
          onclose: (why) => {
            ends(why.startsWith('auth-required:') ? { is: 'challenged' } : { is: 'closed', why })
          },
        },
      )
      void wiring.elapsed(the_longest_wait_for_a_nostr_relay).then(() => {
        if (over) return
        ends({ is: 'unheard' })
        // The library's own wait for the end cleared, then the connection let go.
        subscription.receivedEose()
        connection.close()
      })
    })

  /**
   * The AUTH event of a challenge signed by a mailbox's key on Nostr (NIP-42,
   * SEA-10): its id computed here, signed by the safe as a digest, checked
   * here before it is sent; the safe gives the key to no one (V5).
   */
  const signed_by_the_mailbox =
    (key: TheKeyOnNostr, p: string) =>
    async (template: EventTemplate): Promise<VerifiedEvent> => {
      const unsigned = { ...template, pubkey: p }
      const id = getEventHash(unsigned)
      const signature = await key.signs(base64url_of(bytes_of_hex(id)))
      const event: Event = { ...unsigned, id, sig: the_hex_of(signature, "the safe's signature") }
      if (!verifyEvent(event)) throw new Error(`the safe's signature does not hold for ${p}`)
      return event
    }

  /** The relays and mailboxes that challenged a collect: each read from then on a connection of its own. */
  const challenged = new Set<string>()

  /** What a collect at a relay read on a connection, or the connection not open. */
  type AReadOn = ARead | { readonly is: 'not_open'; readonly why: string }

  /**
   * A mailbox's wraps at a relay. A relay that challenges a collect
   * (auth.nostr1.com: its wraps only to the `p` proven) is read on a
   * connection of the mailbox's own, which meets the challenge with the
   * mailbox's key on Nostr: nostr-tools meets one challenge per connection,
   * and a relay shown two mailboxes proven on one connection would know them
   * one node's (its IP tells it anyway: a flaw declared, § 9 V22). A relay
   * that does not challenge reads every mailbox on one connection.
   */
  const collected_at = async (
    relay: string,
    p: string,
    key: TheKeyOnNostr,
  ): Promise<readonly Event[]> => {
    const own = `collect ${relay} ${p}`
    const read_on = async (name: string): Promise<AReadOn> => {
      const connection = await the_connection(name, relay)
      return connection.is === 'open' ? read_at(connection.relay, p) : connection
    }
    let read = await read_on(challenged.has(own) ? own : `collect ${relay}`)
    if (read.is === 'challenged' && !challenged.has(own)) {
      challenged.add(own)
      read = await read_on(own)
    }
    if (read.is === 'challenged') {
      const connection = await the_connection(own, relay)
      if (connection.is !== 'open') read = connection
      else {
        const heard = await meets_the_challenge(connection.challenge, signed_by_the_mailbox(key, p))
        if (heard.heard === 'nothing') connection.relay.close()
        read =
          heard.heard === 'it'
            ? await read_at(connection.relay, p)
            : heard.heard === 'nothing'
              ? { is: 'unheard' }
              : { is: 'closed', why: `the challenge: ${the_words_of(heard.fault)}` }
      }
    }
    met(relay, read.is === 'unheard' || read.is === 'not_open' ? 'did_not_answer' : 'answered')
    if (read.is === 'the_wraps') return read.wraps
    const why =
      read.is === 'challenged' ? 'challenged again' : read.is === 'unheard' ? 'unheard' : read.why
    throw new Error(`the collect at ${relay} for ${p}: ${why}`)
  }

  const mailbox: MailboxPort = {
    deposit: async (deposit) => {
      const relays = the_nostr_relays_of(deposit.relays)
      const at = deposit.deposit_address
      if (deposit.nostr_deposit_address === undefined)
        throw new Error(`the mailbox at ${at} has no deposit address on Nostr`)
      const wrap = a_wrap(
        the_hex_of(deposit.nostr_deposit_address, 'the deposit address on Nostr'),
        deposit.envelope,
      )
      const [first, ...others] = await Promise.all(relays.map((relay) => deposited_at(relay, wrap)))
      if (first === undefined) throw new Error(`the mailbox at ${at} has no Nostr relay`)
      return the_outcome_of_a_mailbox(first, ...others)
    },
  }

  const collect: ACollect = async (mailbox_to_collect) => {
    const relays = the_nostr_relays_of(mailbox_to_collect.relays)
    const at = mailbox_to_collect.deposit_address
    const key = mailbox_to_collect.key_on_nostr
    if (relays.length === 0) throw new Error(`the mailbox at ${at} has no Nostr relay`)
    if (key === undefined) throw new Error(`the mailbox at ${at} has no key on Nostr`)
    const p = the_hex_of(key.nostr_deposit_address, 'the deposit address on Nostr')
    checked.forgets_those_before(now() - the_window_of_a_collect)
    const settled = await Promise.allSettled(relays.map((relay) => collected_at(relay, p, key)))
    const answered = settled.flatMap((one) => (one.status === 'fulfilled' ? [one.value] : []))
    const failed = settled.find((one) => one.status === 'rejected')
    if (answered.length === 0 && failed !== undefined) {
      const fault: unknown = failed.reason
      throw fault
    }
    const seen = new Set<string>()
    const deposits: ADeposit[] = []
    for (const wrap of answered.flat()) {
      if (seen.has(wrap.id)) continue
      seen.add(wrap.id)
      // A wrap whose content is no envelope (anyone may name the mailbox's `p`): no deposit of Cumino's.
      const parsed = envelope.safeParse(wrap.content)
      if (parsed.success) deposits.push({ deposit_id: wrap.id, envelope: parsed.data })
    }
    return deposits
  }

  return {
    mailbox,
    collect,
    the_relays,
    closes: () => {
      for (const kept of connections.values())
        void kept.then((connection) => {
          if (connection.is === 'open') connection.relay.close()
        })
      connections.clear()
    },
  }
}
