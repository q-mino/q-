import {
  libsodium_primitives,
  the_reads_of_self,
  the_transports_by_relay,
} from '@q-mino/adapters-common'
import {
  ask_to_keep_the_storage,
  delete_the_node_s_database,
  her_node_over,
  ids_drawn_at_random,
  the_node_s_storage,
  the_device_s_network,
  the_nostr_client,
  the_relay_s_http_transports,
  type AFetch,
  type ANavigatorOnLine,
  type AStorageManager,
  type AWindowOfTheNetwork,
  type CryptographicRandomness,
  type HerNode,
  type TheBrowsersStorage,
  type TheStorage,
} from '@q-mino/adapters-web'
import { ARecordOutOfItsForm } from '@q-mino/adapters-common'
import type * as zz from '@q-mino/domains/library'
import type { MailboxPort } from '@q-mino/domains/post/_dsl.ts'
import type { ACompositionFault } from '@q-mino/adapters-common'
import {
  phone,
  TheExtensionsDoNotCompose,
  type APhonesPartitions,
  type Phone,
  type PhoneWorld,
} from '@q-mino/memory'
import { a_phone_s_storage, the_kernel_s_domains } from './storage.ts'
import type { AnExtensionCarried } from '../the_parts.ts'

export type { AnExtensionCarried }

// The PWA's composition root at its start (CFG-1, CFG-2, DOM-9; step 25,
// PWA-1, PWA-2): the node opened in this tab, as its writer or not (WEB-10);
// the storage asked to be kept (WEB-11); the phone composed over the
// browser's storage and transports, and the extensions it carries,
// integrated (STK-1, the one wiring of a phone; EXT-13), which checks every component at its wiring and every extension's
// manifest (CFG-2, EXT-4) before any consumer runs and before the screens
// ask anything; then its consumers started, and her node as the screens see
// it (WEB-19). Each outcome is a case of the start, never an exception: a
// composition fault tells why the node does not start (F6), a record out of
// its form as the data of an older test release (WEB-8), which she can
// clear on the test channel (the node's database deleted). The browser's
// objects are given (WEB-5).

/** The browser's objects the start takes (WEB-5). */
export interface TheBrowser extends TheBrowsersStorage {
  readonly storage: AStorageManager | undefined
  readonly fetch: AFetch
  /** The page's `WebSocket`, for the Nostr relays (WEB-33). */
  readonly web_socket: typeof WebSocket
  readonly crypto: CryptographicRandomness
  /** The page's `navigator` and `window`, for the device's network (WEB-4, UI-5). */
  readonly network: { readonly navigator: ANavigatorOnLine; readonly window: AWindowOfTheNetwork }
}

/** The release's configuration (PWA-2): the node's database, its relays, the page of its links, the extensions it carries, the size of a partition. */
export interface TheConfiguration {
  readonly name: string
  /** The Cumino relay of the release (REL-8): the screens' (1c, UI-5's strip). */
  readonly relay: string
  /** The Nostr relays of the release (REL-8), declared beside it by the bonds made since. */
  readonly nostr_relays: readonly string[]
  /** Whether the bonds made declare the Cumino relay too, or the Nostr relays alone (the round on Nostr). */
  readonly declares: 'the_relay_and_the_nostr_relays' | 'the_nostr_relays_alone'
  readonly page: string
  readonly extensions: readonly AnExtensionCarried[]
  readonly characters: number
}

/** The device's clock and the time that passes (WEB-4), given. */
export interface TheDevicesTime {
  readonly clock: zz.Clock
  readonly elapsed: zz.Elapsed
}

/** Why a node running stopped running (WEB-10): another tab took the writer, or a newer release closed the database. */
export type WhyItStopped = 'used_elsewhere' | 'closed_for_a_new_release'

/** A node running in this tab: her node for the screens, what the browser said of the storage, the node stopped, and when it stops by itself. */
export interface ANodeRunning {
  readonly her: HerNode
  readonly the_storage: TheStorage
  readonly stops: () => Promise<void>
  readonly stopped: Promise<WhyItStopped>
}

/**
 * Why the node does not start (PWA-2, PWA-5): an extension the app carries
 * does not compose, each fault by its extension's name and its case, told
 * in her words; a record the node keeps is out of its form, the data of an
 * older test release (WEB-8); or another fault. The message, whole, under
 * "Perché".
 */
export type WhyItDoesNotStart =
  | {
      readonly why: 'an_extension_does_not_compose'
      readonly faults: readonly {
        readonly extension: string
        readonly fault: ACompositionFault['fault']
      }[]
      readonly message: string
    }
  | { readonly why: 'the_data_of_an_older_test_release'; readonly message: string }
  | { readonly why: 'a_fault'; readonly message: string }

