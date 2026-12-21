import { z } from 'zod'
import { _ui } from './_scope_value.ts'

// The information (UX-R11, UI-5): what is told once elsewhere and stays
// readable here, from the home's menu: the release she runs, what the
// browser does with the data on the phone, the server her letters go
// through (the words of the server's screen). Informative, no choice: the
// release and the storage are the rendering's, given by the composition
// root; the relays are her node's. [Q, C, 14 Dec 2026]

/** The screen's state: none of its own. */
export const the_state = z.strictObject({})

/** What happens on the screen: she goes back. */
export const what_happens = z.discriminatedUnion('happens', [_ui.value.she_goes_back])

/** A turn of the screen. */
export const a_turn = z.strictObject({
  state: the_state,
  asks: z.array(_ui.value.what_it_asks).max(8),
  goes: _ui.value.where_it_goes,
})
