// Messaging's part, the chat (MSG-7, MSG-6, MSG-13, MSG-15; part M5 of
// messaging, drawn anew in U5), imported from its package as the composition
// root imports it, drawn by the kernel in its two slots and answered by the
// chats of a story through the kernel's fence and her node's door: stories
// 10, 11 and 19 of messaging's README, on the screens. The line on a
// contact's row (the hour, where hers stands as a glyph named for a screen
// reader, the words, the badge) and on a contact's screen; the conversation
// on the whole screen (its bubbles, runs and tails, days, the line where the
// unread begin, the stages in words only where they tell her something, the
// details in their sheet, «Invia di nuovo», the field, the older pages, why
// her message waits); the name in the bar, which opens the contact's card;
// what a screen reader is told.

import * as ui_value from '@q-mino/domains/ui/_value.ts'
import { afterEach, describe, expect, test } from 'vitest'
import {
  a_phone_of_a_story,
  messaging_carried,
  messaging_seen,
  messaging_words,
  minutes_after_ten,
  mine,
  the_chats_of_a_story,
  theirs,
  type AChatOfAStory,
  type a_stage_of_a_story,
  type TheChatsOfAStory,
} from '../../src/the_node_of_a_story/index.ts'
import {
  a_device_of_test,
  a_node_of_test,
  opens_the_app,
  ten_in_rome,
  texts,
  the_button,
  the_title,
  until,
  type TheAppOpened,
  type WhatTheNodeHolds,
} from './harness.tsx'

const words = texts.screens
const the_slot = words.common.the_points.the_slot
/** The ids the kernel draws for the parts' exchanges, in order. */
const the_ids = Array.from({ length: 400 }, (_, at) => `P${String(at + 1)}`)
let opened: TheAppOpened | undefined
afterEach(() => {
  opened?.closes()
  opened = undefined
})

const bruno = ui_value.a_contact_seen.parse({
  bond: 'L_b',
  name: 'Bruno',
  introduced_as: 'Bruno',
  confirmation: { state: 'received', at: ten_in_rome },
})

const carla = ui_value.a_contact_seen.parse({
  bond: 'L_c',
  name: 'Carla',
  introduced_as: 'Carla',
  confirmation: { state: 'received', at: ten_in_rome },
})

/** Anna, her bonds with Bruno and Carla; messaging active, offered to both. */
const anna: Partial<WhatTheNodeHolds> = {
  faces: [{ face: 'F_a', name: 'Anna' }],
  the_active_face: 'F_a',
  contacts: [bruno, carla],
  cards: [
    ui_value.a_contact_card.parse({
      ...bruno,
      handshake: { way: 'in_person', at: ten_in_rome },
      their_relays: [],
    }),
  ],
  extensions: [messaging_seen('active')],
  offers: [{ extension: 'messaging', bonds: ['L_b', 'L_c'] }],
  offered: [{ bond: 'L_b', offered: [{ extension: 'messaging', majors: [1] }] }],
}

/** The app opened on Anna's contacts, its chats the story's, on a phone of the story. */
const opens = (chats: TheChatsOfAStory, network: 'online' | 'offline' = 'online'): TheAppOpened => {
  const node = a_node_of_test(anna, chats.answers)
  opened = opens_the_app({
    node: node.node,
    device: a_device_of_test(the_ids),
    words: { messaging: messaging_words },
    the_parts: messaging_carried(a_phone_of_a_story(network)),
  })
  return opened
}

/** An element found, or a failure that says what is missing. */
const the_one = (within: ParentNode, selector: string): HTMLElement => {
  const found = within.querySelector<HTMLElement>(selector)
  if (found === null) throw new Error(`no "${selector}"`)
  return found
}

/** The row of her contacts whose title holds this name. */
const the_row = (app: TheAppOpened, name: string): HTMLElement => {
  const row = [...app.shown().querySelectorAll<HTMLElement>('li.person-row')].find(
    (li) => li.querySelector(':scope > [data-part="title"]')?.textContent === name,
  )
  if (row === undefined) throw new Error(`no row "${name}"`)
  return row
}

/** The text of an element, its spaces as one. */
const the_text_of = (element: Element | null | undefined): string =>
  (element?.textContent ?? '').replace(/\s+/g, ' ').trim()

/** The line of a contact's row, once the chat is read. */
const the_line_of = (app: TheAppOpened, name: string): HTMLElement | null =>
  the_row(app, name).querySelector<HTMLElement>(
    '.the-chat[data-where="on_a_row"], .the-chat[data-where="in_its_place"]',
  )

/** The part of a line on a row, by its area. */
const the_area = (app: TheAppOpened, name: string, area: string): HTMLElement | null =>
  the_line_of(app, name)?.querySelector<HTMLElement>(`[data-area="${area}"]`) ?? null