/** How the start went (PWA-2): another tab writes the node; the node does not start, and why; it runs. */
export type TheStart =
  | { readonly start: 'another_tab' }
  | { readonly start: 'it_does_not_start'; readonly why: WhyItDoesNotStart }
  | { readonly start: 'running'; readonly node: ANodeRunning }

/** How a tab asks to write the node (WEB-10): if no tab writes it, or taking it ("usa qui"). */
export type HowItAsks = 'if_no_tab_is' | 'use_here'

/**
 * The relays the node's tickets declare (BND-4, REL-8; Nostr's stage 1,
 * decision 4 (a)): the Cumino relay of the release and its Nostr relays, so
 * that a bond is reached on any of them; or its Nostr relays alone, for
 * the round on Nostr. A bond keeps the relays it declared: nothing moves a
 * mailbox. [Q, C, 12 Dec 2026]
 */
export const the_relays_declared = (
  configuration: Pick<TheConfiguration, 'relay' | 'nostr_relays' | 'declares'>,
): PhoneWorld['relays'] => [
  ...(configuration.declares === 'the_nostr_relays_alone'
    ? []
    : [{ a_cumino_relay: { address: configuration.relay } }]),
  ...configuration.nostr_relays.map((address) => ({ a_nostr_relay: { address } })),
]

/** How often the collector passes while the app is open (STK-3, PWA-2): no push in stage 1, so the phone collects while it is open. */
export const a_collect_every = 5_000

const why_of = (fault: unknown): string => (fault instanceof Error ? fault.message : String(fault))

/** A fault of the start, by its case (PWA-2): a composition's, a record out of its form (WEB-8), another. */
export const why_it_does_not_start = (fault: unknown): WhyItDoesNotStart =>
  fault instanceof TheExtensionsDoNotCompose
    ? {
        why: 'an_extension_does_not_compose',
        faults: fault.extensions.flatMap((each) =>
          each.faults.map((one) => ({ extension: each.name, fault: one.fault })),
        ),
        message: fault.message,
      }
    : fault instanceof ARecordOutOfItsForm
      ? { why: 'the_data_of_an_older_test_release', message: fault.message }
      : { why: 'a_fault', message: why_of(fault) }

/**
 * The data of an older test release cleared (WEB-8): the node's database
 * deleted, every store in it. Called once the node has stopped here (its
 * writer let go, its database closed); the app is then opened again.
 */
export const the_data_cleared =
  (browser: Pick<TheBrowser, 'indexed_db'>, configuration: Pick<TheConfiguration, 'name'>) =>
  (): Promise<void> =>
    delete_the_node_s_database(browser.indexed_db)(configuration.name)

/** A consumer the node runs, stopped at its end: a fall it met is told by its stop, borne here (the node stops anyway). */
interface Running {
  readonly stop: () => Promise<void>
}

const stopped = async (running: Running): Promise<void> => {
  try {
    await running.stop()
  } catch {
    // A consumer fell before it was stopped: what it held stays in the storage (DOM-14).
  }
}

/**
 * The node's consumers while it runs (DOM-14, DOM-16, EXT-15, STK-3): every
 * executor and every reaction, the app (`user`'s executor), the extensions
 * following the office, and the collector at its pace. The post's executor
 * stops at a deposit's abort (PST-10: the effect unadvanced); it is started
 * again at the collector's next pass, as the stack's phone does.
 */
const the_node_runs = (
  node: Phone<APhonesPartitions>,
  time: TheDevicesTime,
  aborted: () => boolean,
) => {
  const the_others: Running[] = [
    ...Object.values(node.the_reactions).map((start) => start()),
    ...Object.entries(node.the_executors)
      .filter(([effect]) => effect !== 'post/requests')
      .map(([, start]) => start()),
    node.the_extensions_follow_the_office(),
    node.the_app(),
  ]
  let the_post: Running = node.the_executors['post/requests']()
  let on = true
  // The pause between two passes, cut short when the node stops.
  let wakes = (): void => undefined
  const stopping = new Promise<void>((resolve) => {
    wakes = resolve
  })
  const a_pause = (): Promise<void> => Promise.race([time.elapsed(a_collect_every), stopping])
  const passes = async (): Promise<void> => {
    while (on) {
      if (aborted()) {
        await stopped(the_post)
        the_post = node.the_executors['post/requests']()
      }
      try {
        await node.collects()
      } catch {
        // A mailbox not collected is left for the next pass (STK-3).
      }
      await a_pause()
    }
  }
  const passing = passes()
  return async (): Promise<void> => {
    on = false
    wakes()
    for (const each of [...the_others].reverse()) await stopped(each)
    await stopped(the_post)
    for (const extension of node.extensions()) await extension.hosted.unload()
    await passing
  }
}

