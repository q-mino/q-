// A network of Nostr relays in memory (Nostr's stage 1, part T3; TST-4,
// ADP-5), for the Nostr client's tests and the stack's stories over Nostr
// (WEB-33, STK-7): each relay keeps the events deposited on it and answers
// NIP-01's `EVENT`, `REQ`, `CLOSE` and NIP-42's `AUTH` as the relays met on
// 11 Dec 2026 do (Alessandro's notes, `cumino-e-nostr` § 10): a relay open to
// anyone (nos.lol), one that challenges a deposit and gives a mailbox's
// wraps only to its key proven (auth.nostr1.com), one that refuses the
// events over a size (primal's 32 KiB). Its faults are injected by the
// test: a relay silent, one that closes a connection on a message, one that
// sends each event twice, one that loses the deposits it answers kept, one
// that refuses with a reason. The network gives the client its WebSocket
// (`typeof WebSocket`), whose sockets reach the relay of their address, the
// messages carried on the next turn of the event loop, as a network would.

import { verifyEvent, type NostrEvent } from 'nostr-tools/pure'
import * as z from 'zod'

/** How a relay of the network behaves: as one met on 11 Dec 2026, or with a fault injected. */
export interface ARelaysWays {
  /** It challenges a deposit (NIP-42), and takes it once a key, any key, met the challenge. */
  readonly challenges_a_deposit?: boolean
  /** It challenges a collect, and gives the wraps named to a key only to that key proven on the connection. */
  readonly challenges_a_collect?: boolean
  /** It sends its challenge when a connection opens, as strfry does; or only with a `CLOSED`/`OK` that asks for it. */
  readonly challenges_at_once?: boolean
  /** The longest event it takes, its JSON's length; a longer one is `invalid: event too large`. */
  readonly the_longest_event?: number
  /** It answers nothing, ever: a connection opens and hears nothing. */
  readonly silent?: boolean
  /** It refuses every connection. */
  readonly unreachable?: boolean
  /** It answers each `EVENT` with `OK false` and these words. */
  readonly refuses_with?: string
  /** It closes the connection when a message of this kind comes. */
  readonly closes_on?: 'EVENT' | 'REQ' | 'AUTH'
  /** It sends each event of a collect twice. */
  readonly doubles?: boolean
  /** It answers kept every deposit, and keeps one in so many (2: every other one lost). */
  readonly keeps_one_in?: number
  /** It forgets a wrap at its `expiration` (strfry does; memlay does not). */
  readonly honours_expiration?: boolean
}

/** A relay of the network, as a test reads it: what it keeps and what it was asked. */
export interface ANostrRelay {
  readonly address: string
  readonly ways: ARelaysWays
  /** The events it keeps, in the order they came. */
  readonly kept: () => readonly NostrEvent[]
  /** Puts an event in it, as another depositor would. */
  readonly keeps: (event: NostrEvent) => void
  /** Every message a client sent it, parsed, in order, with its connection's number. */
  readonly heard: () => readonly { readonly connection: number; readonly message: unknown }[]
  /** The connections opened to it, so far. */
  readonly connections_opened: () => number
  /** The keys proven on each connection, by its number. */
  readonly proven: () => ReadonlyMap<number, readonly string[]>
  /** Closes every connection open to it, as a relay restarted. */
  readonly drops_its_connections: () => void
}

/** The network: its relays by address, and the WebSocket the client is given. */
export interface ANostrNetwork {
  readonly relay: (address: string, ways?: ARelaysWays) => ANostrRelay
  readonly web_socket: typeof WebSocket
  /** The connections still open, over every relay. */
  readonly open: () => number
}

/** A JSON array's text, or nothing. */
const the_array_of = (text: string): readonly unknown[] | undefined => {
  try {
    const parsed: unknown = JSON.parse(text)
    return Array.isArray(parsed) ? parsed : undefined
  } catch {
    return undefined
  }
}

/** An event of the wire, as the relay reads one: the fields NIP-01 names. */
const an_event = z.object({
  id: z.string(),
  pubkey: z.string(),
  created_at: z.number(),
  kind: z.number(),
  tags: z.array(z.array(z.string())),
  content: z.string(),
  sig: z.string(),
})

/** A filter of a `REQ`, as the relay reads one: kinds, `#p`, since. */
const a_filter = z.object({
  kinds: z.array(z.number()).optional(),
  '#p': z.array(z.string()).optional(),
  since: z.number().optional(),
})
type AFilter = z.output<typeof a_filter>