/** She takes the chat of a contact's row to the whole screen; the conversation, once drawn. */
const opens_the_conversation = async (app: TheAppOpened, name: string): Promise<HTMLElement> => {
  await until(() => {
    expect(the_line_of(app, name)?.dataset['state']).not.toBe('reading')
  })
  const slot = the_one(the_row(app, name), '.slot')
  the_button(slot, the_slot.takes_the_screen).click()
  await until(() => {
    expect(slot.dataset['state']).toBe('on_the_whole_screen')
    expect(slot.querySelector('.the-chat[data-where="on_the_whole_screen"]')).not.toBeNull()
  })
  return slot
}

/** The bubbles of a conversation, in their order. */
const the_bubbles_of = (slot: HTMLElement): readonly HTMLElement[] => [
  ...slot.querySelectorAll<HTMLElement>('li.bubble'),
]

/** The text of a bubble. */
const the_text_of_a_bubble = (bubble: Element): string =>
  the_text_of(bubble.querySelector('[data-part="text"]'))

/** The glyph of a bubble, where its stage stands. */
const the_glyph_of = (bubble: Element): Element | null =>
  bubble.querySelector('[data-part="meta"] svg.icon')

/**
 * A bubble as a screen reader reads it: who and when, its text, the stage if
 * drawn in words, then the glyph's name when it stands alone; its hour, for
 * the eye, is not read.
 */
const as_read = (bubble: Element): string =>
  [
    the_text_of(bubble.querySelector(':scope > .for-a-screen-reader')),
    the_text_of_a_bubble(bubble),
    the_text_of(bubble.querySelector('[data-part="stage"]')),
    the_glyph_of(bubble)?.getAttribute('aria-label') ?? '',
  ]
    .filter((one) => one !== '')
    .join(' ')

/** The messages of a conversation, each as a screen reader reads it, in their order. */
const the_messages_of = (slot: HTMLElement): readonly string[] => the_bubbles_of(slot).map(as_read)

/** She taps a bubble, to open its details. */
const taps = (bubble: HTMLElement): void => {
  the_one(bubble, 'button[data-part="opens"]').click()
}

/** The details open in a conversation's slot, once drawn. */
const the_details_of = (slot: HTMLElement): HTMLElement =>
  the_one(slot, 'dialog.sheet[data-part="details"][open]')

/** The annotations of the details open, each term and what it says. */
const the_annotations_of = (details: HTMLElement): readonly string[] =>
  [...details.querySelectorAll('dl[data-part="annotations"] > dt')].map(
    (dt) => `${the_text_of(dt)}: ${the_text_of(dt.nextElementSibling)}`,
  )

/** She types in the conversation's field. */
const writes_in = (slot: HTMLElement, text: string): HTMLTextAreaElement => {
  const field = slot.querySelector<HTMLTextAreaElement>('textarea[name="the_message"]')
  if (field === null) throw new Error('no field')
  field.focus()
  field.value = text
  field.dispatchEvent(new Event('input', { bubbles: true }))
  return field
}

/** The round «Invia» of the conversation. */
const the_send_of = (slot: HTMLElement): HTMLButtonElement => {
  const send = slot.querySelector<HTMLButtonElement>('form.composer button[data-part="send"]')
  if (send === null) throw new Error('no «Invia»')
  return send
}

/** The asked leaves of the chats, by their name. */
const asked_of = (chats: TheChatsOfAStory, use_case: string) =>
  chats.asked().filter((one) => one.use_case === use_case)

/** Bruno's chat, his bond `L_b`. */
const bruno_s = (messages: AChatOfAStory['messages'], read_up_to = 0): AChatOfAStory => ({
  bond: 'L_b',
  messages,
  read_up_to,
})

/** The seven stages of hers: the stage, its word in a bubble, its word in a line, its glyph, whether it went wrong. */
const the_seven_stages: readonly {
  readonly stage: a_stage_of_a_story
  readonly in_a_bubble: string
  readonly in_a_line: string
  readonly glyph: string
  readonly fault: boolean
}[] = [
  {
    stage: { stage: 'on_its_way' },
    in_a_bubble: 'in attesa',
    in_a_line: 'in attesa',
    glyph: 'clock',
    fault: false,
  },
  {
    stage: { stage: 'delivered', at: minutes_after_ten(-1) },
    in_a_bubble: 'consegnato',
    in_a_line: 'consegnato',
    glyph: 'check_check',
    fault: false,
  },
  {
    stage: { stage: 'no_receipt', at: minutes_after_ten(-1) },
    in_a_bubble: 'nessuna conferma dopo 7 giorni',
    in_a_line: 'nessuna conferma',
    glyph: 'circle_alert',
    fault: true,
  },
  {
    stage: { stage: 'could_not_be_delivered', at: minutes_after_ten(-1) },
    in_a_bubble: 'non consegnato',
    in_a_line: 'non consegnato',
    glyph: 'circle_alert',
    fault: true,
  },
  {
    stage: { stage: 'called_off', at: minutes_after_ten(-1) },
    in_a_bubble: 'annullato',
    in_a_line: 'annullato',
    glyph: 'circle_minus',
    fault: false,
  },
  {
    stage: { stage: 'held' },
    in_a_bubble: 'non partito',
    in_a_line: 'non partito',
    glyph: 'circle_alert',
    fault: true,
  },
  {
    stage: { stage: 'put_aside' },
    in_a_bubble: 'lasciato perdere',
    in_a_line: 'lasciato perdere',
    glyph: 'circle_minus',
    fault: false,
  },
]

