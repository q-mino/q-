import type { AnInvitationTexts } from '@q-mino/adapters-web/screens'

// An invitation, a link she opened (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]; to be reviewed on the phones at step 27).
export const an_invitation = {
  title: 'Invito',
  not_an_invitation:
    'Questo link è rovinato e non si apre. Chiedine un altro a chi te l’ha mandato.',
  wants_to_shake_your_hand: (name) => `${name} vuole stringerti la mano.`,
  if_you_accept:
    'Se accetti, entra tra i tuoi contatti. Tu entri tra i suoi appena il suo telefono riceve la tua risposta.',
  the_name_you_give: 'Con che nome vuoi vederlo tra i tuoi contatti',
  accept: 'Accetta',
  decline: 'No, grazie',
  on_its_way: (name) => `Stringo la mano a ${name}…`,
  it_waits_offline: 'Senza rete aspetta: parte da solo appena torna.',
  bonded: (name) => `${name} è tra i tuoi contatti.`,
  at_a_distance: 'Vi siete stretti la mano a distanza.',
  open_the_contact: 'Apri il contatto',
  to_my_contacts: 'Vai ai contatti',
  // [Q, A, 22 Nov 2026]: as the bond made, no identity claimed (WEB-20).
  bonded_already: (name) => `${name} era già tra i tuoi contatti.`,
  no_longer_holds: (name) =>
    `L’invito di ${name} non vale più: è già stato usato o è scaduto. Chiedine un altro.`,
} satisfies AnInvitationTexts
