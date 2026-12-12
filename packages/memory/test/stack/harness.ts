// The harness of the stack's scenarios (TST-1, TST-2, TST-3, TST-4, CFG-3;
// step 17; `README.md` here): the `memory` stack (`src/stack/`), one relay
// and the phones of a story over it, each phone the composition root of
// `src/phone/` over a cell of its own, with ping pong preinstalled (PNG-1).
// The suite is parametrized by a factory (TST-1): the phones' primitives,
// and the relay of a story, made in the story's world, with the phones'
// transports to it, which an adapter's step puts its own in place of (20:
// the relay's HTTP client to the relay served, WEB-7; 21, 25: the phone's).
// The faults of the mailbox are injected (TST-4) by decorators of the
// transports (ADP-5), under a plan: none, or a deterministic lossy schedule
// per phone.
//
// A phone is on or off. On, her app is open (`the_app`), the kernel's
// executors and the reactions run, the extensions follow the office; off,
// they are stopped, its extensions unloaded, and it collects nothing. The
// story's clock is the phones' and the relay's: moved (`at`), it ends every
// wait asked for. `settles` is the time a story lets pass without moving
// the clock: rounds of the executors' pauses over (a transient delivery
// tried again, DOM-14), a fallen executor started again (an abort, PST-10),
// every phone on collecting once, then the event loop quiet; over when two
// rounds in a row change nothing the ports show, at most 60 rounds. Every
// wait is bounded and turns on real timers (A, 20 Nov 2026).
//
// The gestures are the user's activities (USR-2), asked with an id the
// story draws and read back as her screens read them: never the address
// book's commands. A story observes what the ports give (TST-3): the
// activities, the reads of the address book and the office, the facts of
// the log, the post's answers, the kernel's trace, the letters held, the
// extension's partition, what the transports carried.

import {
  TheRelayIsOutOfReach,
  the_held_letters,
  the_manifest_to_accept,
  type AnEnvelopeCollected,
  type TheKernelsTraced,
} from '@q-mino/adapters-common'
import * as boundary from '@q-mino/boundary'
import * as zz from '@q-mino/domains/library'
import { the_identity_of_a_request, type Deposited } from '@q-mino/domains/post/_dsl.ts'
import {
  the_deposit_address_of,
  type Bytes,
  type Primitives,
} from '@q-mino/domains/seals/safe/_dsl.ts'
import type * as self_value from '@q-mino/domains/persona/self/_value.ts'
import type * as activities_value from '@q-mino/domains/user/activities/_value.ts'
import { a_manifest } from '@q-mino/domains/user/_value.ts'
import type * as user_value from '@q-mino/domains/user/_value.ts'
import { messaging } from '@q-mino/messaging'
import messaging_manifest_json from '@q-mino/messaging/manifest.json' with { type: 'json' }
import { ping_pong } from '@q-mino/ping_pong'
import ping_pong_manifest_json from '@q-mino/ping_pong/manifest.json' with { type: 'json' }
import {
  a_new_phone,
  a_stack,
  cell,
  on_the_cell,
  type APhonesPartitions,
  type Phone,
  type PhoneState,
  type PhoneStorage,
  a_new_relay,
  type RelayState,
  type Stack,
  type TheRelaysTransports,
  type TheStacksWorld,
} from '../../src/index.ts'
import { a_timer, the_timers_of_a_node, until_quiet } from '../quiet.ts'

/** The zone of the story's clock. */
export const time_zone = zz.time_zone.parse('UTC')

/** The relay of the stack (BND-4): one, in stage 1. */
export const the_relay = 'https://relay.q-mino.test'

/** The same relay as a mailbox declares it: a relay of Cumino's, by its case (BND-4). */
export const the_cumino_relay = { a_cumino_relay: { address: the_relay } }

/**
 * The relay of a story, as a factory makes it: each phone's transports to
 * it, from the stack's in process; and its end, at the story's.
 */