describe('the chat on a contact’s row (story 11, MSG-15)', () => {
  test('the row of Bruno’s contact: the last message and two to read in a badge; read in the conversation, none; the bar names the contact with her face', async () => {
    const chats = the_chats_of_a_story([
      bruno_s([
        mine('M1', 1, 'dove sei?', minutes_after_ten(-30), {
          stage: 'delivered',
          at: minutes_after_ten(-29),
        }),
      ]),
    ])
    const app = opens(chats)
    await until(() => {
      expect(the_line_of(app, 'Bruno')?.classList.contains('row-areas')).toBe(true)
      // On a row the line fills the row's areas (WEB-35): the hour as an instant, hers where it stands then the words.
      const hour = the_area(app, 'Bruno', 'meta')
      expect(hour?.tagName).toBe('TIME')
      expect(hour?.textContent).toBe('09:30')
      expect(hour?.getAttribute('datetime')).toBe(minutes_after_ten(-30))
      expect(the_text_of(the_area(app, 'Bruno', 'line'))).toBe('Tu: dove sei?')
      expect(
        the_area(app, 'Bruno', 'line')?.querySelector('[data-part="words"]')?.textContent,
      ).toBe('dove sei?')
    })
    // Hers last: no badge.
    expect(the_area(app, 'Bruno', 'end')).toBeNull()
    // Carla's chat has no message yet: told in the line.
    expect(the_text_of(the_area(app, 'Carla', 'line'))).toBe('Ancora nessun messaggio')
    // Bruno writes twice while her contacts are open.
    chats.change('L_b', (chat) => ({
      ...chat,
      messages: [
        ...chat.messages,
        theirs('B1', 2, 'arrivo', minutes_after_ten(-5), minutes_after_ten(-35)),
        theirs('B2', 3, 'sono sotto', minutes_after_ten(-1)),
      ],
    }))
    await until(() => {
      expect(the_area(app, 'Bruno', 'meta')?.textContent).toBe('09:59')
      expect(the_text_of(the_area(app, 'Bruno', 'line'))).toBe('sono sotto')
    })
    expect(the_area(app, 'Bruno', 'line')?.dataset['attend']).toBe('yes')
    // The badge: the number for the eye, what it counts for a screen reader.
    const badge = the_one(the_line_of(app, 'Bruno') ?? document, '[data-area="end"] .badge')
    expect(badge.querySelector('[aria-hidden="true"]')?.textContent).toBe('2')
    expect(the_text_of(badge.querySelector('.for-a-screen-reader'))).toBe('2 messaggi da leggere')
    // She opens the conversation from the row: all shown, read up to the second.
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(3)
      expect(asked_of(chats, 'usecase/read_a_chat')).toEqual([
        { use_case: 'usecase/read_a_chat', input: { bond: 'L_b', up_to: 'B2' } },
      ])
    })
    // The conversation names its contact at the top, in the kernel's bar (WEB-30), her face before it.
    expect(the_text_of(slot.querySelector(':scope > .bar h1'))).toBe('Bruno')
    expect(slot.querySelector(':scope > .bar .face')?.textContent).toBe('B')
    // Back in its place: none to read.
    the_button(slot, the_slot.gives_it_back).click()
    await until(() => {
      expect(the_text_of(the_area(app, 'Bruno', 'line'))).toBe('sono sotto')
      expect(the_area(app, 'Bruno', 'end')).toBeNull()
      expect(the_area(app, 'Bruno', 'line')?.dataset['attend']).toBe('no')
    })
  })

  test('opened from a row that told two to read: the line «2 messaggi da leggere» before the first of the two, ending the run before it (MSG-7)', async () => {
    const chats = the_chats_of_a_story([
      bruno_s(
        [
          mine('M1', 1, 'ci sei?', minutes_after_ten(-60), {
            stage: 'delivered',
            at: minutes_after_ten(-59),
          }),
          theirs('B1', 2, 'eccomi', minutes_after_ten(-50)),
          theirs('B2', 3, 'sono in ritardo', minutes_after_ten(-40)),
          theirs('B3', 4, 'cinque minuti', minutes_after_ten(-30)),
        ],
        2,
      ),
    ])
    const app = opens(chats)
    await until(() => {
      expect(
        the_one(the_line_of(app, 'Bruno') ?? document, '[data-area="end"] .badge').textContent,
      ).toContain('2')
    })
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(4)
    })
    const line = the_one(slot, 'li.conversation-line[data-kind="to_read"]')
    expect(the_text_of(line)).toBe('2 messaggi da leggere')
    const [, first, second, third] = the_bubbles_of(slot)
    // It sits between the last read and the first of the two, and the run of theirs ends before it.
    expect(line.previousElementSibling).toBe(first)
    expect(line.nextElementSibling).toBe(second)
    expect(first?.dataset['tail']).toBe('yes')
    expect(second?.dataset['tail']).toBe('no')
    expect(third?.dataset['tail']).toBe('yes')
    // Read once shown, the line stays where it was found as the conversation opened.
    await until(() => {
      expect(asked_of(chats, 'usecase/read_a_chat')).toEqual([
        { use_case: 'usecase/read_a_chat', input: { bond: 'L_b', up_to: 'B3' } },
      ])
    })
    expect(slot.querySelectorAll('li.conversation-line[data-kind="to_read"]')).toHaveLength(1)
  })

  test('the last message of hers in each of the seven stages: where it stands as a glyph named for a screen reader, «Tu:» before it (MSG-13)', async () => {
    const chats = the_chats_of_a_story([
      bruno_s([mine('M1', 1, 'Ciao Bruno', minutes_after_ten(-60))]),
    ])
    const app = opens(chats)
    for (const { stage, in_a_line, glyph, fault } of the_seven_stages) {
      chats.change('L_b', (chat) => ({
        ...chat,
        messages: [mine('M1', 1, 'Ciao Bruno', minutes_after_ten(-60), stage)],
      }))
      await until(() => {
        const the_stage = the_one(
          the_line_of(app, 'Bruno') ?? document,
          '[data-area="line"] > span[data-part="stage"]',
        )
        expect(the_stage.dataset['stage']).toBe(stage.stage)
        expect(the_stage.dataset['state']).toBe(fault ? 'fault' : 'fine')
        expect(the_text_of(the_stage.querySelector('.for-a-screen-reader'))).toBe('Tu:')
        const icon = the_one(the_stage, 'svg.icon')
        expect(icon.dataset['glyph']).toBe(glyph)
        expect(icon.getAttribute('role')).toBe('img')
        expect(icon.getAttribute('aria-label')).toBe(in_a_line)
        // The stage's word is a name, not text: the line reads «Tu: » and the words.
        expect(the_text_of(the_area(app, 'Bruno', 'line'))).toBe('Tu: Ciao Bruno')
      })
    }
  })
})

