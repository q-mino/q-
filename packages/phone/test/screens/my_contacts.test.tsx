// Her contacts and the way, rendered (UI-5, UI-1; stories 3, 7, 8 of `ui`'s
// README): her contacts as the home draws them since U4 (a list of chats:
// the rows in the order of their last activity, a face and a title that open
// the card, the proposal to turn on an extension, the bell, the menu and the
// sheet of a new contact), the screens opened on top and closed by back.

import { signal, type Signal } from '@preact/signals'
import type { APartsComponent, ThePartsOfTheApp } from '@q-mino/adapters-web/screens'
import * as zz from '@q-mino/domains/library'
import * as ui_value from '@q-mino/domains/ui/_value.ts'
import * as user_value from '@q-mino/domains/user/_value.ts'
import { afterEach, describe, expect, test } from 'vitest'
import {
  greetings_carried,
  greetings_seen,
  greetings_words,
  messaging_seen,
} from '../../src/the_node_of_a_story/index.ts'
import {
  a_device_of_test,
  a_node_of_test,
  has_a_button,
  opens_the_app,
  taps_the_face_of,
  takes_a_way_to_a_new_contact,
  ten_in_rome,
  texts,
  the_bell,
  the_button,
  the_row_of,
  the_title,
  the_words,
  until,
  type TheAppOpened,
  type WhatTheNodeHolds,
} from './harness.tsx'

const words = texts.screens
let opened: TheAppOpened | undefined
afterEach(() => {
  opened?.closes()
  opened = undefined
})

/** Anna, her face F_a "Anna", the face she acts as. */
const anna: Partial<WhatTheNodeHolds> = {
  faces: [{ face: 'F_a', name: 'Anna' }],
  the_active_face: 'F_a',
}

/** An instant of the story's day, in minutes after its ten o'clock in Rome (09:00 UTC). */
const at = (minutes: number) =>
  zz.date_time.parse(new Date(Date.parse(ten_in_rome) + minutes * 60_000).toISOString())

const bruno = ui_value.a_contact_seen.parse({
  bond: 'L_b',
  name: 'Bruno',
  introduced_as: 'Bruno',
  confirmation: { state: 'received', at: ten_in_rome },
  handshake_at: at(-60),
})

const carla = ui_value.a_contact_seen.parse({
  bond: 'L_c',
  name: 'Carla R.',
  introduced_as: 'Carla',
  confirmation: { state: 'awaited' },
  handshake_at: at(-120),
})

const dario = ui_value.a_contact_seen.parse({
  bond: 'L_d',
  name: 'Dario',
  introduced_as: 'D.',
  confirmation: { state: 'received', at: ten_in_rome },
  handshake_at: at(-180),
})

const bruno_s_card = ui_value.a_contact_card.parse({
  bond: bruno.bond,
  name: bruno.name,
  introduced_as: bruno.introduced_as,
  confirmation: bruno.confirmation,
  handshake: { way: 'in_person', at: ten_in_rome },
  their_relays: [{ a_cumino_relay: { address: 'https://relay.example' } }],
})

/** The line of a row under its name, as the kernel draws it: none where it has nothing to tell. */
const the_line_of = (app: TheAppOpened, name: string): string | undefined =>
  the_row_of(app, name).querySelector(':scope > [data-part="line"]')?.textContent

/** The bonds of the rows, in the order the home draws them. */
const the_order = (app: TheAppOpened): readonly string[] =>
  [...app.shown().querySelectorAll<HTMLElement>('li.person-row')].map(
    (row) => row.dataset['of'] ?? '',
  )

/** The screens of the way, the last one shown. */
const the_screens_open = (app: TheAppOpened): number =>
  app.root.querySelectorAll('main > div').length

/** Her contacts, kept under the screen shown. */
const her_contacts = (app: TheAppOpened): HTMLElement => {
  const found = app.root.querySelector<HTMLElement>(
    `main > div > section[aria-label="${words.my_contacts.title}"]`,
  )
  if (found === null) throw new Error('no contacts kept')
  return found
}

/** The sheet that is over the home, if any. */
const the_sheet = (app: TheAppOpened): HTMLDialogElement | null =>
  app.shown().querySelector<HTMLDialogElement>('dialog.sheet')

/** The words of the bell, with the count it carries. */
const the_bell_says = (app: TheAppOpened): string | null | undefined =>
  the_bell(app).querySelector('[data-part="words"]')?.textContent