export interface ARelayOfTheStory {
  readonly transports: (in_process: TheRelaysTransports) => TheRelaysTransports
  readonly stops: () => Promise<void>
}

/**
 * What a run of the suite is given (TST-1): the phones' primitives, and the
 * relay of a story, made in its world (its clock, the time that passes, the
 * hash of R), the stack's relay unless another.
 */
export interface AFactory {
  readonly primitives: Primitives
  readonly relay: (world: TheStacksWorld) => Promise<ARelayOfTheStory>
  /** What each phone of the story keeps: a new oracle's cell, unless the factory gives another storage (step 21). */
  readonly storage?: () => Promise<AStorageUnderTest>
  /** The relays the phones' tickets declare (BND-4): the stack's relay alone, unless the factory gives others (Nostr's part T3). */
  readonly relays?: readonly self_value.relay_address[]
}

/**
 * What a phone of the story keeps (STK-1: steps 21 and 25 vary it), and what
 * a round reads of it: its position, the entries and the parts it holds.
 */
export interface AStorageUnderTest {
  readonly storage: PhoneStorage
  readonly position: () => Promise<zz.position>
  readonly held: () => Promise<readonly zz.HeldEntry[]>
  readonly held_parts: () => Promise<readonly zz.HeldPart[]>
  /**
   * Whether the storage is at work, a transaction of it not yet over
   * (TST-11): what a harness's quiet waits for, beside its own timers. The
   * oracle's cell never is: it waits on nothing but promises.
   */
  readonly at_work: () => boolean
}

/** An extension's partition as the phone's port reads it whole (EXT-14): its records, in its order. */
const the_records_of = async (
  node: Phone<APhonesPartitions>,
  name: string,
): Promise<readonly { readonly key: string; readonly value: unknown }[]> => {
  const read = await node.partitions.of(name).read({ read: 'range' })
  return read.answer === 'read' ? read.entries : []
}

/** A phone's storage on a new cell of the oracle. */
export const on_a_cell = (): Promise<AStorageUnderTest> => {
  const made = cell<PhoneState>({ initial: a_new_phone })
  return Promise.resolve({
    storage: on_the_cell(made),
    position: () => Promise.resolve(made.position()),
    held: () => Promise.resolve(made.held()),
    held_parts: () => Promise.resolve(made.held_parts()),
    at_work: () => false,
  })
}

/** The oracle's factory over a primitives port: the stack's relay, its transports in process as they are. */
export const on_the_oracle = (primitives: Primitives): AFactory => ({
  primitives,
  relay: () =>
    Promise.resolve({ transports: (in_process) => in_process, stops: () => Promise.resolve() }),
})

/** The faults a run injects on the mailbox (TST-4): none, or the lossy schedule. */
export type AFaultPlan = 'none' | 'lossy'

/**
 * A fault of a deposit (TST-4): lost on its way, the relay never sees it
 * (`unreachable`); kept and its answer lost (`unreachable`); deposited
 * twice; aborted, the transport throwing.
 */
export type AFaultOfADeposit = 'lost' | 'answer_lost' | 'doubled' | 'aborted'

/** A fault of a collect (TST-4): lost, the collect throwing; every envelope of the snapshot given twice. */
export type AFaultOfACollect = 'lost' | 'doubled'

/**
 * The lossy schedule, per phone and per transport (deterministic): each
 * deposit meets the next fault of its cycle, each collect the next of its
 * own, so that every letter of a scenario, request or response, meets one
 * on its way. A loss is always followed by a duplication, which reaches the
 * relay: a letter tried again gets there, and a response lost is lost once
 * (the asker's next sending finds it, PST-6).
 */
const the_lossy_schedule: {
  readonly deposits: readonly (AFaultOfADeposit | 'none')[]
  readonly collects: readonly (AFaultOfACollect | 'none')[]
} = {
  deposits: ['lost', 'doubled', 'answer_lost', 'aborted', 'doubled'],
  collects: ['doubled', 'lost', 'doubled', 'none'],
}

