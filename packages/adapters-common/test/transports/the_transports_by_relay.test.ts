import type { Deposited, MailboxPort } from '@q-mino/domains/post/_dsl.ts'
import { describe, expect, test } from 'vitest'
import {
  how_long_a_collect_waits,
  the_outcome_of_a_mailbox,
  the_transports_by_relay,
  type ACollect,
  type ADeposit,
  type AMailboxToCollect,
  type TheTransports,
} from '../../src/index.ts'

// The transports by relay (STK-7; Nostr's stage 1, part T3): the mailbox's
// outcome of a deposit on several relays, and the two ports over the relays
// of a mailbox, each relay by the transport of its case, played here by
// transports that answer what the story scripts and note what they were asked.

const kept: Deposited = { outcome: 'kept' }
const kept_already: Deposited = { outcome: 'kept_already' }
const unreachable: Deposited = { outcome: 'unreachable' }
const refused = (why: string): Deposited => ({ outcome: 'refused', why })

describe('the outcome of a mailbox', () => {
  const the_pairs: readonly {
    readonly of: readonly [Deposited, Deposited]
    readonly is: Deposited
  }[] = [
    { of: [kept, kept], is: kept },
    { of: [kept, kept_already], is: kept },
    { of: [kept, unreachable], is: kept },
    { of: [kept, refused('blocked: no')], is: kept },
    { of: [kept_already, kept_already], is: kept_already },
    { of: [kept_already, unreachable], is: kept_already },
    { of: [kept_already, refused('blocked: no')], is: kept_already },
    { of: [unreachable, unreachable], is: unreachable },
    { of: [unreachable, refused('blocked: no')], is: unreachable },
    {
      of: [refused('blocked: no'), refused('invalid: too large')],
      is: refused('blocked: no; invalid: too large'),
    },
  ]

  test.each(the_pairs)('$of: $is', ({ of: [first, second], is }) => {
    expect(the_outcome_of_a_mailbox(first, second)).toEqual(is)
    expect(the_outcome_of_a_mailbox(second, first)).toEqual(
      first.outcome === 'refused' && second.outcome === 'refused'
        ? refused(`${second.why}; ${first.why}`)
        : is,
    )
  })

  test('one outcome is itself, a refusal with its why', () => {
    expect(the_outcome_of_a_mailbox(kept)).toEqual(kept)
    expect(the_outcome_of_a_mailbox(kept_already)).toEqual(kept_already)
    expect(the_outcome_of_a_mailbox(unreachable)).toEqual(unreachable)
    expect(the_outcome_of_a_mailbox(refused('blocked: no'))).toEqual(refused('blocked: no'))
  })

  test('the whys of every refusal are joined, in the order of the relays', () => {
    expect(the_outcome_of_a_mailbox(refused('first'), refused('second'), refused('third'))).toEqual(
      refused('first; second; third'),
    )
  })

  test('the farthest of many wins, wherever it stands', () => {
    expect(the_outcome_of_a_mailbox(refused('a'), unreachable, kept_already, refused('b'))).toEqual(
      kept_already,
    )
    expect(the_outcome_of_a_mailbox(refused('a'), unreachable, kept_already, kept)).toEqual(kept)
    expect(the_outcome_of_a_mailbox(refused('a'), unreachable, refused('b'))).toEqual(unreachable)
  })
})

/** A time that never passes: a collect waits for every relay. */
const no_time = (): Promise<void> => new Promise<void>(() => undefined)

/** What a deposit at a transport is made of. */
type ADepositMade = Parameters<MailboxPort['deposit']>[0]

/** A transport that answers by a script, and notes every deposit and collect it was asked. */
const a_scripted_transport = (
  script: {
    readonly deposit?: (deposit: ADepositMade) => Promise<Deposited>
    readonly collect?: ACollect
  } = {},
) => {
  const deposits: ADepositMade[] = []
  const collects: AMailboxToCollect[] = []
  const transports: TheTransports = {
    mailbox: {
      deposit: (deposit) => {
        deposits.push(deposit)
        return (script.deposit ?? (() => Promise.resolve(kept)))(deposit)
      },
    },
    collect: (mailbox) => {
      collects.push(mailbox)
      return (script.collect ?? (() => Promise.resolve([])))(mailbox)
    },
  }
  return { transports, deposits, collects }
}

