// The information, as sentences (UX-R11): she reads it and goes back.

import { _ui, type value } from './_scope_dsl.ts'

/** The screen at its start. */
export const at_the_start = (): value.the_state => ({})

/** After what happens on the screen, which is one thing, she goes back: back where she was. */
export const after = (state: value.the_state): value.a_turn =>
  _ui.dsl.it_goes(state, { goes: 'back' })