describe('the conversation (stories 10 and 19, MSG-7)', () => {
  test('the chat followed: its snapshot, then each change; told politely; followed again once shown again (story 10, K-4, G-2)', async () => {
    const chats = the_chats_of_a_story([
      bruno_s(
        [
          theirs('B1', 1, 'ci sei domani?', minutes_after_ten(-24 * 60)),
          mine('M1', 2, 'sì, alle 10', minutes_after_ten(-24 * 60 + 5), {
            stage: 'delivered',
            at: minutes_after_ten(-24 * 60 + 6),
          }),
          mine('M2', 3, 'dove sei?', minutes_after_ten(-10)),
        ],
        1,
      ),
    ])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(the_messages_of(slot)).toEqual([
        'Il tuo contatto, ieri alle 10:00: ci sei domani?',
        'Tu, ieri alle 10:05: sì, alle 10 consegnato',
        // The last of hers, on its way: in words, its glyph beside them.
        'Tu, oggi alle 09:50: dove sei? in attesa',
      ])
    })
    // Its list named; the days for the eye, hidden from a screen reader, which is told when with each message.
    expect(slot.querySelector('ol.conversation')?.getAttribute('aria-label')).toBe(
      'Messaggi della chat',
    )
    const days = [...slot.querySelectorAll('li.conversation-line[data-kind="day"]')]
    expect(days.map(the_text_of)).toEqual(['Ieri', 'Oggi'])
    expect(days.map((day) => day.getAttribute('aria-hidden'))).toEqual(['true', 'true'])
    // M2 delivered, and Bruno answers: each change as it comes, the newest at the bottom, told politely.
    chats.change('L_b', (chat) => ({
      ...chat,
      messages: [
        ...chat.messages.slice(0, 2),
        mine('M2', 3, 'dove sei?', minutes_after_ten(-10), {
          stage: 'delivered',
          at: minutes_after_ten(-2),
        }),
        theirs('B2', 4, 'arrivo', minutes_after_ten(-1)),
      ],
    }))
    await until(() => {
      expect(the_messages_of(slot).at(-2)).toBe('Tu, oggi alle 09:50: dove sei? consegnato')
      expect(the_messages_of(slot).at(-1)).toBe('Il tuo contatto, oggi alle 09:59: arrivo')
    })
    const status = the_one(slot, 'p.for-a-screen-reader[role="status"]')
    expect(the_text_of(status)).toBe('Nuovo messaggio: arrivo Tuo messaggio, consegnato: dove sei?')
    const follows = asked_of(chats, 'usecase/a_chat').length
    // Given back, then on the whole screen again: followed anew (G-2's remedy).
    the_button(slot, the_slot.gives_it_back).click()
    await until(() => {
      expect(slot.dataset['state']).toBe('in_its_place')
    })
    the_button(slot, the_slot.takes_the_screen).click()
    await until(() => {
      expect(asked_of(chats, 'usecase/a_chat').length).toBe(follows + 1)
      expect(the_bubbles_of(slot)).toHaveLength(4)
    })
  })

  test('empty, then written from the field: «Invia» off for spaces, the field emptied, the focus kept on it (story 19)', async () => {
    const chats = the_chats_of_a_story([])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Carla')
    await until(() => {
      expect(slot.querySelector('.empty-state[data-part="none"]')).not.toBeNull()
    })
    const empty = the_one(slot, '.empty-state[data-part="none"]')
    expect(the_text_of(empty.querySelector('h2'))).toBe('Scrivi il primo messaggio')
    expect(the_text_of(empty.querySelector('p'))).toBe(
      'Parte sigillato dal tuo telefono: lo apre solo il tuo contatto.',
    )
    // The field labelled for a screen reader; «Invia» named, off while the text is blank.
    const label = the_one(slot, 'form.composer label[data-part="field"]')
    expect(the_text_of(label.querySelector('.for-a-screen-reader'))).toBe('Messaggio')
    expect(label.querySelector('textarea')?.getAttribute('placeholder')).toBe('Scrivi un messaggio')
    const send = the_send_of(slot)
    expect(send.getAttribute('aria-label')).toBe('Invia')
    expect(send.disabled).toBe(true)
    const field = writes_in(slot, '   ')
    await until(() => {
      expect(send.disabled).toBe(true)
    })
    writes_in(slot, 'Ciao Carla')
    await until(() => {
      expect(send.disabled).toBe(false)
    })
    send.click()
    await until(() => {
      expect(asked_of(chats, 'usecase/write_a_message')).toEqual([
        { use_case: 'usecase/write_a_message', input: { bond: 'L_c', text: 'Ciao Carla' } },
      ])
      expect(the_messages_of(slot)).toEqual(['Tu, oggi alle 10:01: Ciao Carla in attesa'])
    })
    expect(slot.querySelector('.empty-state')).toBeNull()
    expect(field.value).toBe('')
    expect(document.activeElement).toBe(field)
    expect(the_text_of(slot.querySelector('form.composer [data-part="note"]'))).toBe('')
  })

  test('a message that was not written: the field takes its text back, and the note tells it politely (story 19)', async () => {
    const chats = the_chats_of_a_story([])
    // The kernel does not serve the writing.
    const refuses: TheChatsOfAStory = {
      ...chats,
      answers: async function* (served) {
        if (served.invokes.use_case === 'usecase/write_a_message') return
        yield* chats.answers(served)
      },
    }
    const app = opens(refuses)
    const slot = await opens_the_conversation(app, 'Carla')
    const field = writes_in(slot, 'Ciao Carla')
    the_send_of(slot).click()
    await until(() => {
      const note = the_one(slot, 'form.composer p[data-part="note"][role="status"]')
      expect(the_text_of(note)).toBe('Il messaggio non è stato salvato. Riprova.')
      expect(field.value).toBe('Ciao Carla')
    })
    expect(the_bubbles_of(slot)).toHaveLength(0)
  })

  test('a message not delivered, in words in its bubble; its details offer «Invia di nuovo», which writes a new message; a delivered one’s do not (story 19, MSG-13)', async () => {
    const chats = the_chats_of_a_story([
      bruno_s([
        mine('M1', 1, 'Ciao Bruno', minutes_after_ten(-7 * 24 * 60), {
          stage: 'no_receipt',
          at: minutes_after_ten(-1),
        }),
        mine('M2', 2, 'ci sei?', minutes_after_ten(-30), { stage: 'held' }),
        mine('M3', 3, 'ok', minutes_after_ten(-20), {
          stage: 'delivered',
          at: minutes_after_ten(-19),
        }),
      ]),
    ])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(3)
    })
    const [first, second, third] = the_bubbles_of(slot)
    if (first === undefined || second === undefined || third === undefined)
      throw new Error('no messages')
    // What went wrong in words, in the fault's state; what is delivered in a glyph alone.
    expect(the_text_of(first.querySelector('[data-part="stage"]'))).toBe(
      'nessuna conferma dopo 7 giorni',
    )
    expect(first.dataset['state']).toBe('fault')
    expect(the_text_of(second.querySelector('[data-part="stage"]'))).toBe('non partito')
    expect(second.dataset['state']).toBe('fault')
    expect(third.querySelector('[data-part="stage"]')).toBeNull()
    expect(third.dataset['state']).toBe('fine')
    // No gesture on the bubble itself: the details have it.
    expect(slot.querySelector('[data-part="send-again"]')).toBeNull()
    // A delivered one's details do not offer it.
    taps(third)
    await until(() => {
      expect(the_details_of(slot).querySelector('[data-part="quoted"]')?.textContent).toBe('ok')
    })
    expect(the_details_of(slot).querySelector('[data-part="send-again"]')).toBeNull()
    expect(the_details_of(slot).querySelector('[data-part="copy"]')).not.toBeNull()
    // A not delivered one's do: «Invia di nuovo» closes them and writes the same text as a new message.
    taps(first)
    await until(() => {
      expect(the_details_of(slot).querySelector('[data-part="quoted"]')?.textContent).toBe(
        'Ciao Bruno',
      )
    })
    expect(slot.querySelectorAll('dialog.sheet')).toHaveLength(1)
    const again = the_one(the_details_of(slot), 'button[data-part="send-again"]')
    expect(the_text_of(again)).toBe('Invia di nuovo')
    again.click()
    await until(() => {
      expect(asked_of(chats, 'usecase/write_a_message')).toEqual([
        { use_case: 'usecase/write_a_message', input: { bond: 'L_b', text: 'Ciao Bruno' } },
      ])
      expect(the_bubbles_of(slot)).toHaveLength(4)
      expect(slot.querySelector('dialog.sheet')).toBeNull()
    })
    // The new one is on its way at the bottom, the last of hers; the first left as it was.
    const bubbles = the_bubbles_of(slot)
    expect(the_text_of_a_bubble(bubbles[3] ?? slot)).toBe('Ciao Bruno')
    expect(bubbles[3]?.dataset['stage']).toBe('on_its_way')
    expect(bubbles[0]?.dataset['stage']).toBe('no_receipt')
  })

  test('her messages in each of the seven stages: where it stands, in words only where it tells her something, its glyph named otherwise (story 19, MSG-13)', async () => {
    const chats = the_chats_of_a_story([
      bruno_s(
        the_seven_stages.map(({ stage }, at) =>
          mine(
            `M${String(at + 1)}`,
            at + 1,
            `messaggio ${String(at + 1)}`,
            minutes_after_ten(-10 + at),
            stage,
          ),
        ),
      ),
    ])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(the_seven_stages.length)
    })
    /** Each bubble: its stage and state, the stage in words if drawn, its glyph, and the glyph's name if it stands alone. */
    const seen = () =>
      the_bubbles_of(slot).map((bubble) => [
        bubble.dataset['stage'],
        bubble.dataset['state'],
        bubble.querySelector('[data-part="stage"]')?.textContent ?? null,
        the_glyph_of(bubble)?.getAttribute('data-glyph'),
        the_glyph_of(bubble)?.getAttribute('aria-label') ?? null,
        the_glyph_of(bubble)?.getAttribute('role') ?? null,
      ])
    // On its way, but not the last of hers: not in words (it is not what she waits on); delivered never; the other five always.
    expect(seen()).toEqual(
      the_seven_stages.map(({ stage, in_a_bubble, glyph, fault }) => {
        const in_words = stage.stage !== 'on_its_way' && stage.stage !== 'delivered'
        return [
          stage.stage,
          fault ? 'fault' : 'fine',
          in_words ? in_a_bubble : null,
          glyph,
          in_words ? null : in_a_bubble,
          in_words ? null : 'img',
        ]
      }),
    )
    // «Invia di nuovo» in the details of every one but on its way and delivered; one sheet at a time.
    const offered: boolean[] = []
    for (const bubble of the_bubbles_of(slot)) {
      taps(bubble)
      await until(() => {
        expect(the_details_of(slot).querySelector('[data-part="quoted"]')?.textContent).toBe(
          the_text_of_a_bubble(bubble),
        )
      })
      expect(slot.querySelectorAll('dialog.sheet')).toHaveLength(1)
      offered.push(the_details_of(slot).querySelector('[data-part="send-again"]') !== null)
    }
    expect(offered).toEqual([false, false, true, true, true, true, true])
    // On its way, the last of hers: in words, its glyph hidden from a screen reader beside them.
    chats.change('L_b', (chat) => ({
      ...chat,
      messages: [
        mine('M1', 1, 'prima', minutes_after_ten(-10)),
        mine('M2', 2, 'seconda', minutes_after_ten(-9)),
      ],
    }))
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(2)
    })
    const [one, two] = the_bubbles_of(slot)
    expect(one?.querySelector('[data-part="stage"]')).toBeNull()
    expect(the_glyph_of(one ?? slot)?.getAttribute('aria-label')).toBe('in attesa')
    expect(the_text_of(two?.querySelector('[data-part="stage"]'))).toBe('in attesa')
    expect(the_glyph_of(two ?? slot)?.getAttribute('aria-hidden')).toBe('true')
    expect(the_glyph_of(two ?? slot)?.hasAttribute('aria-label')).toBe(false)
  })

  test('the details of a message at a tap, one at a time: theirs what her node can tell, hers where it stands; «Copia il testo» closes them and says it passed (story 19, MSG-6)', async () => {
    const chats = the_chats_of_a_story([
      bruno_s([
        theirs('B1', 1, 'arrivo', minutes_after_ten(15), minutes_after_ten(-30)),
        mine('M1', 2, 'ok', minutes_after_ten(16), {
          stage: 'delivered',
          at: minutes_after_ten(20),
        }),
      ]),
    ])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(2)
    })
    const [his, hers] = the_bubbles_of(slot)
    if (his === undefined || hers === undefined) throw new Error('no messages')
    // Each bubble has its gesture, named; none of the details is drawn before a tap.
    for (const bubble of [his, hers])
      expect(bubble.querySelector('button[data-part="opens"]')?.getAttribute('aria-label')).toBe(
        'Dettagli del messaggio',
      )
    expect(slot.querySelector('dialog.sheet')).toBeNull()
    taps(his)
    await until(() => {
      expect(slot.querySelector('dialog.sheet[data-part="details"][open]')).not.toBeNull()
    })
    const his_details = the_details_of(slot)
    expect(the_text_of(his_details.querySelector('h2'))).toBe('Dettagli del messaggio')
    expect(the_text_of(his_details.querySelector('p[data-part="quoted"]'))).toBe('arrivo')
    expect(the_annotations_of(his_details)).toEqual([
      'Ricevuto: oggi alle 10:15, secondo il tuo telefono',
      'Ora dichiarata: oggi alle 09:30, secondo il suo telefono',
      'Firma: Valida: è di un tuo contatto',
      'Casella: Quella del vostro legame',
    ])
    // Not hers to send again: only «Copia il testo».
    expect(his_details.querySelector('[data-part="send-again"]')).toBeNull()
    // A tap on her bubble opens hers, and his goes: one at a time.
    taps(hers)
    await until(() => {
      expect(the_details_of(slot).querySelector('p[data-part="quoted"]')?.textContent).toBe('ok')
    })
    expect(slot.querySelectorAll('dialog.sheet')).toHaveLength(1)
    expect(the_annotations_of(the_details_of(slot))).toEqual([
      'Stato: Consegnato. La conferma del tuo contatto è arrivata.',
      'Scritto: oggi alle 10:16',
      'Aggiornato: oggi alle 10:20, secondo il tuo telefono',
    ])
    // Escape closes them, and what is under stays as it was.
    the_details_of(slot).dispatchEvent(new Event('cancel', { cancelable: true }))
    await until(() => {
      expect(slot.querySelector('dialog.sheet')).toBeNull()
    })
    expect(the_bubbles_of(slot)).toHaveLength(2)
    // «Copia il testo» closes them and a word passes.
    taps(his)
    await until(() => {
      expect(slot.querySelector('dialog.sheet[open]')).not.toBeNull()
    })
    expect(slot.querySelector('p.passing-word')).toBeNull()
    the_one(the_details_of(slot), 'button[data-part="copy"]').click()
    await until(() => {
      expect(slot.querySelector('dialog.sheet')).toBeNull()
      expect(the_text_of(slot.querySelector('p.passing-word'))).toBe('Testo copiato')
    })
    expect(slot.querySelector('p.passing-word')?.getAttribute('role')).toBe('status')
  })

  test('a long text whole; with no network, the conversation tells it once in its own line and no note stands over the field (story 19)', async () => {
    const long = 'Una lettera lunga. '.repeat(200).trim()
    const chats = the_chats_of_a_story([bruno_s([mine('M1', 1, long, minutes_after_ten(-1))])])
    const app = opens(chats, 'offline')
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(slot.querySelector('li.bubble [data-part="text"]')?.textContent).toBe(long)
    })
    // Offline, and one waits: told in the list, after the messages, not over the field.
    const told = slot.querySelectorAll('li.conversation-line[data-kind="told"]')
    expect(told).toHaveLength(1)
    expect(told[0]?.getAttribute('data-told')).toBe('no_network')
    expect(the_text_of(told[0])).toBe('Senza rete: i messaggi partono appena torna.')
    expect(slot.querySelector('ol.conversation')?.lastElementChild).toBe(told[0])
    expect(slot.querySelectorAll('[data-state="no_network"]')).toHaveLength(0)
    expect(the_text_of(slot.querySelector('form.composer [data-part="note"]'))).toBe('')
    // Its details say why it waits.
    taps(the_bubbles_of(slot)[0] ?? slot)
    await until(() => {
      expect(the_annotations_of(the_details_of(slot))[0]).toBe(
        'Stato: In attesa. Il telefono non ha rete: parte appena torna.',
      )
    })
  })

  test('a long chat a page at a time, the newest first; «Messaggi precedenti» shows the older ones (story 19, K-9)', async () => {
    const many = Array.from({ length: 120 }, (_, at) =>
      at % 2 === 0
        ? theirs(
            `B${String(at)}`,
            at + 1,
            `messaggio ${String(at + 1)}`,
            minutes_after_ten(at - 200),
          )
        : mine(
            `M${String(at)}`,
            at + 1,
            `messaggio ${String(at + 1)}`,
            minutes_after_ten(at - 200),
            {
              stage: 'delivered',
              at: minutes_after_ten(at - 199),
            },
          ),
    )
    const chats = the_chats_of_a_story([bruno_s(many, 120)])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(50)
    })
    expect(the_text_of_a_bubble(the_bubbles_of(slot)[0] ?? slot)).toBe('messaggio 71')
    the_button(slot, 'Messaggi precedenti').click()
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(100)
    })
    the_button(slot, 'Messaggi precedenti').click()
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(120)
    })
    expect(slot.querySelector('button[data-part="older"]')).toBeNull()
  })

  test('runs and tails: of consecutive messages of the same person and day, only the last has the tail (UX-R5)', async () => {
    const chats = the_chats_of_a_story([
      bruno_s(
        [
          // Yesterday at 23:00, then today: the same person, another day.
          theirs('B0', 1, 'buonanotte', minutes_after_ten(-11 * 60)),
          theirs('B1', 2, 'buongiorno', minutes_after_ten(-30)),
          theirs('B2', 3, 'ci sei?', minutes_after_ten(-20)),
          mine('M1', 4, 'sì', minutes_after_ten(-10), {
            stage: 'delivered',
            at: minutes_after_ten(-9),
          }),
          mine('M2', 5, 'dimmi', minutes_after_ten(-9), {
            stage: 'delivered',
            at: minutes_after_ten(-8),
          }),
          mine('M3', 6, 'tutto bene?', minutes_after_ten(-8), {
            stage: 'delivered',
            at: minutes_after_ten(-7),
          }),
        ],
        3,
      ),
    ])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(6)
    })
    expect(
      the_bubbles_of(slot).map((bubble) => [
        the_text_of_a_bubble(bubble),
        bubble.dataset['whose'],
        bubble.dataset['tail'],
      ]),
    ).toEqual([
      ['buonanotte', 'theirs', 'yes'],
      ['buongiorno', 'theirs', 'no'],
      ['ci sei?', 'theirs', 'yes'],
      ['sì', 'mine', 'no'],
      ['dimmi', 'mine', 'no'],
      ['tutto bene?', 'mine', 'yes'],
    ])
  })
})