/** A fault the transports injected, on whose phone. */
export type AFaultMet =
  | { readonly phone: string; readonly on: 'a_deposit'; readonly fault: AFaultOfADeposit }
  | { readonly phone: string; readonly on: 'a_collect'; readonly fault: AFaultOfACollect }

/** What a transport throws when the plan aborts it, or loses a collect: told apart from any other fault. */
const the_transport_aborted = new Error('the transport aborted (TST-4)')
const the_collect_was_lost = new Error('the collect was lost (TST-4)')

/** Whether a fault is one the plan injected, itself or as the cause of a fall. */
const is_injected = (fault: unknown): boolean =>
  fault === the_transport_aborted ||
  fault === the_collect_was_lost ||
  (fault instanceof Error && fault.cause !== undefined && is_injected(fault.cause))

/** A deposit a phone's transport was asked for, as the story reads it: on which D, with which fault, and what it answered. */
export interface ACarriedDeposit {
  readonly deposit_address: string
  readonly fault: AFaultOfADeposit | 'none'
  readonly answered: Deposited | 'aborted'
}

/**
 * The transports of a phone under the plan (TST-4, ADP-5): decorators of
 * the ones the factory gives, which inject the fault of each call, in the
 * schedule's order, and keep what was asked; nothing else.
 */
const under_the_plan = (
  plan: AFaultPlan,
  whose: string,
  told: {
    readonly met: (fault: AFaultMet) => void
    readonly aborted: () => void
    readonly in_flight: { count: number }
  },
  carried: ACarriedDeposit[],
  phase: { deposits: number },
) => {
  let collects = 0
  const next = <fault>(cycle: readonly (fault | 'none')[], count: number): fault | 'none' =>
    plan === 'none' ? 'none' : (cycle[count % cycle.length] ?? 'none')
  /** A call of a transport, counted in flight until it answers or throws. */
  const counted = async <answer>(call: () => Promise<answer>): Promise<answer> => {
    told.in_flight.count += 1
    try {
      return await call()
    } finally {
      told.in_flight.count -= 1
    }
  }
  return (transports: TheRelaysTransports): TheRelaysTransports => ({
    mailbox: {
      deposit: (deposit) =>
        counted(async () => {
          const fault = next(the_lossy_schedule.deposits, phase.deposits)
          phase.deposits += 1
          const kept = (answered: ACarriedDeposit['answered']) => {
            carried.push({ deposit_address: deposit.deposit_address, fault, answered })
          }
          if (fault !== 'none') told.met({ phone: whose, on: 'a_deposit', fault })
          if (fault === 'aborted') {
            kept('aborted')
            told.aborted()
            throw the_transport_aborted
          }
          if (fault === 'lost') {
            kept({ outcome: 'unreachable' })
            return { outcome: 'unreachable' }
          }
          const first = await transports.mailbox.deposit(deposit)
          const answered = fault === 'doubled' ? await transports.mailbox.deposit(deposit) : first
          const told_back: Deposited =
            fault === 'answer_lost' ? { outcome: 'unreachable' } : answered
          kept(told_back)
          return told_back
        }),
    },
    collect: (mailbox) =>
      counted(async () => {
        const fault = next(the_lossy_schedule.collects, collects)
        collects += 1
        if (fault !== 'none') told.met({ phone: whose, on: 'a_collect', fault })
        if (fault === 'lost') throw the_collect_was_lost
        const deposited = await transports.collect(mailbox)
        return fault === 'doubled' ? deposited.flatMap((each) => [each, each]) : deposited
      }),
  })
}