/** A promise settled when the test says. */
const a_promise_to_settle = <value>() => Promise.withResolvers<value>()

/** The relays of the story: two of Cumino's, two of Nostr's. */
const cumino_a = { a_cumino_relay: { address: 'https://a.relay.test' } }
const cumino_b = { a_cumino_relay: { address: 'https://b.relay.test' } }
const nostr_x = { a_nostr_relay: { address: 'wss://x.relay.test' } }
const nostr_y = { a_nostr_relay: { address: 'wss://y.relay.test' } }

/** A deposit to a mailbox at the given relays. */
const a_deposit = (relays: ADepositMade['relays']): ADepositMade => ({
  operation: 'op',
  deposit_address: 'D',
  relays,
  nostr_deposit_address: 'N',
  envelope: 'an-envelope',
})

/** A mailbox to collect at the given relays. */
const a_mailbox = (relays: AMailboxToCollect['relays']): AMailboxToCollect => ({
  deposit_address: 'D',
  relays,
  collect_secret: 'R',
})

/** A deposit of a relay. */
const a_found = (id: string, envelope = `envelope-${id}`): ADeposit => ({
  deposit_id: id,
  envelope,
})

/** A fault the story's transport aborts with. */
const an_abort = (words: string): Error => new Error(words)

/** The ids of deposits. */
const ids_of = (deposits: readonly ADeposit[]): readonly string[] =>
  deposits.map((each) => each.deposit_id)

