import type { MyContactsTexts } from '@q-mino/adapters-web/screens'

// Her contacts, the home (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]); since
// U4 a list of chats, its words rewritten in the voice of `docs/ux/direction.md`
// § 3 and § 4 [Q, C, provisional: A to confirm, 14 Dec 2026].

const how_many = (count: number, one: string, more: string): string =>
  count === 1 ? `1 ${one}` : `${String(count)} ${more}`

export const my_contacts = {
  title: 'Cumino',
  the_list: 'I tuoi contatti',
  none_yet: {
    title: 'Ancora nessun contatto',
    says: 'In Cumino ci si aggiunge stringendosi la mano: di persona, o a distanza con un link.',
  },
  introduced_as: (name) => `Si presenta come ${name}`,
  not_yet: 'In attesa che ti aggiunga',
  open_the_card_of: (name) => `Apri la scheda di ${name}`,
  the_menu: 'Menu',
  the_entries: {
    the_extensions: 'Estensioni',
    the_theme: 'Impostazioni',
    the_introduction: 'Come funziona Cumino',
    the_information: 'Informazioni',
  },
  a_new_contact: 'Nuovo contatto',
  the_ways: {
    the_handshake_in_person: {
      name: 'Di persona',
      detail: 'Siete vicini: ognuno inquadra il codice dell’altro.',
    },
    the_handshake_at_a_distance: {
      name: 'A distanza',
      detail: 'Mandi un link a chi vuoi aggiungere.',
    },
  },
  what_happened: 'Cosa è successo',
  something_happened: (held_letters, happened) =>
    'Cosa è successo: ' +
    [
      held_letters > 0 ? how_many(held_letters, 'cosa da sistemare', 'cose da sistemare') : '',
      happened > 0 ? how_many(happened, 'avviso', 'avvisi') : '',
    ]
      .filter((part) => part !== '')
      .join(', '),
  turn_on: (extension) => `Accendi ${extension}`,
  // [Q, C, provisional: A to confirm] (WEB-30, 13 Dec 2026): the credit under the list, C's words.
  the_lines_are_of: (extensions) =>
    `Le anteprime sono di ${new Intl.ListFormat('it', { type: 'conjunction' }).format(extensions)}.`,
} satisfies MyContactsTexts
