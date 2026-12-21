// The transports by relay (STK-7; Nostr's stage 1, part T3): the post's
// mailbox port and the collector's collect port over the relays of a
// mailbox, each relay by the transport of its case, a Cumino relay by the
// transports given for Cumino's (the relay's HTTP client, WEB-6, or the
// stack's in process), the Nostr relays by those given for Nostr's (the
// Nostr client, WEB-33). A deposit goes to every relay at once and the post
// is told the mailbox's outcome; a collect reads every relay at once and
// gives what they keep together, each deposit once, without waiting for a
// slow one, whose answer a later collect takes. It tries nothing again
// (ADP-4), and keeps nothing but the reads under way.

import type { Deposited, MailboxPort } from '@q-mino/domains/post/_dsl.ts'
import type * as zz from '@q-mino/domains/library'
import type * as post_value from '@q-mino/domains/post/_value.ts'
import type { ACollect, ADeposit } from '../entry/index.ts'

/** The two transports between a phone and its relays (CFG-3, ADP-4): the mailbox port and the collect port. */
export interface TheTransports {
  readonly mailbox: MailboxPort
  readonly collect: ACollect
}

/** A Cumino relay among a mailbox's relays, by its case (BND-4). */
const is_a_cumino_relay = (relay: post_value.relay_address): relay is post_value.a_cumino_relay =>
  'a_cumino_relay' in relay

/** How far an outcome takes a deposit: kept, then kept already, then unreachable (tried again), then refused. */
const how_far = (outcome: Deposited): number =>
  outcome.outcome === 'kept'
    ? 3
    : outcome.outcome === 'kept_already'
      ? 2
      : outcome.outcome === 'unreachable'
        ? 1
        : 0

/**
 * The mailbox's outcome (STK-7, plan § 2.4): of a deposit on several relays,
 * the one that takes it farthest. Kept when one relay keeps it; kept already
 * when one keeps it from an earlier attempt and none keeps it now;
 * unreachable when one gave no answer and none keeps it, so that the post
 * tries again (PST-6); refused only when every relay refused, with each
 * relay's why. The delivery is "at least once, on at least one relay": a
 * relay that does not answer is not waited for once another keeps it.
 * [Q, C, 11 Dec 2026]
 */
export const the_outcome_of_a_mailbox = (
  first: Deposited,
  ...others: readonly Deposited[]
): Deposited => {
  const all = [first, ...others]
  const farthest = all.reduce((best, each) => (how_far(each) > how_far(best) ? each : best))
  if (farthest.outcome !== 'refused') return farthest
  return {
    outcome: 'refused',
    why: all.flatMap((each) => (each.outcome === 'refused' ? [each.why] : [])).join('; '),
  }
}

/** Each relay of a mailbox by the transport of its case: a call per Cumino relay, each address once, then one for its Nostr relays together. */
const by_relay = <answer>(
  relays: readonly post_value.relay_address[],
  of_cumino: (relay: post_value.a_cumino_relay) => Promise<answer>,
  of_nostr: (relays: post_value.relay_address[]) => Promise<answer>,
): readonly Promise<answer>[] => {
  const nostr = relays.filter((relay) => !is_a_cumino_relay(relay))
  const cumino = new Map(
    relays.filter(is_a_cumino_relay).map((relay) => [relay.a_cumino_relay.address, relay]),
  )
  return [...[...cumino.values()].map(of_cumino), ...(nostr.length > 0 ? [of_nostr(nostr)] : [])]
}

/** A relay's address, whatever its case. */
const the_address_of = (relay: post_value.relay_address): string =>
  is_a_cumino_relay(relay) ? relay.a_cumino_relay.address : relay.a_nostr_relay.address

/** A mailbox's relays by their addresses, each once, its Cumino relays first (STK-7's order of a collect). */
const each_once = (
  relays: readonly post_value.relay_address[],
): readonly (readonly [string, post_value.relay_address])[] => {
  const in_order = [
    ...relays.filter(is_a_cumino_relay),
    ...relays.filter((relay) => !is_a_cumino_relay(relay)),
  ]
  return [...new Map(in_order.map((relay) => [the_address_of(relay), relay]))]
}

/**
 * How long a collect waits for its other relays once one answered (STK-7):
 * a second, more than a relay in health takes (0.4 s at most, measured on
 * 21 Dec 2026) and less than she notices. [Q, C, 21 Dec 2026]
 */
export const how_long_a_collect_waits = 1_000

/** How a relay met a mailbox's collect: the deposits it keeps, or a fault. */
type ItsAnswer =
  | { readonly came: 'the_deposits'; readonly deposits: readonly ADeposit[] }
  | { readonly came: 'a_fault'; readonly fault: unknown }

/** A mailbox's read at a relay, under way until its answer is there; no fault is thrown by it. */
interface AReadUnderWay {
  readonly comes: Promise<ItsAnswer>
  answer: ItsAnswer | undefined
}