describe('her contacts', () => {
  test('nobody yet: the empty state, its gesture opens the sheet of the two ways; no floating gesture, no badge on the bell', async () => {
    const alone = a_node_of_test(anna)
    opened = opens_the_app({ node: alone.node, device: a_device_of_test([]) })
    const app = opened
    await until(() => {
      expect(the_words(app)).toContain(words.my_contacts.none_yet.title)
    })
    expect(the_words(app)).toContain(words.my_contacts.none_yet.says)
    expect(app.shown().querySelector('.empty-state')).not.toBeNull()
    expect(app.shown().querySelector('li.person-row')).toBeNull()
    // One gesture for a new contact, the empty state's; the floating one is for a list.
    expect(app.shown().querySelector('[data-part="floating"] button')).toBeNull()
    expect(
      [...app.shown().querySelectorAll('button')].filter(
        (button) => button.textContent.trim() === words.my_contacts.a_new_contact,
      ),
    ).toHaveLength(1)
    expect(
      app.shown().querySelector('[data-part="what-happened"]')?.getAttribute('data-state'),
    ).toBe('no')
    expect(the_sheet(app)).toBeNull()

    the_button(app.shown(), words.my_contacts.a_new_contact).click()
    await until(() => {
      expect(the_sheet(app)).not.toBeNull()
    })
    expect(the_sheet(app)?.getAttribute('aria-label')).toBe(words.my_contacts.a_new_contact)
    // The sheet holds the two ways, each with what it is in a line.
    const ways = words.my_contacts.the_ways
    expect(the_sheet(app)?.textContent).toContain(ways.the_handshake_in_person.name)
    expect(the_sheet(app)?.textContent).toContain(ways.the_handshake_in_person.detail)
    expect(the_sheet(app)?.textContent).toContain(ways.the_handshake_at_a_distance.name)
    expect(the_sheet(app)?.textContent).toContain(ways.the_handshake_at_a_distance.detail)
  })

  test('some: by her name, a line only where the kernel has something to tell, the floating gesture for a new contact, the bell with its count', async () => {
    const held = user_value.a_held_letter.parse({
      whose: { of: 'the_kernel', office: 'bonds' },
      letter: 'K1',
      what: 'La conferma a Bruno',
      why: { why: 'it_could_not_be_delivered', because: 'il relay non risponde' },
    })
    const with_three = a_node_of_test({
      ...anna,
      contacts: [bruno, carla, dario],
      held_letters: [held],
    })
    opened = opens_the_app({ node: with_three.node, device: a_device_of_test([]) })
    const app = opened
    await until(() => {
      expect(app.shown().querySelectorAll('li.person-row')).toHaveLength(3)
    })
    // Bruno has added her and introduced himself as he is named: nothing to tell.
    expect(the_line_of(app, 'Bruno')).toBeUndefined()
    // Carla has not added her yet: in waiting, whatever she called herself.
    expect(the_line_of(app, 'Carla R.')).toBe(words.my_contacts.not_yet)
    // Dario has: how he introduced himself, since it differs.
    expect(the_line_of(app, 'Dario')).toBe(words.my_contacts.introduced_as('D.'))
    expect(the_words(app)).not.toContain(words.my_contacts.none_yet.title)
    expect(app.shown().querySelector('.empty-state')).toBeNull()
    // The floating gesture of a new contact, only with contacts.
    expect(app.shown().querySelector('[data-part="floating"]')?.textContent).toContain(
      words.my_contacts.a_new_contact,
    )
    // The bell carries the count: one letter to put right, nothing else happened.
    expect(the_bell_says(app)).toBe(words.my_contacts.something_happened(1, 0))
    const badge = app.shown().querySelector('[data-part="what-happened"] .badge')
    expect(badge?.getAttribute('data-kind')).toBe('fault')
    expect(badge?.querySelector('[aria-hidden="true"]')?.textContent).toBe('1')
  })

  test('the bell: what happened counted, in the kind of what waits; none, no badge; it opens what happened', async () => {
    const quiet = a_node_of_test({ ...anna, contacts: [bruno] })
    opened = opens_the_app({ node: quiet.node, device: a_device_of_test([]) })
    const first = opened
    await until(() => {
      expect(has_a_button(first.shown(), words.my_contacts.what_happened)).toBe(true)
    })
    expect(first.shown().querySelector('[data-part="what-happened"] .badge')).toBeNull()
    first.closes()

    const noisy = a_node_of_test({
      ...anna,
      contacts: [bruno],
      happened: [
        { happened: 'a_letter_could_not_be_opened' },
        { happened: 'a_letter_could_not_be_opened' },
      ],
    })
    opened = opens_the_app({ node: noisy.node, device: a_device_of_test([]) })
    const app = opened
    await until(() => {
      expect(the_bell_says(app)).toBe(words.my_contacts.something_happened(0, 2))
    })
    const badge = app.shown().querySelector('[data-part="what-happened"] .badge')
    expect(badge?.getAttribute('data-kind')).toBe('to_attend')
    expect(badge?.querySelector('[aria-hidden="true"]')?.textContent).toBe('2')
    the_bell(app).click()
    await until(() => {
      expect(the_title(app)).toBe(words.what_happened.title)
    })
  })

  test('the rows are in the order of the last activity, the handshake standing for a contact with none; then the newest handshake, then the name', async () => {
    // Carla's last activity is the latest; the others have only their handshakes.
    const with_activity = { ...carla, last_activity_at: at(-5) }
    const as_old_as_bruno = ui_value.a_contact_seen.parse({
      bond: 'L_a',
      name: 'Adele',
      introduced_as: 'Adele',
      confirmation: { state: 'received', at: ten_in_rome },
      handshake_at: bruno.handshake_at,
    })
    const none_known = ui_value.a_contact_seen.parse({
      bond: 'L_z',
      name: 'Zeno',
      introduced_as: 'Zeno',
      confirmation: { state: 'received', at: ten_in_rome },
    })
    const node = a_node_of_test({
      ...anna,
      contacts: [dario, none_known, bruno, with_activity, as_old_as_bruno],
    })
    opened = opens_the_app({ node: node.node, device: a_device_of_test([]) })
    const app = opened
    await until(() => {
      expect(app.shown().querySelectorAll('li.person-row')).toHaveLength(5)
    })
    // Carla (activity), then Adele and Bruno (the same handshake: by name), Dario (older), Zeno (none known).
    expect(the_order(app)).toEqual(['L_c', 'L_a', 'L_b', 'L_d', 'L_z'])

    // A request sent later, as the node tells it: Dario's row first.
    node.comes_to_hold((now) => ({
      ...now,
      contacts: now.contacts.map((one) =>
        one.bond === 'L_d' ? { ...one, last_activity_at: at(30) } : one,
      ),
    }))
    await until(() => {
      expect(the_order(app)).toEqual(['L_d', 'L_c', 'L_a', 'L_b', 'L_z'])
    })
  })

  test('a row whose part writes the hour of what it shows moves to the top once it changes; the order holds while a conversation has the screen', async () => {
    const hours = new Map<string, Signal<string>>([
      ['L_b', signal(at(-15))],
      ['L_c', signal(at(-60))],
    ])
    const hour_of = (bond: string): Signal<string> => {
      const found = hours.get(bond)
      if (found === undefined) throw new Error(`no hour for ${bond}`)
      return found
    }
    /** A part that writes the hour it shows in the row's `meta` area, from a signal of the test's. */
    const a_part_that_writes_an_hour: APartsComponent = (given) => {
      const bond = given.placed.place === 'a_bond_in_my_contacts' ? given.placed.data.bond : ''
      const hour = hours.get(bond)
      if (hour === undefined) return null
      return (
        <p class="a-line">
          <time data-area="meta" dateTime={hour.value}>
            {hour.value}
          </time>
        </p>
      )
    }
    const the_parts: ThePartsOfTheApp = () => ({
      part: 'carried',
      imports: () => Promise.resolve(a_part_that_writes_an_hour),
    })
    const node = a_node_of_test({
      ...anna,
      // By their handshakes alone: Bruno, Carla, Dario.
      contacts: [carla, bruno, dario],
      extensions: [greetings_seen('active')],
      offers: [{ extension: 'greetings', bonds: ['L_b', 'L_c'] }],
      offered: [
        { bond: 'L_b', offered: [{ extension: 'greetings', majors: [1] }] },
        { bond: 'L_c', offered: [{ extension: 'greetings', majors: [1] }] },
      ],
    })
    opened = opens_the_app({
      node: node.node,
      device: a_device_of_test([]),
      words: { greetings: greetings_words },
      the_parts,
    })
    const app = opened
    // Bruno's hour (a quarter of an hour ago) is newer than Carla's (an hour): Bruno first, Carla, then Dario.
    await until(() => {
      expect(app.shown().querySelectorAll('li.person-row time[data-area="meta"]')).toHaveLength(2)
      expect(the_order(app)).toEqual(['L_b', 'L_c', 'L_d'])
    })

    // Carla's row shows a newer hour: the screen reads it from the DOM, and her row moves to the top.
    hour_of('L_c').value = at(-2)
    await until(() => {
      expect(the_order(app)).toEqual(['L_c', 'L_b', 'L_d'])
    })
    // A text that is no instant is no hour: the row stands by its handshake again, as if it showed none.
    hour_of('L_c').value = 'ieri'
    await until(() => {
      expect(the_order(app)).toEqual(['L_b', 'L_c', 'L_d'])
    })
    hour_of('L_c').value = at(-2)
    await until(() => {
      expect(the_order(app)).toEqual(['L_c', 'L_b', 'L_d'])
    })

    // A conversation takes the screen: the rows stay where they were, whatever the hours say meanwhile.
    const slot = the_row_of(app, 'Bruno').querySelector<HTMLElement>('.slot')
    if (slot === null) throw new Error('no slot')
    the_button(slot, words.common.the_points.the_slot.takes_the_screen).click()
    await until(() => {
      expect(slot.dataset['state']).toBe('on_the_whole_screen')
    })
    hour_of('L_b').value = at(-1)
    await until(() => {
      expect(slot.querySelector('time[data-area="meta"]')?.getAttribute('datetime')).toBe(at(-1))
    })
    expect(the_order(app)).toEqual(['L_c', 'L_b', 'L_d'])
    // The screen given back: the list is read again, Bruno's newer hour first.
    the_button(slot, words.common.the_points.the_slot.gives_it_back).click()
    await until(() => {
      expect(the_order(app)).toEqual(['L_b', 'L_c', 'L_d'])
    })
  })

  test('a row without a slot opens the card by its title and by its face; the face is named by whose card it opens', async () => {
    const node = a_node_of_test({ ...anna, contacts: [bruno, carla], cards: [bruno_s_card] })
    opened = opens_the_app({ node: node.node, device: a_device_of_test([]) })
    const app = opened
    await until(() => {
      expect(app.shown().querySelectorAll('li.person-row')).toHaveLength(2)
    })
    const the_row = the_row_of(app, 'Bruno')
    expect(the_row.querySelector(':scope > button[data-part="title"]')?.textContent).toBe('Bruno')
    expect(the_row.querySelector('button.face')?.getAttribute('aria-label')).toBe(
      words.my_contacts.open_the_card_of('Bruno'),
    )
    the_button(the_row, 'Bruno').click()
    await until(() => {
      expect(the_title(app)).toBe('Bruno')
    })
    the_button(app.shown(), words.common.back).click()
    await until(() => {
      expect(the_title(app)).toBe(words.my_contacts.title)
    })
    taps_the_face_of(app, 'Bruno')
    await until(() => {
      expect(the_title(app)).toBe('Bruno')
    })
  })

  test('a row with a slot has no title button of the kernel’s, and its face still opens the card', async () => {
    const node = a_node_of_test({
      ...anna,
      contacts: [bruno, carla],
      cards: [bruno_s_card],
      extensions: [greetings_seen('active')],
      offers: [{ extension: 'greetings', bonds: ['L_b'] }],
      offered: [{ bond: 'L_b', offered: [{ extension: 'greetings', majors: [1] }] }],
    })
    opened = opens_the_app({
      node: node.node,
      device: a_device_of_test([]),
      words: { greetings: greetings_words },
      the_parts: greetings_carried,
    })
    const app = opened
    await until(() => {
      expect(the_row_of(app, 'Bruno').querySelector('.the-greetings')).not.toBeNull()
    })
    // The slot's gesture takes the tap; the title is a name, not a button; Carla's row keeps the kernel's.
    const bruno_s_row = the_row_of(app, 'Bruno')
    expect(bruno_s_row.querySelector(':scope > button[data-part="title"]')).toBeNull()
    expect(bruno_s_row.querySelector(':scope > span[data-part="title"]')?.textContent).toBe('Bruno')
    expect(
      the_row_of(app, 'Carla R.').querySelector(':scope > button[data-part="title"]'),
    ).not.toBeNull()
    expect(has_a_button(bruno_s_row, words.common.the_points.the_slot.takes_the_screen)).toBe(true)
    taps_the_face_of(app, 'Bruno')
    await until(() => {
      expect(the_title(app)).toBe('Bruno')
    })
    expect(the_screens_open(app)).toBe(2)
  })
})

