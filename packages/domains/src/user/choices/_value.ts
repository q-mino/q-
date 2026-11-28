// generated

// The values of `user/choices` from `value.ts` (DOM-25): the same objects under
// the same names, each schema with its output type under the same name, so that
// one import gives both. Only this module imports `value.ts`.

import { z } from 'zod'
import * as value from './value.ts'

/**
 * The active face, as the screens read it: which, and since when.
 *
 * @see {@link value.the_active_face}
 */
export const the_active_face = value.the_active_face
export type the_active_face = z.output<typeof the_active_face>

/**
 * A theme she chooses for the app (USR-10, WEB-26): as the phone's, which
 * follows the scheme the phone is set to; Roano, the light one; Lavagna,
 * the dark one. None chosen, the app is drawn as the phone's.
 *
 * @see {@link value.a_theme}
 */
export const a_theme = value.a_theme
export type a_theme = z.output<typeof a_theme>

/**
 * The theme she chose, as the screens read it: which, and since when.
 *
 * @see {@link value.the_theme}
 */
export const the_theme = value.the_theme
export type the_theme = z.output<typeof the_theme>
