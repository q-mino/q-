import type { TheCommonTexts } from '@q-mino/adapters-web/screens'

// The words every screen shares (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]; to be reviewed on the phones at step 27).

/** What a kernel's leaf said, by its event (USR-3), in her words. */
const the_kernels_events = new Map<string, string>([
  ['your_face_is_being_made', 'il tuo volto è pronto'],
  ['your_ticket_is_being_prepared', 'la stretta di mano si sta preparando'],
  ['you_are_bonded', 'siete tra i contatti l’uno dell’altro'],
  ['you_met_in_person', 'vi siete incontrati di persona'],
  ['your_introduction_is_sent', 'la tua presentazione è partita'],
  ['the_bond_is_renamed', 'il nome è cambiato'],
  ['the_bond_is_removed', 'il contatto è eliminato'],
  ['the_extension_is_active', 'l’estensione è accesa'],
  ['the_extension_is_deactivated', 'l’estensione è spenta'],
  ['the_offer_is_withdrawn', 'non usi più l’estensione con questo contatto'],
  ['the_extension_is_offered_again', 'usi di nuovo l’estensione con questo contatto'],
  ['the_bond_is_asked', 'la domanda è partita'],
  ['you_have_a_face_already', 'hai già un volto'],
  ['you_opened_their_ticket_already', 'vi eravate già stretti la mano'],
  ['the_bond_was_removed_already', 'il contatto era già eliminato'],
  ['the_extension_was_active_already', 'l’estensione era già accesa'],
  ['the_extension_was_not_active', 'l’estensione non era accesa'],
  ['the_offer_was_withdrawn_already', 'non la usavi già più con questo contatto'],
  ['the_extension_was_offered_already', 'la usavi già con questo contatto'],
  ['the_ticket_cannot_be_prepared', 'la stretta di mano non si può preparare'],
  ['their_ticket_cannot_be_opened', 'il suo invito è già stato usato o è scaduto'],
  ['there_is_no_such_bond', 'questo contatto non c’è'],
  [
    'the_manifest_is_not_the_installed_one',
    'l’estensione è cambiata nel frattempo: riapri la schermata',
  ],
  ['the_extension_cannot_be_deactivated', 'l’estensione non si può spegnere'],
  ['the_offer_cannot_be_withdrawn', 'non si può togliere a questo contatto'],
  ['the_extension_cannot_be_offered', 'non si può usare con questo contatto'],
  ['the_bond_cannot_be_asked', 'non si può chiedere a questo contatto'],
])

export const common = {
  back: 'Indietro',
  opening: 'Apro Cumino…',
  // The start's fault, in A's words for the start [Q, A, 22 Nov 2026].
  it_does_not_start: 'Cumino non parte.',
  why: 'Perché',
  // The data of an older test release (WEB-8) [Q, A, 23 Nov 2026].
  the_data_of_an_older_test_release:
    'I dati su questo telefono vengono da una versione di prova precedente, che questa non sa più leggere. Per ripartire vanno cancellati: contatti e messaggi compresi.',
  // [Q, C, provisional: A to confirm]
  clear_the_data_and_start_again: 'Cancella i dati e riparti',
  in_progress: 'Un momento…',
  how_it_ended: {
    done: 'Fatto',
    done_already: 'Era già fatto',
    cannot_be_done: 'Non è stato possibile',
    no_longer_followed: 'Non è più in corso',
    the_extension_cannot_be_reached: 'L’estensione non risponde',
    the_app_cannot_do_it: 'Cumino non ci è riuscito. Riprova tra poco',
  },
  cannot_be_reached: { it_is_not_active: 'è spenta', it_has_stopped: 'si è fermata' },
  the_kernels_events: (event) => the_kernels_events.get(event),
  something_went_wrong: 'Il tuo ultimo gesto non è arrivato a Cumino. Riprova.',
  // A word of C's, the gallery's first [Q, C, 24 Nov 2026].
  what_it_does_not_guarantee: 'Cosa Cumino non garantisce',
  the_mark_of: (name) => name,
  // A word an extension's words lack, drawn as a fault in place of the whole text (WEB-22).
  a_word_missing: (name) => `«${name}»: manca la parola dell’estensione`,
  // The strip (UI-5): no network told apart from a relay silent [Q, A, 23 Nov 2026].
  no_network: 'Senza rete · i messaggi aspettano',
  the_relay_does_not_answer: 'Il server non risponde · i messaggi aspettano',
  // The relay full (REL-3, UI-5), a word of C's [Q, C, provisional: A to confirm, 26 Nov 2026].
  the_relay_is_full: 'Il server è pieno · i messaggi aspettano',
  // The Nostr relays (Nostr's stage 1, plan § 2.9): the strip and the flaws,
  // words of C's [Q, C, provisional: A to confirm, 12 Dec 2026], for the
  // discussion of the design (decision 8 (a)).
  the_nostr_relays_do_not_answer: 'Alcuni server non rispondono · certi messaggi aspettano',
  what_the_nostr_relays_do_not_guarantee: 'Cosa i relay Nostr non garantiscono',
  the_flaws_of_the_nostr_relays: [
    'Chi si collega a un relay Nostr che non chiede di identificarsi vede la chiave della casella, quando arrivano le lettere e quanto pesano, e può scaricarle sigillate: non aprirle.',
    'Ai relay Nostr Cumino chiede di dimenticare le lettere dopo 7 giorni: lo chiede, non lo può garantire.',
    'Ogni relay vede l’indirizzo di rete di chi deposita e di chi ritira, e può supporre che più caselle ritirate dallo stesso telefono siano della stessa persona: con più relay, più occhi.',
    'Un relay può tacere, perdere o rifiutare: una lettera arriva almeno una volta, da almeno un relay, oppure aspetta.',
    'Le lettere di Cumino si riconoscono dal loro formato: fra gli altri messaggi di Nostr non si confondono del tutto.',
  ],
  the_points: {
    opens_the_page: (label) => `Apri la pagina «${label}»`,
    no_document: 'Questa parte dell’estensione manca in questa versione di Cumino.',
    // K-3 (provisional, C's, 27 Nov 2026, part M4 of messaging).
    the_part_does_not_load:
      'Questa parte dell’estensione non si è caricata. Controlla la rete e riapri la schermata.',
    the_part_fell: 'Questa parte dell’estensione si è fermata per un errore. Riapri la schermata.',
    // WEB-30 (provisional, C's, 24 Nov 2026).
    the_slot: {
      takes_the_screen: 'Apri',
      gives_it_back: 'Indietro',
      who_has_the_screen: 'Questa schermata è di',
    },
  },
} satisfies TheCommonTexts
