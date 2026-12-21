import type { TheHandshakeInPersonTexts } from '@q-mino/adapters-web/screens'

// The handshake in person, the crossed QR (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]; to be reviewed on the phones at step 27).
export const the_handshake_in_person = {
  title: 'Di persona',
  getting_the_ticket_ready: 'Preparo il tuo codice…',
  the_ticket_cannot_be_prepared: 'Non riesco a preparare il tuo codice.',
  try_again: 'Riprova',
  show_and_scan: 'Mostra il tuo codice e inquadra il suo. Se fa fatica, alza la luminosità.',
  the_qr: 'Il tuo codice QR',
  too_long_for_a_qr: 'Il tuo codice è troppo lungo per un QR: ecco il suo link.',
  the_camera: {
    off: 'Accendo la fotocamera…',
    refused: 'La fotocamera non è permessa: consentila al browser per inquadrare il suo QR.',
    missing: 'Non trovo una fotocamera.',
    busy: 'La fotocamera è occupata da un’altra app.',
  },
  // [Q, A, 23 Nov 2026]: the gesture that turns the camera, shown only where the device has more than one.
  turn_the_camera: {
    to_the_rear: 'Usa la fotocamera posteriore',
    to_the_front: 'Usa la fotocamera anteriore',
  },
  scanned: {
    no_ticket: 'Il codice inquadrato non è di Cumino.',
    a_ticket_out_of_its_form: 'Il codice inquadrato è rovinato: chiedi di mostrartene uno nuovo.',
  },
  // [Q, A, 23 Nov 2026]: her QR stays once she read theirs, until «Fatto» (UI-5, 23 Nov 2026).
  their_ticket_read:
    'Codice letto. Tieni il telefono fermo finché anche l’altro telefono legge il tuo.',
  done: 'Fatto',
  opening_their_ticket: (name) => `Stringo la mano a ${name}…`,
  // "di persona" only when her node said so (BND-10, 21 Nov 2026).
  bonded: (name) => `${name} è tra i tuoi contatti.`,
  bonded_in_person: (name) => `${name} è tra i tuoi contatti. Vi siete stretti la mano di persona.`,
  // [Q, A, 22 Nov 2026]: as the bond made, no identity claimed (WEB-20).
  bonded_already: (name) => `${name} era già tra i tuoi contatti.`,
  open_the_contact: 'Apri il contatto',
  shake_another_hand: 'Stringi un’altra mano',
  their_ticket_cannot_be_opened: (name) =>
    `Il codice di ${name} non vale più: è già stato usato o è scaduto.`,
  scan_again: 'Chiedi di mostrartene uno nuovo e inquadralo.',
} satisfies TheHandshakeInPersonTexts