/** Turns of the event loop, each a real timer, until a condition holds: at most about two seconds, else the story fails. */
export const until = async (
  holds: () => boolean | Promise<boolean>,
  what: string,
): Promise<void> => {
  for (let round = 0; round < 1000; round += 1) {
    if (await holds()) return
    await a_timer(2)()
  }
  throw new Error(`${what}: it did not come to pass`)
}

/**
 * The story's clock, the phones' and the relay's: moved, it ends every wait
 * asked for, so that the executors look again; its pauses over, every wait
 * ends where it is, the clock unmoved.
 */
const a_clock = (start: string) => {
  let instant = zz.date_time.parse(start)
  const waits: (() => void)[] = []
  const every_wait_over = (): void => {
    for (const over of waits.splice(0)) over()
  }
  return {
    clock: { now: () => instant, time_zone } satisfies zz.Clock,
    elapsed: (): Promise<void> =>
      new Promise<void>((over) => {
        waits.push(over)
      }),
    at: (to: string): void => {
      instant = zz.date_time.parse(to)
      every_wait_over()
    },
    pauses_over: every_wait_over,
  }
}

/** The story's clock. */
type AClock = ReturnType<typeof a_clock>

/**
 * The time that passes in an extension's realm (DOM-3): a screen's wait of
 * a minute or more over once the story's clock has moved that far from
 * when it began (a ping followed for its 70 seconds); a shorter one, a real
 * timer of 2 ms.
 */
const the_realm_s_time =
  (time: AClock, a_real_timer: typeof a_timer): zz.Elapsed =>
  async (milliseconds) => {
    if (milliseconds < 60_000) return a_real_timer(2)()
    const from = Date.parse(time.clock.now())
    while (Date.parse(time.clock.now()) - from < milliseconds) await time.elapsed()
  }

/**
 * The world's random bytes for a phone: each draw new, of the length asked,
 * from a number the story gives each phone, so that two phones never draw
 * the same seed nor the same R (TST-3).
 */
const a_world_of = (primitives: Primitives, phone: number): Primitives => {
  let draws = 0
  return {
    ...primitives,
    random_bytes: (length): Bytes => {
      draws += 1
      return Uint8Array.from({ length }, (_, at) => (phone * 71 + draws * 29 + at * 17) & 255)
    },
  }
}

/** Ping pong's manifest as its build writes it (EXT-10, PNG-5). */
const ping_pong_manifest: unknown = ping_pong_manifest_json

/** Messaging's manifest as its build writes it (EXT-10, MSG-10). */
const messaging_manifest: unknown = messaging_manifest_json

/** The extensions a phone of the story may carry, preinstalled and off (PNG-1, MSG-10): ping pong, unless a story names messaging too. */
export type AnExtensionCarried = 'ping_pong' | 'messaging'

/** Each extension a phone may carry: its manifest as built, its realm in process (EXT-13). */
const the_extensions_carried = {
  ping_pong: { manifest: ping_pong_manifest, realm: ping_pong },
  messaging: { manifest: messaging_manifest, realm: messaging },
} as const

/** A consumer the phone runs while it is on. */
interface Running {
  readonly stop: () => Promise<void>
}

/** A consumer stopped: a fall the plan injected is borne, any other thrown. */
const stopped = async (running: Running): Promise<void> => {
  try {
    await running.stop()
  } catch (fault) {
    if (!is_injected(fault)) throw fault
  }
}

/** The effect of the address book whose deliveries are the introductions (BND-10). */
export const send_my_introduction = 'bonds/address_book/effect/send_my_introduction'

/** What a round of `settles` needs of a phone: whether it is on, what its ports show, its round, its going off. */
interface APhoneInTheRounds {
  readonly is_on: () => boolean
  readonly shows: () => Promise<string>
  readonly a_round: () => Promise<void>
  readonly off: () => Promise<void>
}

/**
 * How a phone of the story starts: its number for the world's draws, its
 * user's name; the extensions its app carries (ping pong unless given); and
 * the storage it keeps, the factory's new one unless given (a node opened
 * again from its file, part B2 of the assistant).
 */
