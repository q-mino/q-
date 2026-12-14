import type { MyContactsTexts } from '@q-mino/adapters-web/screens'

// Her contacts, the home (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]; to be reviewed on the phones at step 27).

const how_many = (count: number, one: string, more: string): string =>
  count === 1 ? `1 ${one}` : `${String(count)} ${more}`

export const my_contacts = {
  title: 'I miei contatti',
  none_yet: 'Non hai ancora contatti. Stringi una mano:',
  introduced_as: (name) => `si presenta come ${name}`,
  they_have_you: 'ti ha',
  not_yet: 'non ti ha ancora',
  the_menu: 'Menu',
  close_the_menu: 'Chiudi il menu',
  the_entries: {
    the_handshake_in_person: 'Stretta di mano di persona',
    the_handshake_at_a_distance: 'Stretta di mano a distanza',
    the_extensions: 'Estensioni',
    what_happened: 'Cosa è successo',
    the_introduction: 'Come funziona Cumino',
    the_server: 'Il server',
    // [Q, C, provisional: A to confirm] (WEB-32): A's word, «scegliere il tema».
    the_theme: 'Tema',
  },
  something_happened: (held_letters, happened) =>
    [
      held_letters > 0 ? how_many(held_letters, 'lettera ferma', 'lettere ferme') : '',
      happened > 0 ? how_many(happened, 'avviso', 'avvisi') : '',
    ]
      .filter((part) => part !== '')
      .join(', ') + ': guarda cosa è successo',
  // [Q, C, provisional: A to confirm] (WEB-30, 13 Dec 2026): the credit under the list, C's words.
  the_lines_are_of: (extensions) =>
    `Le anteprime sono di ${new Intl.ListFormat('it', { type: 'conjunction' }).format(extensions)}.`,
} satisfies MyContactsTexts
