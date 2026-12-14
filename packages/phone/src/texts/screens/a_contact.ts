import type { AContactTexts } from '@q-mino/adapters-web/screens'

// A contact (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]; to be reviewed on the phones at step 27).

export const a_contact = {
  title: 'Contatto',
  no_such_contact: 'Questo contatto non c’è più.',
  introduced_as: (name) => `Si presenta come ${name}`,
  the_handshake: {
    in_person: (when) => `Vi siete stretti la mano di persona, il ${when}`,
    at_a_distance: (when) => `Vi siete stretti la mano a distanza, il ${when}`,
  },
  when: (at, time_zone) =>
    new Intl.DateTimeFormat('it-IT', {
      dateStyle: 'long',
      timeStyle: 'short',
      timeZone: time_zone,
    }).format(new Date(at)),
  the_confirmation: {
    awaited: 'Non ti ha ancora aggiunto',
    received: 'Vi siete aggiunti a vicenda',
  },
  their_relays: 'Server da cui passano le sue lettere',
  the_details: 'Dettagli del legame',
  what_you_share: (name) => `Estensioni con ${name}`,
  shared: 'Potete usarla insieme',
  not_shared: 'Non la usi con questo contatto',
  rename_it: 'Cambia nome',
  the_name: 'Nome',
  give_the_name: 'Salva il nome',
  renaming: 'Salvo il nome…',
  stop_renaming: 'Lascia stare',
  remove_it: 'Elimina il contatto',
  remove_it_really: (name) => `Vuoi eliminare ${name} dai tuoi contatti?`,
  yes_remove_it: 'Elimina',
  keep_it: 'Tieni',
  no_extension_active: 'Nessuna estensione accesa.',
  ask_for_the_extensions_in_common: 'Cosa possiamo usare insieme?',
  the_answer: {
    // [Q, A, 22 Nov 2026] (UI-5): the answer waiting, and no answer, by why.
    waiting: 'Aspetto la risposta…',
    in_common: (names) => `Potete usare insieme: ${names.join(', ')}.`,
    none_in_common: 'Per ora niente: nessuna estensione accesa da entrambi.',
    // [Q, A, 22 Nov 2026] (UI-5).
    no_answer: {
      no_response: 'Nessuna risposta: Cumino non sa dirti perché.',
      the_peer_cannot_answer: 'Il suo telefono non può rispondere a questa domanda.',
    },
  },
} satisfies AContactTexts