/** The post's mailbox port, which says whether a deposit aborted since it was last asked (PST-10). */
const told_when_it_aborts = (mailbox: MailboxPort) => {
  let aborted = false
  return {
    mailbox: {
      deposit: async (deposit) => {
        try {
          return await mailbox.deposit(deposit)
        } catch (fault) {
          aborted = true
          throw fault
        }
      },
    } satisfies MailboxPort,
    aborted: (): boolean => {
      const was = aborted
      aborted = false
      return was
    },
  }
}

/** The node's start in this tab (PWA-2). */
export const the_start =
  (browser: TheBrowser, configuration: TheConfiguration, time: TheDevicesTime) =>
  async (how: HowItAsks): Promise<TheStart> => {
    const opened = await the_node_s_storage(browser)(
      {
        name: configuration.name,
        paths: the_kernel_s_domains,
        extensions: configuration.extensions.flatMap((each) => the_name_of(each.manifest)),
        characters: configuration.characters,
      },
      how,
    )
    if (opened.writer === 'another_tab') {
      opened.closes()
      return { start: 'another_tab' }
    }
    const the_storage = await ask_to_keep_the_storage(browser.storage)
    // Each relay by the transport of its case (STK-7): Cumino's over HTTP
    // (WEB-6), Nostr's over their WebSockets (WEB-33), whose connections are
    // closed when the node stops.
    const of_cumino = the_relay_s_http_transports({
      fetch: browser.fetch,
      elapsed: time.elapsed,
    })
    const of_nostr = the_nostr_client({
      web_socket: browser.web_socket,
      clock: time.clock,
      elapsed: time.elapsed,
      randomness: browser.crypto,
    })
    const transports = the_transports_by_relay({ of_cumino, of_nostr, elapsed: time.elapsed })
    const post = told_when_it_aborts(transports.mailbox)
    const world: PhoneWorld = {
      clock: time.clock,
      elapsed: time.elapsed,
      primitives: await libsodium_primitives(),
      mailbox: post.mailbox,
      collect: transports.collect,
      extensions: configuration.extensions,
      relays: the_relays_declared(configuration),
    }
    let node: Phone<APhonesPartitions>
    try {
      node = await phone(a_phone_s_storage(opened))(world)
    } catch (fault) {
      // A composition fault (CFG-2, EXT-4): the node does not start, and lets the writer go.
      of_nostr.closes()
      opened.let_go()
      opened.connection.close()
      return { start: 'it_does_not_start', why: why_it_does_not_start(fault) }
    }
    const stops_running = the_node_runs(node, time, post.aborted)
    const draws_an_id = ids_drawn_at_random(browser.crypto)
    const her = her_node_over({
      clock: time.clock,
      draws_an_id,
      user: node.user,
      self: the_reads_of_self({
        clock: time.clock,
        self: (context, request) => node.personas().self(context, request),
      }),
      the_ticket_shown: node.the_ticket_shown,
      the_page: configuration.page,
      the_extensions_installed: () => node.extensions().map((each) => each.name),
      the_news: {
        held: async () => ({
          entries: await opened.held(),
          parts: await opened.held_parts(),
          notices: node.notices,
        }),
        traced: () => node.traced,
        tree_traced: () => node.tree_traced,
        when_written: node.when_written,
      },
      the_log: node.log,
      the_parts: {
        on_self: (extension) => node.the_extension(extension)?.on_self,
        traces: (entry) => {
          node.trace(entry)
        },
      },
      // The relays of the configuration, as the server's screen tells them, and how the clients last met them (UI-5).
      the_relay: { address: configuration.relay, as_met: of_cumino.the_relay },
      the_nostr_relays: { addresses: configuration.nostr_relays, as_met: of_nostr.the_relays },
      // The device's network, which tells no network apart from a relay silent (UI-5's strip).
      the_network: the_device_s_network(browser.network),
    })
    let the_end: Promise<void> | undefined = undefined
    const stops = (): Promise<void> => {
      the_end ??= (async () => {
        await stops_running()
        of_nostr.closes()
        opened.let_go()
        opened.connection.close()
      })()
      return the_end
    }
    const stopped_by_itself = Promise.race([
      opened.lost.then(() => 'used_elsewhere' as const),
      opened.closed.then(() => 'closed_for_a_new_release' as const),
    ]).then(async (why) => {
      await stops()
      return why
    })
    return { start: 'running', node: { her, the_storage, stops, stopped: stopped_by_itself } }
  }

/** An extension's name, as its manifest names it, for its partition's store (WEB-12); one with no name has none, and its composition tells the fault. */
const the_name_of = (manifest: unknown): readonly string[] =>
  typeof manifest === 'object' &&
  manifest !== null &&
  'name' in manifest &&
  typeof manifest.name === 'string'
    ? [manifest.name]
    : []
