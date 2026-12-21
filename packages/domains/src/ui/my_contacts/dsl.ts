// Her contacts, as sentences (UI-5; since U4 a list of chats, UX-R1..R3,
// UX-R9): she opens a contact; she asks for a new contact and chooses the
// way; she opens the menu and chooses where to go; she is told when
// something happened; she takes the proposal to turn an extension on; each
// row holds the slots of the extensions offered to its bond (MSG-15), and
// the rows are in the order of their last activity.

import { _ui, type value } from './_scope_dsl.ts'

/** The menu, in its order: the extensions, the settings, the introduction and the information (both read again, UI-5, UI-6). */
const the_menu: readonly value.an_entry[] = [
  'the_extensions',
  'the_theme',
  'the_introduction',
  'the_information',
]

/** The ways to a new contact, in their order: in person first (the handshake that says more, BND-10). */
const the_ways: readonly value.a_way_to_a_new_contact[] = [
  'the_handshake_in_person',
  'the_handshake_at_a_distance',
]

/** The screen of an entry of the menu: the introduction read again (UI-6). */
const the_screen_of = (entry: value.an_entry): _ui.value.a_screen =>
  entry === 'the_introduction' ? { screen: entry, read: 'again' } : { screen: entry }

/** The screen at its start: nothing open over it. */
export const at_the_start = (): value.the_state => ({ over_it: 'nothing' })

/** After what happens on the screen. */
export const after = (state: value.the_state, happens: value.what_happens): value.a_turn => {
  switch (happens.happens) {
    case 'she_opens_a_contact':
      return _ui.dsl.it_goes(state, {
        goes: 'to_a_screen',
        screen: { screen: 'a_contact', bond: happens.bond },
      })
    case 'she_opens_the_menu':
      return _ui.dsl.it_stays({ over_it: 'the_menu' })
    case 'she_asks_for_a_new_contact':
      return _ui.dsl.it_stays({ over_it: 'the_ways_to_a_new_contact' })
    case 'she_closes_what_is_over_it':
      return _ui.dsl.it_stays({ over_it: 'nothing' })
    case 'she_chooses':
      return _ui.dsl.it_goes(
        { over_it: 'nothing' },
        { goes: 'to_a_screen', screen: the_screen_of(happens.entry) },
      )
    case 'she_chooses_a_way':
      return _ui.dsl.it_goes(
        { over_it: 'nothing' },
        { goes: 'to_a_screen', screen: { screen: happens.way } },
      )
    case 'she_opens_what_happened':
      return _ui.dsl.it_goes(state, {
        goes: 'to_a_screen',
        screen: { screen: 'what_happened' },
      })
    case 'she_takes_a_proposal':
      return _ui.dsl.it_goes(state, {
        goes: 'to_a_screen',
        screen: { screen: 'an_extension', extension: happens.extension, the_notice: 'open' },
      })
  }
}

/** What the screen shows, given her contacts, the count of what happened and the hours her rows show. */
export const what_it_shows = (
  state: value.the_state,
  given: value.what_it_is_given,
): value.what_it_shows => ({
  contacts:
    given.contacts.length === 0
      ? { are: 'none_yet' }
      : {
          are: 'some',
          list: in_the_order_of_the_last_activity(given).map((contact) =>
            in_the_list(contact, given),
          ),
        },
  over_it: what_is_over_it(state),
  ...(given.held_letters + given.happened > 0
    ? { something_happened: { held_letters: given.held_letters, happened: given.happened } }
    : {}),
  proposals: given.contacts.length === 0 ? [] : the_proposals(given),
})

const what_is_over_it = (state: value.the_state): value.what_it_shows['over_it'] => {
  switch (state.over_it) {
    case 'nothing':
      return { is: 'nothing' }
    case 'the_menu':
      return { is: 'the_menu', entries: [...the_menu] }
    case 'the_ways_to_a_new_contact':
      return { is: 'the_ways_to_a_new_contact', ways: [...the_ways] }
  }
}

/**
 * When a contact was last active, as her phone saw it (UX-R2): the latest
 * of the last request her node sent on the bond and the hour its row
 * shows; none before both. An instant out of its form counts as none.
 */
export const the_last_activity_of = (
  contact: _ui.value.a_contact_seen,
  given: Pick<value.what_it_is_given, 'the_hours_of_the_rows'>,
): number | undefined => {
  const instants = [
    contact.last_activity_at,
    ...given.the_hours_of_the_rows.filter((one) => one.bond === contact.bond).map((one) => one.at),
  ].flatMap((at) => {
    const instant = at === undefined ? Number.NaN : Date.parse(at)
    return Number.isNaN(instant) ? [] : [instant]
  })
  return instants.length === 0 ? undefined : Math.max(...instants)
}

/**
 * Her contacts in the order of a list of chats (UX-R2): the last activity
 * first; one with none yet stands by its handshake, so that a new contact
 * is at the top; then the newest handshake; then the name, in her
 * language's order, whatever its case. [Q, C, high impact: A to discuss,
 * 14 Dec 2026]
 */
export const in_the_order_of_the_last_activity = (
  given: Pick<value.what_it_is_given, 'contacts' | 'the_hours_of_the_rows'>,
): readonly _ui.value.a_contact_seen[] => {
  const the_instant_of = (at: string | undefined): number => {
    const instant = at === undefined ? Number.NaN : Date.parse(at)
    return Number.isNaN(instant) ? Number.NEGATIVE_INFINITY : instant
  }
  const placed = given.contacts.map((contact) => {
    const shook = the_instant_of(contact.handshake_at)
    return { contact, shook, last: Math.max(the_last_activity_of(contact, given) ?? shook, shook) }
  })
  return placed
    .toSorted(
      (one, other) =>
        other.last - one.last ||
        other.shook - one.shook ||
        one.contact.name.localeCompare(other.contact.name, undefined, { sensitivity: 'base' }) ||
        one.contact.bond.localeCompare(other.contact.bond),
    )
    .map((one) => one.contact)
}

/**
 * The extensions she is proposed to turn on (UX-R9): each installed and
 * not active whose manifest declares a slot on the row of a contact: what
 * would make her rows a list of chats, one tap away, and still her choice
 * (A, 26 Nov 2026: preinstalled and off).
 */
const the_proposals = (given: value.what_it_is_given): value.what_it_shows['proposals'] =>
  given.extensions
    .filter((extension) => extension.is === 'not_active')
    .filter((extension) =>
      extension.manifest.extension_points.some(
        (point) => point.point === 'slot' && point.place === 'a_bond_in_my_contacts',
      ),
    )
    .map((extension) => extension.extension)

/**
 * A contact in the list: as it introduced itself only when she named it
 * otherwise (9 of the notes: "si presenta come"); its row's marks, the
 * extensions offered to its bond with a slot there (MSG-15: a row holds no
 * action, which its manifest cannot declare there, EXT-16).
 */
const in_the_list = (
  contact: _ui.value.a_contact_seen,
  given: value.what_it_is_given,
): value.a_contact_in_the_list => ({
  bond: contact.bond,
  name: contact.name,
  ...(contact.introduced_as === contact.name ? {} : { introduced_as: contact.introduced_as }),
  they_have_me: contact.confirmation.state === 'received',
  marks: [
    ..._ui.dsl.the_marks_at(
      { place: 'a_bond_in_my_contacts', bond: contact.bond },
      { extensions: given.extensions, offered: given.offers },
    ),
  ],
})
