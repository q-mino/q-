import { z } from 'zod'
import { date_time } from '../../library/index.ts'
import { _ui, user } from './_scope_value.ts'

// Her contacts, the home of the app (UI-5), since U4 a list of chats
// (UX-R1, UX-R2, UX-R3, UX-R9): the bonds she keeps, by the names she gives
// them, the one with the last activity first; on each row, the marks of the
// extensions offered to it with their slots there (MSG-15, K-13: what is
// new on a bond, seen from the home); the first gesture, a new contact,
// which opens the two ways to shake a hand; the menu, for what is rare; a
// word of what happened, when something did (USR-8: nothing happens in
// silence); and the proposal to turn on an extension that would draw on
// her rows while it is off. [Q, C, high impact: A to discuss, 14 Dec 2026]

/** The entries of the menu, in its order: what she does rarely (UX-R3). */
export const an_entry = z.enum([
  'the_extensions',
  'the_theme',
  'the_introduction',
  'the_information',
])

/** A way to a new contact: one of the two handshakes. */
export const a_way_to_a_new_contact = z.enum([
  'the_handshake_in_person',
  'the_handshake_at_a_distance',
])

/** The screen's state: what is open over it, one thing at a time: nothing, the menu, or the ways to a new contact. */
export const the_state = z.strictObject({
  over_it: z.enum(['nothing', 'the_menu', 'the_ways_to_a_new_contact']),
})

/** What happens on the screen. */
export const what_happens = z.discriminatedUnion('happens', [
  z.strictObject({ happens: z.literal('she_opens_a_contact'), bond: user.value.a_bond }),
  z.strictObject({ happens: z.literal('she_opens_the_menu') }),
  z.strictObject({ happens: z.literal('she_asks_for_a_new_contact') }),
  z.strictObject({ happens: z.literal('she_closes_what_is_over_it') }),
  z.strictObject({ happens: z.literal('she_chooses'), entry: an_entry }),
  z.strictObject({ happens: z.literal('she_chooses_a_way'), way: a_way_to_a_new_contact }),
  z.strictObject({ happens: z.literal('she_opens_what_happened') }),
  z.strictObject({
    happens: z.literal('she_takes_a_proposal'),
    extension: user.value.an_extension,
  }),
])

/** A turn of the screen. */
export const a_turn = z.strictObject({
  state: the_state,
  asks: z.array(_ui.value.what_it_asks).max(8),
  goes: _ui.value.where_it_goes,
})

/**
 * The hour a row shows, as the rendering reads it where a part of an
 * extension wrote it: the instant of the `time` in the row's `meta` area
 * (WEB-35). What arrived on a bond is known to the kernel only so: its
 * post office records what it sends, not what it serves.
 * [Q, C, high impact: A to discuss, 14 Dec 2026]
 */
export const the_hour_of_a_row = z.strictObject({
  bond: user.value.a_bond,
  at: date_time,
})

/**
 * What the screen is given: her contacts, how many letters are held, how
 * many things happened without a fact; the extensions and the bonds each is
 * offered to, for the rows' marks (EXT-7); the hours her rows show.
 */
export const what_it_is_given = z.strictObject({
  contacts: z.array(_ui.value.a_contact_seen).max(4096),
  held_letters: z.number().int().min(0),
  happened: z.number().int().min(0),
  extensions: z.array(_ui.value.an_extension_seen).max(256),
  offers: _ui.value.the_offers,
  the_hours_of_the_rows: z.array(the_hour_of_a_row).max(4096),
})

/**
 * A contact in the list: by her name for it, as it introduced itself when
 * that differs, whether it has her yet; the marks its row holds, each
 * extension active and offered to it with a slot on the row (MSG-15), in
 * the order of her extensions.
 */
export const a_contact_in_the_list = z.strictObject({
  bond: user.value.a_bond,
  name: z.string().min(1).max(80),
  introduced_as: z.string().min(1).max(80).optional(),
  they_have_me: z.boolean(),
  marks: z.array(_ui.value.a_mark).max(64),
})

/**
 * What the screen shows: no contacts yet; or her contacts, by name, the
 * last activity first (UX-R2). What is open over it: the menu's entries, or
 * the ways to a new contact. The word of what happened when something did.
 * The extensions she is proposed to turn on (UX-R9): each one not active
 * that would draw on her rows, while she has a contact.
 */
export const what_it_shows = z.strictObject({
  contacts: z.discriminatedUnion('are', [
    z.strictObject({ are: z.literal('none_yet') }),
    z.strictObject({ are: z.literal('some'), list: z.array(a_contact_in_the_list).max(4096) }),
  ]),
  over_it: z.discriminatedUnion('is', [
    z.strictObject({ is: z.literal('nothing') }),
    z.strictObject({ is: z.literal('the_menu'), entries: z.array(an_entry).max(8) }),
    z.strictObject({
      is: z.literal('the_ways_to_a_new_contact'),
      ways: z.array(a_way_to_a_new_contact).max(2),
    }),
  ]),
  something_happened: z
    .strictObject({ held_letters: z.number().int().min(0), happened: z.number().int().min(0) })
    .optional(),
  proposals: z.array(user.value.an_extension).max(256),
})
