// generated

// The values of `ui/my_contacts` from `value.ts` (DOM-25): the same objects
// under the same names, each schema with its output type under the same name,
// so that one import gives both. Only this module imports `value.ts`.

import { z } from 'zod'
import * as value from './value.ts'

/**
 * The entries of the menu, in its order: what she does rarely (UX-R3).
 *
 * @see {@link value.an_entry}
 */
export const an_entry = value.an_entry
export type an_entry = z.output<typeof an_entry>

/**
 * A way to a new contact: one of the two handshakes.
 *
 * @see {@link value.a_way_to_a_new_contact}
 */
export const a_way_to_a_new_contact = value.a_way_to_a_new_contact
export type a_way_to_a_new_contact = z.output<typeof a_way_to_a_new_contact>

/**
 * The screen's state: what is open over it, one thing at a time: nothing, the menu, or the ways to a new contact.
 *
 * @see {@link value.the_state}
 */
export const the_state = value.the_state
export type the_state = z.output<typeof the_state>

/**
 * What happens on the screen.
 *
 * @see {@link value.what_happens}
 */
export const what_happens = value.what_happens
export type what_happens = z.output<typeof what_happens>

/**
 * A turn of the screen.
 *
 * @see {@link value.a_turn}
 */
export const a_turn = value.a_turn
export type a_turn = z.output<typeof a_turn>

/**
 * The hour a row shows, as the rendering reads it where a part of an
 * extension wrote it: the instant of the `time` in the row's `meta` area
 * (WEB-35). What arrived on a bond is known to the kernel only so: its
 * post office records what it sends, not what it serves.
 * [Q, C, high impact: A to discuss, 14 Dec 2026]
 *
 * @see {@link value.the_hour_of_a_row}
 */
export const the_hour_of_a_row = value.the_hour_of_a_row
export type the_hour_of_a_row = z.output<typeof the_hour_of_a_row>

/**
 * What the screen is given: her contacts, how many letters are held, how
 * many things happened without a fact; the extensions and the bonds each is
 * offered to, for the rows' marks (EXT-7); the hours her rows show.
 *
 * @see {@link value.what_it_is_given}
 */
export const what_it_is_given = value.what_it_is_given
export type what_it_is_given = z.output<typeof what_it_is_given>

/**
 * A contact in the list: by her name for it, as it introduced itself when
 * that differs, whether it has her yet; the marks its row holds, each
 * extension active and offered to it with a slot on the row (MSG-15), in
 * the order of her extensions.
 *
 * @see {@link value.a_contact_in_the_list}
 */
export const a_contact_in_the_list = value.a_contact_in_the_list
export type a_contact_in_the_list = z.output<typeof a_contact_in_the_list>

/**
 * What the screen shows: no contacts yet; or her contacts, by name, the
 * last activity first (UX-R2). What is open over it: the menu's entries, or
 * the ways to a new contact. The word of what happened when something did.
 * The extensions she is proposed to turn on (UX-R9): each one not active
 * that would draw on her rows, while she has a contact.
 *
 * @see {@link value.what_it_shows}
 */
export const what_it_shows = value.what_it_shows
export type what_it_shows = z.output<typeof what_it_shows>