describe('the proposal to turn on an extension', () => {
  const the_name = words.extensions.messaging.name
  /** Anna with her contacts, messaging installed, in the state given. */
  const with_messaging = (is: 'active' | 'not_active', contacts = [bruno]) =>
    a_node_of_test({
      ...anna,
      contacts,
      cards: [bruno_s_card],
      extensions: [messaging_seen(is)],
    })

  test('drawn while it is not active and she has a contact, with what it is for; its gesture opens the extension with the notice open', async () => {
    const node = with_messaging('not_active')
    opened = opens_the_app({
      node: node.node,
      device: a_device_of_test([]),
      words: { messaging: words.extensions.messaging },
    })
    const app = opened
    await until(() => {
      expect(app.shown().querySelector('[data-part="a-proposal"]')).not.toBeNull()
    })
    const the_proposal = app.shown().querySelector<HTMLElement>('[data-part="a-proposal"]')
    expect(the_proposal?.textContent).toContain(the_name)
    expect(the_proposal?.textContent).toContain(words.extensions.messaging.what_it_is_for)
    expect(the_proposal?.textContent).toContain(words.my_contacts.turn_on(the_name))
    expect(the_sheet(app)).toBeNull()

    the_button(app.shown(), words.my_contacts.turn_on(the_name)).click()
    await until(() => {
      expect(the_title(app)).toBe(the_name)
    })
    // The notice, a sheet over the extension's own screen, is open at once: what it will be able to do.
    expect(the_sheet(app)?.getAttribute('aria-label')).toBe(words.an_extension.the_notice(the_name))
    expect(app.shown().querySelector('dialog.sheet ul[data-part="what-it-asks"] li')).not.toBeNull()
    expect(has_a_button(app.shown(), words.an_extension.accept)).toBe(true)
    expect(has_a_button(app.shown(), words.an_extension.do_not_accept)).toBe(true)
    expect(node.activities_asked()).toEqual([])
    // «Non ora»: the sheet closes, nothing is asked, and she is on the extension's own screen.
    the_button(app.shown(), words.an_extension.do_not_accept).click()
    await until(() => {
      expect(the_sheet(app)).toBeNull()
    })
    expect(the_title(app)).toBe(the_name)
    expect(node.handed()).toEqual([])
  })

  test('not drawn while it is active, nor with nobody yet, nor for an extension that draws nothing on the rows', async () => {
    const active = with_messaging('active')
    opened = opens_the_app({
      node: active.node,
      device: a_device_of_test([]),
      words: { messaging: words.extensions.messaging },
    })
    const first = opened
    await until(() => {
      expect(first.shown().querySelector('li.person-row')).not.toBeNull()
    })
    expect(first.shown().querySelector('[data-part="a-proposal"]')).toBeNull()
    first.closes()

    // Not active, but nobody yet: the empty state alone, the proposal waits for a contact.
    const nobody = with_messaging('not_active', [])
    opened = opens_the_app({
      node: nobody.node,
      device: a_device_of_test([]),
      words: { messaging: words.extensions.messaging },
    })
    const second = opened
    await until(() => {
      expect(second.shown().querySelector('.empty-state')).not.toBeNull()
    })
    expect(second.shown().querySelector('[data-part="a-proposal"]')).toBeNull()
    second.closes()

    // Not active, and nothing of its on a row: its action is on a bond's screen only.
    const ping_pong = ui_value.an_extension_seen.parse({
      extension: 'ping_pong',
      version: '0.1.0',
      is: 'not_active',
      manifest: user_value.a_manifest.parse({
        name: 'ping_pong',
        version: '0.1.0',
        sees: { known: [] },
        touches: ['the_port_of_requests'],
        extension_points: [{ point: 'action', name: 'ping', place: 'a_bond' }],
        leaves_on_known: ['usecase/ping'],
        majors: { self: [1], known: [1] },
      }),
      what_it_asks: [{ asks: 'to_send_requests_on_your_bonds' }],
    })
    const none_on_the_rows = a_node_of_test({
      ...anna,
      contacts: [bruno],
      extensions: [ping_pong],
    })
    opened = opens_the_app({ node: none_on_the_rows.node, device: a_device_of_test([]) })
    const third = opened
    await until(() => {
      expect(third.shown().querySelector('li.person-row')).not.toBeNull()
    })
    expect(third.shown().querySelector('[data-part="a-proposal"]')).toBeNull()
  })
})