export interface Start {
  readonly phone: number
  readonly name: string
  readonly carries?: readonly AnExtensionCarried[]
  readonly storage?: AStorageUnderTest
}

/**
 * The stack of a story under a factory and a plan (TST-1, TST-4): the
 * relay, its waits' executor running, the clock at 10:00 UTC on Friday 20
 * November 2026; phones started over it (`a_phone`), on; `settles`; the
 * faults met; `stops`, every consumer stopped at the story's end.
 */
export const a_story = async (factory: AFactory, plan: AFaultPlan) => {
  const time = a_clock('2026-11-20T10:00:00.000Z')
  const relay_cell = cell<RelayState>({ initial: a_new_relay })
  const world: TheStacksWorld = {
    clock: time.clock,
    elapsed: time.elapsed,
    hash: (secret) => Promise.resolve(the_deposit_address_of(factory.primitives)(secret)),
  }
  const stack: Stack = await a_stack(relay_cell)(world)
  const the_relay_s_waits = stack.relay.waits()
  const the_story_s_relay = await factory.relay(world)
  const in_flight = { count: 0 }
  const met: AFaultMet[] = []
  const phones: APhoneInTheRounds[] = []
  // What the story's nodes are at work on, beside the calls in flight: their storages, their real timers.
  const storages: AStorageUnderTest[] = []
  const timers = the_timers_of_a_node()
  /**
   * Everything already set going has run its course, up to its next wait
   * (TST-11, `../quiet.ts`): no storage of a phone at work, no real timer
   * of a node's running, every call of the transports answered (a request
   * over HTTP takes turns of the network, step 20).
   */
  const quiet = (): Promise<void> =>
    until_quiet(
      () => storages.some((each) => each.at_work()) || timers.running() || in_flight.count > 0,
      "the story's nodes quiet",
    )

  /** A phone of the story over the stack, on, with no face yet: what it gives a story is below. */
  const a_phone = async (start: Start) => {
    const made = start.storage ?? (await (factory.storage ?? on_a_cell)())
    storages.push(made)
    const carried: ACarriedDeposit[] = []
    const phase = { deposits: 0 }
    let aborted = false
    const node: Phone<APhonesPartitions> = await stack.a_phone({
      storage: made.storage,
      world: {
        clock: time.clock,
        elapsed: time.elapsed,
        primitives: a_world_of(factory.primitives, start.phone),
        extensions: (start.carries ?? ['ping_pong']).map((name) => the_extensions_carried[name]),
        relays: factory.relays ?? [the_cumino_relay],
      },
      release: {
        the_realm_s_time: the_realm_s_time(time, timers.a_timer),
        a_while: timers.a_timer(5),
      },
      transports: (in_process) =>
        under_the_plan(
          plan,
          start.name,
          {
            met: (fault) => {
              met.push(fault)
            },
            aborted: () => {
              aborted = true
            },
            in_flight,
          },
          carried,
          phase,
        )(the_story_s_relay.transports(in_process)),
    })
    const when = (): zz.RootContext => ({
      now: time.clock.now(),
      time_zone,
    })
    /** Every event of a port's stream, until it ends. */
    const all = async <event>(events: AsyncIterable<event>): Promise<readonly event[]> => {
      const every: event[] = []
      for await (const event of events) every.push(event)
      return every
    }
    /** The entries of a read's snapshot, its first event. */
    const entries_of = async <entry>(
      events: AsyncIterable<
        | { readonly event: 'snapshot'; readonly entries: readonly entry[] }
        | { readonly event: 'invalid_request' }
      >,
    ): Promise<readonly entry[]> => {
      const [first] = await all(events)
      if (first?.event !== 'snapshot')
        throw new Error(`a read of ${start.name}'s began with no snapshot`)
      return first.entries
    }

    // The phone on: its consumers, by what they are, while it runs.
    let the_post: Running | undefined = undefined
    let running: readonly Running[] = []
    const on = (): void => {
      if (running.length > 0 || the_post !== undefined) return
      the_post = node.the_executors['post/requests']()
      running = [
        node.the_reactions['reaction/first_face'](),
        node.the_reactions['reaction/ticket'](),
        node.the_executors['seals/safe'](),
        node.the_executors['bonds/address_book'](),
        node.the_executors['extensions/activations'](),
        node.the_extensions_follow_the_office(),
        node.the_app(),
      ]
    }
    const off = async (): Promise<void> => {
      const post = the_post
      const others = running
      the_post = undefined
      running = []
      for (const each of [...others].reverse()) await stopped(each)
      if (post !== undefined) await stopped(post)
      for (const extension of node.extensions()) await extension.hosted.unload()
    }

    let operations = 0
    /** The phone as the rounds know it, once it is in them. */
    const in_the_rounds: { phone: APhoneInTheRounds | undefined } = { phone: undefined }
    const the_phone = {
      name: start.name,
      node,
      /** The story's clock as the phone reads it (an instant of `zz.date_time`). */
      now: () => time.clock.now(),
      /** Whether the phone is on. */
      is_on: (): boolean => the_post !== undefined,
      /** The phone off (its app closed, its consumers stopped, its extensions unloaded), or on again. */
      off,
      on,
      /**
       * The phone off and out of the story: its rounds and its storage no
       * longer read, so that the storage can be closed (a node closed, to be
       * opened again from its file as another phone of the story).
       */
      leaves: async (): Promise<void> => {
        await off()
        phones.splice(
          phones.findIndex((each) => each === in_the_rounds.phone),
          1,
        )
        storages.splice(storages.indexOf(made), 1)
      },
      /**
       * The post's executor started again if a deposit aborted since (PST-10:
       * the effect stopped unadvanced, met again when it starts), as the
       * phone will; then the phone's collector passes once, a fault the plan
       * injected borne (the mailbox left for the next pass).
       */
      a_round: async (): Promise<void> => {
        if (the_post === undefined) return
        if (aborted) {
          aborted = false
          await stopped(the_post)
          the_post = node.the_executors['post/requests']()
        }
        try {
          await node.collects()
        } catch (fault) {
          // A response not deposited, the relay out of reach (an injected loss): the request
          // handed again at the next round (MSG-14).
          if (!is_injected(fault) && !(fault instanceof TheRelayIsOutOfReach)) throw fault
        }
      },
      /** What the ports show of the phone, compared between two rounds: its facts, the deposits it asked for, what it collected, its trace, its letters, the extension's partition and life. */
      shows: async (): Promise<string> =>
        JSON.stringify([
          await made.position(),
          carried.length,
          node.collected().length,
          node.traced.length,
          node.notices.length,
          (await made.held()).length,
          (await made.held_parts()).length,
          await Promise.all(
            node
              .extensions()
              .map(async (each) => [
                each.hosted.life().life,
                (await the_records_of(node, each.name)).length,
              ]),
          ),
        ]),
      /** Her screen asks for an activity, with the id the story drew (USR-2, DOM-12): its events. */
      asks: (
        activity_id: string,
        what: activities_value.what_is_asked,
      ): Promise<readonly unknown[]> => {
        operations += 1
        const input = { activity_id, what }
        const id = `${start.name}-op-${String(operations)}`
        return all(
          node.user.ask_for_an_activity(
            {
              ...when(),
              operation: { id: zz.operation_id.parse(id), scope: 'self/the_user' },
              correlation: zz.correlation.parse(id),
              fingerprint: zz.fingerprint_of({
                path: 'user/activities/usecase/ask_for_an_activity',
                input,
              }),
            },
            input,
          ),
        )
      },
      /** How an activity ended, as her screens read it; none while it is in progress. */
      the_end_of: async (
        activity_id: string,
      ): Promise<activities_value.how_it_ended | undefined> => {
        const [activity] = await entries_of(node.user.an_activity(when(), { activity_id }))
        return activity?.stage.stage === 'ended' ? activity.stage.how_it_ended : undefined
      },
      /** Her faces, as the address book keeps them. */
      my_faces: () => entries_of(node.address_book.my_faces(when(), {})),
      /** The key of a face as the safe made it (SEA-6): what its signatures are checked with. */
      the_key_in_the_safe: async (face_id: string): Promise<string | undefined> =>
        (
          await entries_of(node.safe.a_content_signed_by_a_face(when(), { face_id, content: 'AA' }))
        )[0]?.public_key,
      /** A bond's card, as the address book keeps it; none for one not kept. */
      a_bond: async (bond_id: string) =>
        (await entries_of(node.address_book.a_bond(when(), { bond_id })))[0],
      /** My ticket of a bond to be, as the address book keeps it. */
      my_ticket: async (bond_id: string) =>
        (await entries_of(node.address_book.my_ticket(when(), { bond_id })))[0],
      /** The ticket of a bond as the phone shows it, in a QR or after `#` in a link (BND-8, BND-9); none for one not ready. */
      the_ticket_shown: (bond_id: string) => node.the_ticket_shown(bond_id),
      /** The identity of a request of the kernel's (F7, PST-2), as this phone's kernel composes it from its face's machine. */
      the_kernels_request: (face_id: string, effect: string, id: string): string =>
        the_identity_of_a_request(node.machine_of(face_id))({ of: 'the_kernel', effect, id }),
      /** The answer the post keeps under a request's identity (PST-8). */
      the_answer_to: async (request_id: string) =>
        (await entries_of(node.post.the_answer_to_a_request(when(), { request_id })))[0]?.answer,
      /** An extension's manifest in the office's words (ping pong's unless named), as the user is shown it before activating it (EXT-7). */
      the_manifest_shown: (name: AnExtensionCarried = 'ping_pong'): user_value.a_manifest => {
        const extension = node.the_extension(name)
        if (extension === undefined) throw new Error(`no ${name} on ${start.name}'s phone`)
        return a_manifest.parse(the_manifest_to_accept(extension.composed.manifest))
      },
      /** The life of ping pong hosted (EXT-15). */
      ping_pong_s_life: (): string => node.the_extension('ping_pong')?.hosted.life().life ?? 'none',
      /** Whether ping pong is offered to a bond (EXT-7), as the kernel reads its office. */
      offers_ping_pong_to: (bond_id: string): Promise<boolean> =>
        node.reads.is_offered('ping_pong', boundary.bond.parse(bond_id)),
      /** The pongs ping pong gave back, as its partition keeps them. */
      pongs: async (): Promise<readonly unknown[]> =>
        (await the_records_of(node, 'ping_pong'))
          .filter((record) => record.key.startsWith('state/pong/'))
          .map((record) => record.value),
      /** The facts the cell recorded, each part by its path and payload, those whose path begins so. */
      facts_of: async (
        begins: string,
      ): Promise<readonly { readonly path: string; readonly payload: unknown }[]> => {
        const kept = new Map<zz.position, zz.StoredEnvelope>()
        for await (const each of node.log(undefined)) {
          if (each.event !== 'fact') break
          kept.set(each.position, each.fact)
        }
        return [...kept.values()].flatMap((fact) =>
          fact.parts
            .filter((part) => part.path.startsWith(begins))
            .map((part) => ({ path: part.path, payload: part.payload })),
        )
      },
      /** The kernel's trace (EXT-6), in order. */
      traced: (): readonly TheKernelsTraced[] => [...node.traced],
      /** What the collector handed the entry, in order. */
      collected: (): readonly AnEnvelopeCollected[] => node.collected(),
      /** Every deposit the phone's transport was asked for, in order. */
      deposited: (): readonly ACarriedDeposit[] => [...carried],
      /**
       * The lossy schedule's phase set at a mark of the story: the phone's
       * next deposit meets this fault, and the cycle goes on from there. So
       * a story names the fault a letter meets, whatever the rounds before
       * took, which a storage's timing changes (more turns of the event loop
       * on IndexedDB, step 21) and the schedule's count with them.
       */
      next_deposit_meets: (fault: AFaultOfADeposit): void => {
        phase.deposits = the_lossy_schedule.deposits.indexOf(fault)
      },
      /** The letters held on the phone, as she is told them (USR-8). */
      held_letters: async (): Promise<readonly user_value.a_held_letter[]> =>
        the_held_letters({
          entries: await made.held(),
          parts: await made.held_parts(),
          notices: node.notices,
        }),
    }
    phones.push(the_phone)
    in_the_rounds.phone = the_phone
    on()
    return the_phone
  }

  /** The ports of the stack, compared between two rounds: the relay's facts and each phone's. */
  const shows = async (): Promise<string> =>
    JSON.stringify([
      relay_cell.position(),
      ...(await Promise.all(phones.map(async (each) => [each.is_on(), await each.shows()]))),
    ])

  /**
   * Time passes and the clock stays (DOM-14, DOM-17): rounds of the
   * executors' pauses over, every phone on collecting once, then the
   * story's nodes quiet, every call of the transports answered; over when two rounds in a
   * row change nothing the ports show (a deposit asked for, lost or not, is
   * a change: it is tried again after the next pause), else the story
   * fails after 60 rounds.
   */
  const settles = async (): Promise<void> => {
    let still = 0
    for (let round = 0; round < 60; round += 1) {
      const before = await shows()
      time.pauses_over()
      for (const each of phones) await each.a_round()
      await quiet()
      still = (await shows()) === before ? still + 1 : 0
      if (still >= 2) return
    }
    throw new Error('the stack did not settle in 60 rounds')
  }

  return {
    stack,
    a_phone,
    settles,
    /** The phones' clock and the relay's reads this instant, every wait over; then the stack settles. */
    at: async (instant: string): Promise<void> => {
      time.at(instant)
      await settles()
    },
    /** The clock reads this time of Friday 20 November (10:00:15 is `at_the_time('10:00:15')`). */
    at_the_time: async (time_of_day: string): Promise<void> => {
      time.at(`2026-11-20T${time_of_day}.000Z`)
      await settles()
    },
    /**
     * The story settles; then, while a condition does not hold, the clock
     * moves on by a quarter of a request's time, and the story settles
     * again (PST-6: a request sent again at each quarter while it waits):
     * up to its last sending, the third quarter, or to its end, the fourth.
     */
    settles_through_the_quarters: async (
      quarter_in_seconds: number,
      up_to: 'its_last_sending' | 'its_end',
      holds: () => Promise<boolean>,
    ): Promise<void> => {
      const from = Date.parse(time.clock.now())
      await settles()
      for (const quarter of up_to === 'its_end' ? [1, 2, 3, 4] : [1, 2, 3]) {
        if (await holds()) return
        time.at(new Date(from + quarter * quarter_in_seconds * 1000).toISOString())
        await settles()
      }
    },
    /** The faults the plan injected, in order. */
    the_faults_met: (): readonly AFaultMet[] => [...met],
    /** Every phone off, the relay's executor stopped and the story's relay let go, at the story's end: nothing outlives it. */
    stops: async (): Promise<void> => {
      for (const each of phones) await each.off()
      await the_relay_s_waits.stop()
      await the_story_s_relay.stops()
    },
  }
}

/** A story of the stack. */
export type AStory = Awaited<ReturnType<typeof a_story>>

/** A phone of a story. */
export type APhoneOfTheStory = Awaited<ReturnType<AStory['a_phone']>>
