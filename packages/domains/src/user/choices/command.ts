import { z } from 'zod'
import { command, NOT, _user, fact, id, predicate, value } from './_scope_command.ts'

// The face she acts as (USR-6): chosen at her first face, changed with
// "Cambia volto" once she has more. The office does not check the face is
// hers: it sees no other domain (GR-2); `self` refuses what she then asks
// with a face not hers, and the screens show the faces `self` reads.

/** This face is not the active one: none is chosen, or another. */
export const another_face = NOT(predicate.this_face_is_the_active_one)

/** Anna makes her first face, F_a, and acts as it; later she changes to another. The same face again changes nothing. */
export const change_face = command({
  input: z.strictObject({
    face: _user.value.a_face,
  }),
  outcomes: {
    another_face_so_it_is_changed: [another_face, fact.the_active_face_has_been_changed],
    the_same_face_so_nothing_changes: [
      predicate.this_face_is_the_active_one,
      fact.the_active_face_has_been_changed_again,
    ],
  },
  creator: (context) => (input) => ({
    another_face_so_it_is_changed: [
      { face: input.face },
      {
        active_face: {
          choice: id.choice.parse('the_active_face'),
          face: input.face,
          since: context.now,
        },
      },
    ],
    the_same_face_so_nothing_changes: [{ face: input.face }, { face: input.face }],
  }),
})

// The theme the app is drawn in (USR-10, WEB-32): she chooses it from the
// menu, as the phone's, Roano or Lavagna; none chosen, the phone's.

/** This theme is not the one she chose: none is chosen, or another. */
export const another_theme = NOT(predicate.this_theme_is_the_chosen_one)

/** Anna chooses Lavagna, the dark theme, whatever her phone's; later as the phone's again. The same theme again changes nothing. */
export const choose_a_theme = command({
  input: z.strictObject({
    theme: value.a_theme,
  }),
  outcomes: {
    another_theme_so_it_is_chosen: [another_theme, fact.the_theme_has_been_chosen],
    the_same_theme_so_nothing_changes: [
      predicate.this_theme_is_the_chosen_one,
      fact.the_theme_has_been_chosen_again,
    ],
  },
  creator: (context) => (input) => ({
    another_theme_so_it_is_chosen: [
      { theme: input.theme },
      {
        the_theme: {
          choice: id.choice.parse('the_theme'),
          theme: input.theme,
          since: context.now,
        },
      },
    ],
    the_same_theme_so_nothing_changes: [{ theme: input.theme }, { theme: input.theme }],
  }),
})
