import { z } from 'zod'
import { id } from './_scope_id.ts'

// The identities of the choices (USR-6, USR-10, DOM-24).

/** A choice of hers, by what it chooses: the active face; since the MVP, the theme (USR-10). */
export const choice = id({ format: z.enum(['the_active_face', 'the_theme']) })