describe('why her message waits, told where it happens (UX-R7)', () => {
  /** The `told` lines of a conversation. */
  const told_in = (slot: HTMLElement): readonly Element[] => [
    ...slot.querySelectorAll('li.conversation-line[data-kind="told"]'),
  ]

  test('none of hers ever delivered and one has waited a minute: Cumino’s silence, told whole, last in the list', async () => {
    const chats = the_chats_of_a_story([
      bruno_s([mine('M1', 1, 'Ciao Bruno, ci sei?', minutes_after_ten(-5))]),
    ])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(told_in(slot)).toHaveLength(1)
    })
    const [line] = told_in(slot)
    expect(line?.getAttribute('data-told')).toBe('silence')
    expect(the_text_of(line)).toBe(
      'Il tuo contatto riceve i messaggi quando apre Cumino con Messaggi acceso. Cumino non sa dirti se li ha visti.',
    )
    expect(slot.querySelector('ol.conversation')?.lastElementChild).toBe(line)
  })

  test('one of hers was delivered before, and another waits a minute: the brief «In attesa che il tuo contatto apra Cumino.»', async () => {
    const chats = the_chats_of_a_story([
      bruno_s([
        mine('M1', 1, 'Ciao Bruno', minutes_after_ten(-60 * 24), {
          stage: 'delivered',
          at: minutes_after_ten(-60 * 24 + 1),
        }),
        mine('M2', 2, 'ci sei?', minutes_after_ten(-5)),
      ]),
    ])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(told_in(slot)).toHaveLength(1)
    })
    expect(told_in(slot)[0]?.getAttribute('data-told')).toBe('waiting')
    expect(the_text_of(told_in(slot)[0])).toBe('In attesa che il tuo contatto apra Cumino.')
  })

  test('before a minute: nothing is told, and the message is on its way as any', async () => {
    const chats = the_chats_of_a_story([
      bruno_s([mine('M1', 1, 'Ciao Bruno', minutes_after_ten(-0.5))]),
    ])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Bruno')
    await until(() => {
      expect(the_bubbles_of(slot)).toHaveLength(1)
    })
    expect(told_in(slot)).toHaveLength(0)
    expect(the_bubbles_of(slot)[0]?.dataset['stage']).toBe('on_its_way')
  })
})