describe('the menu and the new contact', () => {
  test('the menu holds what she does rarely, with no entry to close it; each entry opens its screen and closes the menu', async () => {
    const entries = [
      ['the_extensions', words.the_extensions.title],
      ['the_theme', words.the_theme.title],
      ['the_introduction', words.the_introduction.title],
      ['the_information', words.the_information.title],
    ] as const
    for (const [entry, title] of entries) {
      opened?.closes()
      const anna_s = a_node_of_test({ ...anna, contacts: [bruno] })
      opened = opens_the_app({ node: anna_s.node, device: a_device_of_test([]) })
      const app = opened
      await until(() => {
        expect(has_a_button(app.shown(), words.my_contacts.the_menu)).toBe(true)
      })
      the_button(app.shown(), words.my_contacts.the_menu).click()
      await until(() => {
        expect(
          [...app.shown().querySelectorAll('nav button')].map((button) =>
            button.textContent.trim(),
          ),
        ).toEqual(entries.map(([one]) => words.my_contacts.the_entries[one]))
      })
      the_button(app.shown(), words.my_contacts.the_entries[entry]).click()
      await until(() => {
        expect(the_title(app)).toBe(title)
      })
      expect(her_contacts(app).querySelector('nav')).toBeNull()
    }
  })

  test('«Nuovo contatto» opens a sheet whose rows open the two handshakes, and the sheet closes (they are not in the menu: its entries are exact above)', async () => {
    for (const [way, title] of [
      ['the_handshake_in_person', words.the_handshake_in_person.title],
      ['the_handshake_at_a_distance', words.the_handshake_at_a_distance.title],
    ] as const) {
      opened?.closes()
      const anna_s = a_node_of_test({ ...anna, contacts: [bruno] })
      // Ids enough for a screen that asks at its opening (a ticket, a bond to be).
      opened = opens_the_app({
        node: anna_s.node,
        device: a_device_of_test(['A10', 'B1', 'A11', 'B2', 'A12', 'B3']),
      })
      const app = opened
      await takes_a_way_to_a_new_contact(app, words.my_contacts.the_ways[way].name)
      await until(() => {
        expect(the_title(app)).toBe(title)
      })
      expect(her_contacts(app).querySelector('dialog.sheet')).toBeNull()
    }
  })

  test('the sheet of a new contact closes by the browser’s own way (Escape): nothing opens, nothing is asked', async () => {
    const anna_s = a_node_of_test({ ...anna, contacts: [bruno] })
    opened = opens_the_app({ node: anna_s.node, device: a_device_of_test([]) })
    const app = opened
    await until(() => {
      expect(has_a_button(app.shown(), words.my_contacts.a_new_contact)).toBe(true)
    })
    the_button(app.shown(), words.my_contacts.a_new_contact).click()
    await until(() => {
      expect(the_sheet(app)?.open).toBe(true)
    })
    the_sheet(app)?.dispatchEvent(new Event('cancel', { cancelable: true }))
    await until(() => {
      expect(the_sheet(app)).toBeNull()
    })
    expect(the_title(app)).toBe(words.my_contacts.title)
    expect(the_screens_open(app)).toBe(1)
    expect(anna_s.handed()).toEqual([])
  })
})

describe('the way', () => {
  test('a screen opens on top, the same again changes nothing, and back closes it, never the last', async () => {
    const anna_s = a_node_of_test({ ...anna, contacts: [bruno], cards: [bruno_s_card] })
    opened = opens_the_app({ node: anna_s.node, device: a_device_of_test([]) })
    const app = opened
    await until(() => {
      expect(has_a_button(app.shown(), 'Bruno')).toBe(true)
    })
    the_button(app.shown(), 'Bruno').click()
    await until(() => {
      expect(the_title(app)).toBe('Bruno')
    })
    expect(the_screens_open(app)).toBe(2)
    // The same contact again, from her contacts kept under it: nothing opens.
    the_button(her_contacts(app), 'Bruno').click()
    await until(() => {
      expect(the_words(app)).toContain(words.a_contact.the_confirmation.received)
    })
    expect(the_screens_open(app)).toBe(2)
    the_button(app.shown(), words.common.back).click()
    await until(() => {
      expect(the_title(app)).toBe(words.my_contacts.title)
    })
    expect(the_screens_open(app)).toBe(1)
    // The last screen has no way back.
    expect(has_a_button(app.shown(), words.common.back)).toBe(false)
    expect(anna_s.handed()).toEqual([])
  })
})