const a_read_under_way = (read: Promise<readonly ADeposit[]>): AReadUnderWay => {
  const comes = read.then(
    (deposits): ItsAnswer => ({ came: 'the_deposits', deposits }),
    (fault: unknown): ItsAnswer => ({ came: 'a_fault', fault }),
  )
  const under_way: AReadUnderWay = { comes, answer: undefined }
  void comes.then((answer) => {
    under_way.answer = answer
  })
  return under_way
}

/**
 * The transports by relay (STK-7): the mailbox port deposits on every relay
 * of the mailbox at once and tells the mailbox's outcome; an abort of any
 * transport throws once every one has answered, as each transport's abort
 * does (ADP-4, PST-10: the executor delivers again, and a Cumino relay
 * answers `kept_already` to the same operation, PST-11). The collect port
 * reads every relay at once, each by a call of its own, and gives the
 * deposits of those that answered, the Cumino relays' first, then the Nostr
 * relays', each deposit id once; it throws only when no relay answered, so
 * that the collector leaves the mailbox for its next pass (STK-3) only when
 * it read nothing. **It does not wait for its slowest relay**: once one
 * answered, the others have `how_long_a_collect_waits`; a relay slower than
 * that keeps its read under way, and a later collect of the mailbox takes
 * its answer, whenever it comes, without waiting for it and without asking
 * it again meanwhile. [Q, C, 21 Dec 2026] A Nostr relay's deposit ids are its
 * wraps' ids, one wrap per attempt on every Nostr relay; an envelope met at
 * a Cumino relay and at a Nostr relay comes twice, and the kernel's entry
 * meets the second as a duplicate (DOM-11, the letter's identity).
 * Rejected: a collect that throws when any relay fails (a relay down would
 * keep the node from the letters the others keep); the deposits of the
 * relays merged by envelope (an envelope is up to 31 247 characters, and
 * the entry already meets a duplicate); the relays tried one after the
 * other (a relay silent for the longest wait would hold the others).
 * [Q, C, 11 Dec 2026]
 */
export const the_transports_by_relay = (transports: {
  readonly of_cumino: TheTransports
  readonly of_nostr: TheTransports
  /** The time that passes, for how long a collect waits. */
  readonly elapsed: zz.Elapsed
}): TheTransports => {
  /** The reads under way, by mailbox and relay: one at a time for each. */
  const reads = new Map<string, AReadUnderWay>()
  return {
    mailbox: {
      deposit: async (deposit) => {
        const each = by_relay(
          deposit.relays,
          (relay) => transports.of_cumino.mailbox.deposit({ ...deposit, relays: [relay] }),
          (relays) => transports.of_nostr.mailbox.deposit({ ...deposit, relays }),
        )
        const settled = await Promise.allSettled(each)
        const outcomes: Deposited[] = []
        for (const one of settled) {
          if (one.status === 'rejected') {
            const fault: unknown = one.reason
            throw fault
          }
          outcomes.push(one.value)
        }
        const [first, ...others] = outcomes
        if (first === undefined)
          throw new Error(`the mailbox at ${deposit.deposit_address} has no relay`)
        return the_outcome_of_a_mailbox(first, ...others)
      },
    },
    collect: async (mailbox) => {
      const at = mailbox.deposit_address
      const each = each_once(mailbox.relays).map(([address, relay]) => {
        const key = `${at} ${address}`
        const before = reads.get(key)
        if (before !== undefined) return { key, read: before, asked: 'before' as const }
        const { collect } = is_a_cumino_relay(relay) ? transports.of_cumino : transports.of_nostr
        const read = a_read_under_way(collect({ ...mailbox, relays: [relay] }))
        reads.set(key, read)
        return { key, read, asked: 'now' as const }
      })
      if (each.length === 0) throw new Error(`the mailbox at ${at} has no relay`)
      const all = Promise.all(each.map(({ read }) => read.comes))
      // Enough: a relay answered, and those asked now did too or had their time.
      const enough = Promise.all([
        Promise.any(
          each.map(async ({ read }) => {
            const answer = await read.comes
            if (answer.came === 'a_fault') throw new Error('no answer of this relay')
          }),
        ).catch(() => all),
        Promise.race([
          Promise.all(each.flatMap(({ read, asked }) => (asked === 'now' ? [read.comes] : []))),
          transports.elapsed(how_long_a_collect_waits),
        ]),
      ])
      await Promise.race([all, enough])
      const answers = each.flatMap(({ key, read }) => {
        if (read.answer === undefined) return []
        reads.delete(key)
        return [read.answer]
      })
      const answered = answers.flatMap((one) => (one.came === 'the_deposits' ? [one.deposits] : []))
      const failed = answers.find((one) => one.came === 'a_fault')
      if (answered.length === 0 && failed !== undefined) throw failed.fault
      const seen = new Set<string>()
      const deposits: ADeposit[] = []
      for (const deposit of answered.flat()) {
        if (seen.has(deposit.deposit_id)) continue
        seen.add(deposit.deposit_id)
        deposits.push(deposit)
      }
      return deposits
    },
  }
}