describe('the name in the bar of the conversation (WEB-30)', () => {
  test('a tap on the contact’s name gives the screen back and opens her card; the chat is there, in its line, on her screen', async () => {
    const chats = the_chats_of_a_story([
      bruno_s([theirs('B1', 1, 'ciao', minutes_after_ten(-3))], 1),
    ])
    const app = opens(chats)
    const slot = await opens_the_conversation(app, 'Bruno')
    the_one(slot, ':scope > .bar h1 button[data-part="opens"]').click()
    await until(() => {
      expect(slot.dataset['state']).toBe('in_its_place')
      expect(the_title(app)).toBe('Bruno')
      // The home kept under the card.
      expect(app.root.querySelectorAll('main > div')).toHaveLength(2)
    })
    await until(() => {
      const on_her_screen = app
        .shown()
        .querySelector('.slot[data-place="a_bond"] .the-chat[data-where="in_its_place"]')
      expect(on_her_screen?.getAttribute('data-state')).toBe('read')
      expect(the_text_of(on_her_screen?.querySelector('[data-area="line"]'))).toBe('ciao')
    })
    // Back: her contacts, with the conversation given back.
    the_button(app.shown(), words.common.back).click()
    await until(() => {
      expect(the_title(app)).toBe(words.my_contacts.title)
    })
  })
})
