import { z } from 'zod'
import { _ui, choices } from './_scope_value.ts'

// The theme (USR-10, WEB-32; A, 28 Nov 2026: «manca l'opzione per scegliere
// il tema. Si può mettere nel menu»): the themes the app is drawn in, as the
// phone's, Roano or Lavagna, the one she chose marked; none chosen, the
// phone's. She chooses one and stays, the app drawn in it at once.

/** The screen's state: none of its own (the theme chosen is her node's). */
export const the_state = z.strictObject({})

/** What happens on the screen: she chooses a theme, or goes back. */
export const what_happens = z.discriminatedUnion('happens', [
  z.strictObject({ happens: z.literal('she_chooses'), theme: choices.value.a_theme }),
  _ui.value.she_goes_back,
])

/** A turn of the screen. */
export const a_turn = z.strictObject({
  state: the_state,
  asks: z.array(_ui.value.what_it_asks).max(8),
  goes: _ui.value.where_it_goes,
})

/** What the screen is given: the theme she chose, none if she chose none. */
export const what_it_is_given = z.strictObject({
  chosen: choices.value.a_theme.optional(),
})

/** A theme on the screen: which, and whether the app is drawn in it. */
export const a_theme_offered = z.strictObject({
  theme: choices.value.a_theme,
  chosen: z.boolean(),
})

/** What the screen shows: the three themes in their order, one of them chosen. */
export const what_it_shows = z.strictObject({
  themes: z.array(a_theme_offered).length(3),
})
