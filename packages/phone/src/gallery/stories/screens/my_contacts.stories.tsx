// Her contacts (UI-5; WEB-29): each case of the home, as her node holds it and as her
// gestures open it (`phone/test/screens/my_contacts.test.tsx`): nobody yet, a list of chats in
// the order of the last activity, the proposal to turn on messaging, the sheet of a new
// contact, the menu; since part M4 of messaging a row holding an extension's slot,
// greetings', the test extension's (MSG-15, K-3, K-13: `phone/test/screens/a_part.test.tsx`).

import { TheScreens } from '@q-mino/adapters-web/screens'
import * as zz from '@q-mino/domains/library'
import * as ui_value from '@q-mino/domains/ui/_value.ts'
import * as user_value from '@q-mino/domains/user/_value.ts'
import { texts } from '../../../texts/index.ts'
import { AScreenStory } from '../../a_screen_story.tsx'
import {
  greetings_carried,
  greetings_seen,
  greetings_words,
  messaging_seen,
  minutes_after_ten,
  ten_in_rome,
  type WhatTheNodeHolds,
} from '../../../the_node_of_a_story/index.ts'

const words = texts.screens

/** An instant of the story's day, in minutes after its ten o'clock in Rome. */
const at = (minutes: number) => zz.date_time.parse(minutes_after_ten(minutes))

const a_day = 24 * 60

/** Anna, her face F_a, the face she acts as. */
const anna: Partial<WhatTheNodeHolds> = {
  faces: [{ face: 'F_a', name: 'Anna' }],
  the_active_face: 'F_a',
}

/** Bruno, who has added her; they shook hands yesterday. */
const bruno = ui_value.a_contact_seen.parse({
  bond: 'L_b',
  name: 'Bruno',
  introduced_as: 'Bruno',
  confirmation: { state: 'received', at: ten_in_rome },
  handshake_at: at(-a_day),
})

/** Carla, who has not added her yet; the day before yesterday. */
const carla = ui_value.a_contact_seen.parse({
  bond: 'L_c',
  name: 'Carla R.',
  introduced_as: 'Carla',
  confirmation: { state: 'awaited' },
  handshake_at: at(-2 * a_day),
})

/** Dario, who introduced himself otherwise; the oldest handshake, no request since. */
const dario = ui_value.a_contact_seen.parse({
  bond: 'L_d',
  name: 'Dario',
  introduced_as: 'Dario M.',
  confirmation: { state: 'received', at: ten_in_rome },
  handshake_at: at(-7 * a_day),
})

/** Elena, who has added her; a handshake three days ago, and a request three minutes ago. */
const elena = ui_value.a_contact_seen.parse({
  bond: 'L_e',
  name: 'Elena',
  introduced_as: 'Elena',
  confirmation: { state: 'received', at: ten_in_rome },
  handshake_at: at(-3 * a_day),
  last_activity_at: at(-3),
})

const her_contacts: Partial<WhatTheNodeHolds> = {
  ...anna,
  contacts: [{ ...bruno, last_activity_at: at(-15) }, carla],
}

export default { title: 'Screens/My contacts', component: TheScreens }

export const none_yet = {
  render: () => <AScreenStory holds={anna} />,
}

export const some_contacts = {
  render: () => <AScreenStory holds={her_contacts} />,
}

/** The rows by the last activity: Elena (a request three minutes ago), Bruno (yesterday), Carla (still waiting for her to be added), Dario (who introduced himself otherwise). */
export const in_the_order_of_the_last_activity = {
  render: () => (
    <AScreenStory
      holds={{ ...anna, contacts: [dario, carla, elena, bruno] }}
      plays={(hand) => hand.until_it_says(words.my_contacts.introduced_as('Dario M.'))}
    />
  ),
}

/** Carla has not added her yet: her row says it in a line, under her name. */
export const one_waiting_for_her_to_add_you = {
  render: () => (
    <AScreenStory
      holds={{ ...anna, contacts: [bruno, carla] }}
      plays={(hand) => hand.until_it_says(words.my_contacts.not_yet)}
    />
  ),
}

/** Messaging installed and off: the home proposes to turn it on, since it would draw on her rows. */
export const the_proposal_to_turn_on_messaging = {
  render: () => (
    <AScreenStory
      holds={{ ...her_contacts, extensions: [messaging_seen('not_active')] }}
      plays={(hand) =>
        hand.until_it_says(words.my_contacts.turn_on(words.extensions.messaging.name))
      }
    />
  ),
}

/** The proposal taken: messaging's own screen, with the notice of what it will be able to do open. */
export const the_proposal_taken = {
  render: () => (
    <AScreenStory
      holds={{ ...her_contacts, extensions: [messaging_seen('not_active')] }}
      plays={async (hand) => {
        await hand.until_it_says(words.my_contacts.turn_on(words.extensions.messaging.name))
        hand.taps(words.my_contacts.turn_on(words.extensions.messaging.name))
        await hand.until(() => hand.shown().querySelector('dialog.sheet') !== null)
      }}
    />
  ),
}

/** What happened, on the bell of the bar: a letter to put right and a notice. */
export const the_bell_with_a_count = {
  render: () => (
    <AScreenStory
      holds={{
        ...her_contacts,
        held_letters: [
          user_value.a_held_letter.parse({
            whose: { of: 'the_kernel', office: 'bonds' },
            letter: 'K1',
            what: 'La conferma a Bruno',
            why: { why: 'it_could_not_be_delivered', because: 'il relay non risponde' },
          }),
        ],
        happened: [{ happened: 'a_letter_could_not_be_opened' }],
      }}
      plays={(hand) => hand.until_it_says(words.my_contacts.something_happened(1, 1))}
    />
  ),
}

export const the_menu_open = {
  render: () => (
    <AScreenStory
      holds={her_contacts}
      plays={async (hand) => {
        await hand.until_it_says('Bruno')
        hand.taps(words.my_contacts.the_menu)
        await hand.until(() => hand.shown().querySelector('nav') !== null)
      }}
    />
  ),
}

/** «Nuovo contatto»: the sheet with the two ways to shake a hand, over the list. */
export const the_sheet_of_a_new_contact = {
  render: () => (
    <AScreenStory
      holds={her_contacts}
      plays={async (hand) => {
        await hand.until_it_says('Bruno')
        hand.taps(words.my_contacts.a_new_contact)
        await hand.until(() => hand.shown().querySelector('dialog.sheet') !== null)
      }}
    />
  ),
}

/** Nobody yet, and the gesture of the empty state: the same sheet. */
export const the_sheet_from_the_empty_state = {
  render: () => (
    <AScreenStory
      holds={anna}
      plays={async (hand) => {
        await hand.until_it_says(words.my_contacts.none_yet.title)
        hand.taps(words.my_contacts.a_new_contact)
        await hand.until(() => hand.shown().querySelector('dialog.sheet') !== null)
      }}
    />
  ),
}

/** Greetings active and offered to Bruno: his row holds its slot, compact, a line; Carla's none. */
export const a_row_with_an_extension_s_slot = {
  render: () => (
    <AScreenStory
      holds={{
        ...her_contacts,
        extensions: [greetings_seen('active')],
        offers: [{ extension: 'greetings', bonds: ['L_b'] }],
      }}
      words={{ ...words.extensions, greetings: greetings_words }}
      parts={greetings_carried}
      plays={async (hand) => {
        await hand.until(() => hand.shown().querySelector('.the-greetings') !== null)
      }}
    />
  ),
}
