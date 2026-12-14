import { z } from 'zod'
import { predicate, _user, value } from './_scope_predicate.ts'

// The predicates of the choices (USR-6, USR-10).

/** This face is the active one. */
export const this_face_is_the_active_one = predicate({
  parameters: z.strictObject({
    face: _user.value.a_face,
  }),
})

/** This theme is the one she chose (none chosen, none is). */
export const this_theme_is_the_chosen_one = predicate({
  parameters: z.strictObject({
    theme: value.a_theme,
  }),
})
