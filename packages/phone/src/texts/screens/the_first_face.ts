import type { TheFirstFaceTexts } from '@q-mino/adapters-web/screens'

// The first face (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]); since U4 the
// welcome too (UX-R10), in the words of `docs/ux/direction.md` § 4
// [Q, C, provisional: A to confirm, 14 Dec 2026].
export const the_first_face = {
  title: 'Cumino',
  what_cumino_is: 'Messaggi fra persone che si sono strette la mano.',
  what_is_your_name: 'Come ti chiami?',
  what_a_face_is: 'È il nome con cui ti presenti ai tuoi contatti. In Cumino si chiama volto.',
  your_name: 'Il tuo nome',
  make_it: 'Continua',
  making: 'Creo il tuo volto…',
} satisfies TheFirstFaceTexts