/** Whether an event meets a filter (NIP-01). */
const meets = (filter: AFilter, event: NostrEvent): boolean =>
  (filter.kinds === undefined || filter.kinds.includes(event.kind)) &&
  (filter['#p'] === undefined ||
    event.tags.some(
      ([name, value]) => name === 'p' && filter['#p']?.includes(value ?? '') === true,
    )) &&
  (filter.since === undefined || event.created_at >= filter.since)

/** An event's tag's value. */
const the_tag = (event: NostrEvent, name: string): string | undefined =>
  event.tags.find(([each]) => each === name)?.[1]

/**
 * A network of Nostr relays in memory, its time the given clock's (an
 * event's `expiration` read against it), each relay made with its ways the
 * first time its address is asked for.
 */
export const a_nostr_network = (
  now: () => number = () => Math.floor(Date.now() / 1000),
): ANostrNetwork => {
  const relays = new Map<
    string,
    ANostrRelay & { readonly connects: (socket: ASocketsEnd) => void }
  >()
  let open = 0

  /** The relay's end of a socket: what it sends, and how it closes it. */
  interface ASocketsEnd {
    readonly sends: (message: readonly unknown[]) => void
    readonly closes: () => void
    readonly hears: (listener: (text: string) => void) => void
    readonly number: number
  }

  const relay = (address: string, ways: ARelaysWays = {}): ANostrRelay => {
    const known = relays.get(address)
    if (known !== undefined) return known
    const kept: NostrEvent[] = []
    const heard: { connection: number; message: unknown }[] = []
    const proven = new Map<number, string[]>()
    const ends = new Set<ASocketsEnd>()
    let deposits = 0
    let opened = 0
    const alive = (event: NostrEvent): boolean => {
      if (ways.honours_expiration !== true) return true
      const expiration = Number(the_tag(event, 'expiration') ?? Infinity)
      return expiration > now()
    }
    const connects = (end: ASocketsEnd): void => {
      opened += 1
      ends.add(end)
      const challenge = `challenge-${String(end.number)}`
      const keys: string[] = []
      proven.set(end.number, keys)
      const challenges = (): void => {
        end.sends(['AUTH', challenge])
      }
      if (
        ways.challenges_at_once === true &&
        (ways.challenges_a_deposit === true || ways.challenges_a_collect === true)
      )
        challenges()
      end.hears((text) => {
        const message = the_array_of(text)
        heard.push({ connection: end.number, message })
        if (ways.silent === true || message === undefined) return
        const [verb] = message
        if (verb === ways.closes_on) {
          ends.delete(end)
          end.closes()
          return
        }
        if (verb === 'EVENT') {
          const parsed = an_event.safeParse(message[1])
          if (!parsed.success) return
          const event = parsed.data
          if (ways.challenges_a_deposit === true && keys.length === 0) {
            end.sends([
              'OK',
              event.id,
              false,
              'auth-required: we only accept events from authenticated users',
            ])
            if (ways.challenges_at_once !== true) challenges()
            return
          }
          if (ways.refuses_with !== undefined) {
            end.sends(['OK', event.id, false, ways.refuses_with])
            return
          }
          if (
            ways.the_longest_event !== undefined &&
            JSON.stringify(event).length > ways.the_longest_event
          ) {
            end.sends(['OK', event.id, false, 'invalid: event too large'])
            return
          }
          if (!verifyEvent({ ...event })) {
            end.sends(['OK', event.id, false, 'invalid: bad signature'])
            return
          }
          if (kept.some((each) => each.id === event.id)) {
            end.sends(['OK', event.id, false, 'duplicate: have this event'])
            return
          }
          deposits += 1
          if (
            ways.keeps_one_in === undefined ||
            deposits % ways.keeps_one_in === 1 % ways.keeps_one_in
          )
            kept.push(event)
          end.sends(['OK', event.id, true, ''])
          return
        }
        if (verb === 'REQ') {
          const id = String(message[1])
          const filters = message.slice(2).map((each) => a_filter.safeParse(each).data ?? {})
          const named = filters.flatMap((filter) => filter['#p'] ?? [])
          if (ways.challenges_a_collect === true && !named.every((p) => keys.includes(p))) {
            end.sends([
              'CLOSED',
              id,
              'auth-required: this relay only serves its wraps to their recipient',
            ])
            if (ways.challenges_at_once !== true) challenges()
            return
          }
          const found = kept.filter(
            (event) => alive(event) && filters.some((filter) => meets(filter, event)),
          )
          for (const event of found) {
            end.sends(['EVENT', id, event])
            if (ways.doubles === true) end.sends(['EVENT', id, event])
          }
          end.sends(['EOSE', id])
          return
        }
        if (verb === 'AUTH') {
          const parsed = an_event.safeParse(message[1])
          if (!parsed.success) return
          const event = parsed.data
          const holds =
            event.kind === 22242 &&
            the_tag(event, 'challenge') === challenge &&
            the_tag(event, 'relay') !== undefined &&
            verifyEvent({ ...event })
          if (holds) keys.push(event.pubkey)
          end.sends(
            holds
              ? ['OK', event.id, true, '']
              : ['OK', event.id, false, 'auth-required: the challenge does not hold'],
          )
          return
        }
      })
    }
    const made = {
      address,
      ways,
      kept: () => kept.filter(alive),
      keeps: (event: NostrEvent) => {
        kept.push(event)
      },
      heard: () => heard,
      connections_opened: () => opened,
      proven: () => proven,
      drops_its_connections: () => {
        for (const end of ends) end.closes()
        ends.clear()
      },
      connects,
    }
    relays.set(address, made)
    return made
  }

  let numbers = 0

  /** The client's WebSocket: a socket of the network, to the relay of its address (WHATWG's, by the parts nostr-tools uses). */
  class ASocket extends EventTarget implements WebSocket {
    static readonly CONNECTING = 0
    static readonly OPEN = 1
    static readonly CLOSING = 2
    static readonly CLOSED = 3
    readonly CONNECTING = 0
    readonly OPEN = 1
    readonly CLOSING = 2
    readonly CLOSED = 3
    binaryType: BinaryType = 'blob'
    readonly bufferedAmount = 0
    readonly extensions = ''
    readonly protocol = ''
    readonly url: string
    readyState: 0 | 1 | 2 | 3 = ASocket.CONNECTING
    onclose: ((this: WebSocket, ev: CloseEvent) => unknown) | null = null
    onerror: ((this: WebSocket, ev: Event) => unknown) | null = null
    onmessage: ((this: WebSocket, ev: MessageEvent) => unknown) | null = null
    onopen: ((this: WebSocket, ev: Event) => unknown) | null = null
    private listener: ((text: string) => void) | undefined = undefined

    constructor(url: string | URL) {
      super()
      this.url = String(url)
      const address = this.url.replace(/\/$/, '')
      const the_relay = relays.get(address) ?? relays.get(this.url) ?? relay(address)
      const number = (numbers += 1)
      setTimeout(() => {
        if (the_relay.ways.unreachable === true) {
          this.readyState = ASocket.CLOSED
          this.onerror?.call(this, new Event('error'))
          return
        }
        this.readyState = ASocket.OPEN
        open += 1
        relays.get(the_relay.address)?.connects({
          number,
          sends: (message) => {
            setTimeout(() => {
              if (this.readyState !== ASocket.OPEN) return
              this.onmessage?.call(
                this,
                new MessageEvent('message', { data: JSON.stringify(message) }),
              )
            }, 0)
          },
          closes: () => {
            setTimeout(() => {
              this.ends()
            }, 0)
          },
          hears: (listener) => {
            this.listener = listener
          },
        })
        this.onopen?.call(this, new Event('open'))
      }, 0)
    }

    /** The socket closed, by either end: told once. */
    private ends(): void {
      if (this.readyState === ASocket.CLOSED) return
      if (this.readyState === ASocket.OPEN) open -= 1
      this.readyState = ASocket.CLOSED
      this.onclose?.call(this, new CloseEvent('close'))
    }

    send(data: string | ArrayBufferLike | Blob | ArrayBufferView): void {
      // WHATWG's: a socket still connecting throws; one closing or closed drops what it is sent.
      if (this.readyState === ASocket.CONNECTING) throw new Error('the socket is not open yet')
      if (this.readyState !== ASocket.OPEN) return
      const text = typeof data === 'string' ? data : ''
      const listener = this.listener
      setTimeout(() => {
        listener?.(text)
      }, 0)
    }

    close(): void {
      this.ends()
    }
  }

  return { relay, web_socket: ASocket, open: () => open }
}
