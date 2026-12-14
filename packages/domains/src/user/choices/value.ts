import { z } from 'zod'
import { date_time } from '../../library/index.ts'
import { _user, id } from './_scope_value.ts'

// The values of the choices (USR-6, USR-10): the face she acts as (D78.3: the
// active hat is the user domain's); the theme the app is drawn in.

/** The active face, as the screens read it: which, and since when. */
export const the_active_face = z.strictObject({
  choice: id.choice,
  face: _user.value.a_face,
  since: date_time,
})

/**
 * A theme she chooses for the app (USR-10, WEB-26): as the phone's, which
 * follows the scheme the phone is set to; Roano, the light one; Lavagna,
 * the dark one. None chosen, the app is drawn as the phone's.
 */
export const a_theme = z.enum(['like_the_phone', 'roano', 'lavagna'])

/** The theme she chose, as the screens read it: which, and since when. */
export const the_theme = z.strictObject({
  choice: id.choice,
  theme: a_theme,
  since: date_time,
})