describe('the transports by relay: a deposit', () => {
  test('a call to the Cumino transport for each Cumino relay, one to the Nostr transport for all the Nostr relays', async () => {
    const of_cumino = a_scripted_transport()
    const of_nostr = a_scripted_transport()
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    const deposit = a_deposit([nostr_x, cumino_a, nostr_y, cumino_b])
    expect(await transports.mailbox.deposit(deposit)).toEqual(kept)
    expect(of_cumino.deposits).toEqual([
      { ...deposit, relays: [cumino_a] },
      { ...deposit, relays: [cumino_b] },
    ])
    expect(of_nostr.deposits).toEqual([{ ...deposit, relays: [nostr_x, nostr_y] }])
    expect(of_cumino.collects).toEqual([])
    expect(of_nostr.collects).toEqual([])
  })

  test('relays of Cumino alone: the Nostr transport is not asked', async () => {
    const of_cumino = a_scripted_transport()
    const of_nostr = a_scripted_transport()
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    await transports.mailbox.deposit(a_deposit([cumino_a]))
    expect(of_cumino.deposits).toHaveLength(1)
    expect(of_nostr.deposits).toEqual([])
  })

  test('relays of Nostr alone: the Cumino transport is not asked', async () => {
    const of_cumino = a_scripted_transport()
    const of_nostr = a_scripted_transport()
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    await transports.mailbox.deposit(a_deposit([nostr_x]))
    expect(of_cumino.deposits).toEqual([])
    expect(of_nostr.deposits).toHaveLength(1)
  })

  test("the outcomes of the relays are the mailbox's outcome: the one that goes farthest", async () => {
    const of_cumino = a_scripted_transport({
      deposit: (deposit) =>
        Promise.resolve(deposit.relays[0] === cumino_a ? unreachable : refused('blocked: no')),
    })
    const of_nostr = a_scripted_transport({ deposit: () => Promise.resolve(kept_already) })
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    expect(await transports.mailbox.deposit(a_deposit([cumino_a, cumino_b, nostr_x]))).toEqual(
      kept_already,
    )
  })

  test('refused by every relay: refused, with each why, the Cumino relays first, then the Nostr ones', async () => {
    const of_cumino = a_scripted_transport({
      deposit: (deposit) =>
        Promise.resolve(refused(deposit.relays[0] === cumino_a ? 'cumino: a' : 'cumino: b')),
    })
    const of_nostr = a_scripted_transport({ deposit: () => Promise.resolve(refused('nostr: no')) })
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    expect(await transports.mailbox.deposit(a_deposit([nostr_x, cumino_a, cumino_b]))).toEqual(
      refused('cumino: a; cumino: b; nostr: no'),
    )
  })

  test('an abort of one transport is thrown once every one has answered, whatever the others say', async () => {
    const slow = a_promise_to_settle<Deposited>()
    const abort = an_abort('the relay client aborted')
    const of_cumino = a_scripted_transport({
      deposit: (deposit) =>
        deposit.relays[0] === cumino_a ? Promise.reject(abort) : Promise.resolve(kept),
    })
    const of_nostr = a_scripted_transport({ deposit: () => slow.promise })
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    let settled = false
    const depositing = transports.mailbox.deposit(a_deposit([cumino_a, cumino_b, nostr_x]))
    const rejection = depositing.then(
      () => {
        settled = true
      },
      () => {
        settled = true
      },
    )
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 5)
    })
    expect(settled).toBe(false)
    expect(of_cumino.deposits).toHaveLength(2)
    expect(of_nostr.deposits).toHaveLength(1)
    slow.resolve(kept)
    await rejection
    await expect(depositing).rejects.toBe(abort)
  })

  test('an abort of the Nostr transport, with the Cumino relay keeping the deposit, is thrown', async () => {
    const abort = an_abort('the Nostr client aborted')
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: a_scripted_transport().transports,
      of_nostr: a_scripted_transport({ deposit: () => Promise.reject(abort) }).transports,
    })
    await expect(transports.mailbox.deposit(a_deposit([cumino_a, nostr_x]))).rejects.toBe(abort)
  })

  test('no relay: a deposit that throws, asking nothing of either transport', async () => {
    const of_cumino = a_scripted_transport()
    const of_nostr = a_scripted_transport()
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    await expect(transports.mailbox.deposit(a_deposit([]))).rejects.toThrow(/no relay/)
    expect(of_cumino.deposits).toEqual([])
    expect(of_nostr.deposits).toEqual([])
  })
})

