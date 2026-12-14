import type { AnExtensionTexts } from '@q-mino/adapters-web/screens'
import { the_news } from './what_happened.ts'

// An extension's own screen (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]; to be reviewed on the phones at step 27).

/** Where a point is drawn, by its place's name; a place of no kernel's screen, by its name. */
const the_places = new Map<string, string>([
  ['a_bond', 'nella scheda dei contatti con cui la usi'],
  // MSG-15 (provisional, C's, 27 Nov 2026, part M4 of messaging).
  ['a_bond_in_my_contacts', 'nella lista dei tuoi contatti'],
  ['the_extension', 'in questa schermata'],
])

const the_place = (place: string): string => the_places.get(place) ?? `nel posto «${place}»`

export const an_extension = {
  title: 'Estensione',
  no_such_extension: 'Questa estensione non è installata.',
  the_version: (version) => `Versione ${version}`,
  is: {
    active: 'Accesa',
    not_active: 'Spenta',
    waiting_for_the_new_manifest: 'È ferma: chiede permessi nuovi, che Cumino ti mostra prima.',
  },
  may: {
    activate: 'Accendi',
    accept_the_new_manifest: 'Leggi cosa chiede',
    deactivate: 'Spegni',
    wait: 'Un momento…',
  },
  turned: {
    on: 'Prima di accenderla, Cumino ti mostra cosa potrà fare.',
    off: 'Se la spegni, non riceve e non manda niente.',
  },
  the_notice: (extension) => `Cosa potrà fare ${extension}`,
  what_cumino_cannot_guarantee: 'Cosa Cumino non può garantire',
  the_details: 'Dettagli',
  what_it_asks: {
    to_see_the_peers_key: 'Riconoscere i tuoi contatti (dalla loro chiave)',
    to_see_the_name_of_the_bond: 'Vedere il nome che dai ai tuoi contatti',
    // [Q, C, provisional: A to confirm] (MSG-8, 26 Nov 2026).
    to_see_the_time_they_declare: 'Vedere l’ora che i tuoi contatti dichiarano nei loro messaggi',
    to_send_requests_on_your_bonds: 'Scrivere ai tuoi contatti a nome tuo',
    a_storage_of_its_own: 'Tenere i suoi dati in uno spazio suo, sul telefono',
    // [Q, A, 24 Nov 2026] (USR-7; EXT-13: integrated means trusted); its last sentence, the mark's flaw
    // (WEB-30, the MVP's part 3): [Q, C, 24 Nov 2026], provisional.
    all_that_cumino_reaches:
      'È parte dell’app, quindi fidata: arriva a tutto ciò a cui arriva Cumino, rete compresa. L’elenco qui sopra dice cosa dichiara, non cosa può fare. Può anche ridisegnare lo schermo: il segno che dice «questo viene dall’estensione» vale solo se lei lo lascia stare.',
    its_parts_act_with_no_tap:
      'Quello che mostra può agire senza che tu tocchi niente, e Cumino non può impedirlo.',
  },
  // The leaves' names are the machine's (UX-R27): told by the manifest, not here.
  to_answer_your_bonds: () => 'Rispondere ai tuoi contatti quando ti scrivono',
  a_place_on_your_screens: {
    action: (name, place) => `Mostrare il pulsante «${name}» ${the_place(place)}`,
    slot: (name, place) => `Mostrare «${name}» ${the_place(place)}`,
    page: (name, place) => `Aprire la pagina «${name}» ${the_place(place)}`,
  },
  accept: 'Accendi',
  do_not_accept: 'Non ora',
  no_news: 'Niente da segnalare.',
  the_news,
} satisfies AnExtensionTexts