describe('the transports by relay: a collect', () => {
  test('a call for each relay to the transport of its case, the rest of the mailbox as it is', async () => {
    const of_cumino = a_scripted_transport()
    const of_nostr = a_scripted_transport()
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    const mailbox = a_mailbox([nostr_x, cumino_a, nostr_y, cumino_b])
    expect(await transports.collect(mailbox)).toEqual([])
    expect(of_cumino.collects).toEqual([
      { ...mailbox, relays: [cumino_a] },
      { ...mailbox, relays: [cumino_b] },
    ])
    expect(of_nostr.collects).toEqual([
      { ...mailbox, relays: [nostr_x] },
      { ...mailbox, relays: [nostr_y] },
    ])
    expect(of_cumino.deposits).toEqual([])
    expect(of_nostr.deposits).toEqual([])
  })

  test('the deposits of the relays that answered, the Cumino relays first, each deposit id once, as the first relay to give it gave it', async () => {
    const of_cumino = a_scripted_transport({
      collect: (mailbox) =>
        Promise.resolve(
          mailbox.relays[0] === cumino_a
            ? [a_found('1'), a_found('2')]
            : [a_found('3'), a_found('1', 'the-same-id-again')],
        ),
    })
    const of_nostr = a_scripted_transport({
      collect: () => Promise.resolve([a_found('4'), a_found('2', 'again'), a_found('5')]),
    })
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    const collected = await transports.collect(a_mailbox([nostr_x, cumino_a, cumino_b]))
    expect(collected).toEqual([
      a_found('1'),
      a_found('2'),
      a_found('3'),
      a_found('4'),
      a_found('5'),
    ])
    expect(ids_of(collected)).toEqual(['1', '2', '3', '4', '5'])
  })

  test('the same envelope at a Cumino relay and a Nostr relay comes twice, under two ids: the entry meets the second as a duplicate', async () => {
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: a_scripted_transport({
        collect: () => Promise.resolve([a_found('deposit-1', 'the-envelope')]),
      }).transports,
      of_nostr: a_scripted_transport({
        collect: () => Promise.resolve([a_found('wrap-1', 'the-envelope')]),
      }).transports,
    })
    const collected = await transports.collect(a_mailbox([cumino_a, nostr_x]))
    expect(ids_of(collected)).toEqual(['deposit-1', 'wrap-1'])
  })

  test('a relay that fails and one that answers: what the answering one gives', async () => {
    const of_cumino = a_scripted_transport({
      collect: () => Promise.reject(an_abort('the Cumino relay is down')),
    })
    const of_nostr = a_scripted_transport({
      collect: () => Promise.resolve([a_found('1'), a_found('2')]),
    })
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    expect(ids_of(await transports.collect(a_mailbox([cumino_a, nostr_x])))).toEqual(['1', '2'])
  })

  test('the Nostr relays fail and a Cumino relay answers with nothing: nothing, and no fault', async () => {
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: a_scripted_transport({ collect: () => Promise.resolve([]) }).transports,
      of_nostr: a_scripted_transport({
        collect: () => Promise.reject(an_abort('no Nostr relay answered')),
      }).transports,
    })
    expect(await transports.collect(a_mailbox([cumino_a, nostr_x]))).toEqual([])
  })

  test("every relay fails: the first fault is thrown, a Cumino relay's before the Nostr relays", async () => {
    const first = an_abort('the first Cumino relay is down')
    const of_cumino = a_scripted_transport({
      collect: (mailbox) =>
        Promise.reject(mailbox.relays[0] === cumino_a ? first : an_abort('the second is down')),
    })
    const of_nostr = a_scripted_transport({
      collect: () => Promise.reject(an_abort('no Nostr relay answered')),
    })
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    await expect(transports.collect(a_mailbox([nostr_x, cumino_a, cumino_b]))).rejects.toBe(first)
    expect(of_cumino.collects).toHaveLength(2)
    expect(of_nostr.collects).toHaveLength(1)
  })

  test('the relays are read at once: a relay slower than the others is waited for while the wait lasts', async () => {
    const slow = a_promise_to_settle<readonly ADeposit[]>()
    const of_cumino = a_scripted_transport({ collect: () => slow.promise })
    const of_nostr = a_scripted_transport({ collect: () => Promise.resolve([a_found('n1')]) })
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    const collecting = transports.collect(a_mailbox([cumino_a, nostr_x]))
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 5)
    })
    expect(of_cumino.collects).toHaveLength(1)
    expect(of_nostr.collects).toHaveLength(1)
    slow.resolve([a_found('c1')])
    expect(ids_of(await collecting)).toEqual(['c1', 'n1'])
  })

  describe('a relay slower than the wait', () => {
    /** Two relays: Cumino's answers at once, by its pass; the Nostr one when the story says; the wait ends when it says. */
    const a_story = () => {
      const slow: PromiseWithResolvers<readonly ADeposit[]>[] = []
      const waits: PromiseWithResolvers<undefined>[] = []
      const asked: number[] = []
      let pass = 0
      const of_cumino = a_scripted_transport({
        collect: () => {
          pass += 1
          return Promise.resolve([a_found(`c${String(pass)}`)])
        },
      })
      const of_nostr = a_scripted_transport({
        collect: () => {
          const read = a_promise_to_settle<readonly ADeposit[]>()
          slow.push(read)
          return read.promise
        },
      })
      const transports = the_transports_by_relay({
        elapsed: async (milliseconds) => {
          asked.push(milliseconds)
          const wait = a_promise_to_settle<undefined>()
          waits.push(wait)
          await wait.promise
        },
        of_cumino: of_cumino.transports,
        of_nostr: of_nostr.transports,
      })
      return { of_cumino, of_nostr, transports, slow, waits, asked }
    }
    const a_moment = () =>
      new Promise<void>((resolve) => {
        setTimeout(resolve, 5)
      })
    const mailbox = a_mailbox([cumino_a, nostr_x])

    test('the others are given once the wait ends; its answer comes with a later collect, which does not wait for it nor ask it again', async () => {
      const story = a_story()
      const first = story.transports.collect(mailbox)
      let given = false
      void first.then(() => {
        given = true
      })
      await a_moment()
      expect(given).toBe(false)
      expect(story.asked).toEqual([how_long_a_collect_waits])
      story.waits[0]?.resolve(undefined)
      expect(ids_of(await first)).toEqual(['c1'])

      // Still under way: the second collect ends with no wait passed.
      expect(ids_of(await story.transports.collect(mailbox))).toEqual(['c2'])
      expect(story.of_nostr.collects).toHaveLength(1)

      // Its answer there: the third gives it, and the fourth asks again.
      story.slow[0]?.resolve([a_found('n1')])
      await a_moment()
      expect(ids_of(await story.transports.collect(mailbox))).toEqual(['c3', 'n1'])
      const fourth = story.transports.collect(mailbox)
      expect(story.of_nostr.collects).toHaveLength(2)
      story.slow[1]?.resolve([a_found('n1'), a_found('n2')])
      expect(ids_of(await fourth)).toEqual(['c4', 'n1', 'n2'])
    })

    test('a fault that comes late is no fault of the collects, and the relay is asked again', async () => {
      const story = a_story()
      const first = story.transports.collect(mailbox)
      story.waits[0]?.resolve(undefined)
      expect(ids_of(await first)).toEqual(['c1'])
      story.slow[0]?.reject(an_abort('unheard'))
      await a_moment()
      expect(ids_of(await story.transports.collect(mailbox))).toEqual(['c2'])
      const third = story.transports.collect(mailbox)
      expect(story.of_nostr.collects).toHaveLength(2)
      story.slow[1]?.resolve([a_found('n1')])
      expect(ids_of(await third)).toEqual(['c3', 'n1'])
    })

    test('each mailbox has its own read of a relay', async () => {
      const story = a_story()
      const first = story.transports.collect(mailbox)
      story.waits[0]?.resolve(undefined)
      await first
      const of_another = story.transports.collect({ ...mailbox, deposit_address: 'E' })
      expect(story.of_nostr.collects.map((each) => each.deposit_address)).toEqual(['D', 'E'])
      story.slow[1]?.resolve([a_found('e1')])
      expect(ids_of(await of_another)).toEqual(['c2', 'e1'])
    })

    test('the only relay that can answer is waited for, however long', async () => {
      const slow = a_promise_to_settle<readonly ADeposit[]>()
      const transports = the_transports_by_relay({
        elapsed: () => Promise.resolve(),
        of_cumino: a_scripted_transport({
          collect: () => Promise.reject(an_abort('the Cumino relay is down')),
        }).transports,
        of_nostr: a_scripted_transport({ collect: () => slow.promise }).transports,
      })
      let given = false
      const collecting = transports.collect(mailbox)
      void collecting.then(() => {
        given = true
      })
      await a_moment()
      expect(given).toBe(false)
      slow.resolve([a_found('n1')])
      expect(ids_of(await collecting)).toEqual(['n1'])
    })
  })

  test('no relay: a collect that throws, asking nothing of either transport', async () => {
    const of_cumino = a_scripted_transport()
    const of_nostr = a_scripted_transport()
    const transports = the_transports_by_relay({
      elapsed: no_time,
      of_cumino: of_cumino.transports,
      of_nostr: of_nostr.transports,
    })
    await expect(transports.collect(a_mailbox([]))).rejects.toThrow(/no relay/)
    expect(of_cumino.collects).toEqual([])
    expect(of_nostr.collects).toEqual([])
  })
})
