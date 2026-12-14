import type { WhatHappenedTexts } from '@q-mino/adapters-web/screens'

// What happened (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]; to be reviewed on the phones at step 27).

/** The letters held and what happened without a fact, told here and in an extension's mark. */
export const the_news = {
  the_held_letters: 'Da sistemare',
  why_it_is_held: {
    it_could_not_be_delivered: 'Non è partita',
    what_came_back_was_refused: 'Quello che è tornato è stato rifiutato',
    it_was_done_otherwise_before: 'Era già stata fatta in un altro modo',
    the_app_could_not_read_what_came_back: 'L’app non è riuscita a leggere quello che è tornato',
  },
  send_it_again: 'Riprova',
  why_aside: 'Perché (se vuoi dirlo)',
  put_it_aside: 'Lascia perdere',
  put_it_aside_really: 'Lascia perdere',
  what_happened: 'Avvisi',
  happened: {
    a_request_met_silence: 'Un contatto ti ha cercato e il tuo telefono non ha risposto',
    a_letter_could_not_be_opened: 'È arrivata una lettera che non si apre',
    a_response_came_unasked: 'È arrivata una risposta che non avevi chiesto, o in ritardo',
    a_letter_was_refused: 'Una lettera è stata rifiutata',
    a_response_could_not_be_sent: 'Una tua risposta non è partita',
    // [Q, A, 23 Nov 2026]: a request of the kernel's over what a letter carries (PST-12).
    a_request_could_not_be_sent: 'Una tua richiesta non è partita: troppo grande per una lettera',
    an_extension_did_what_it_does_not_declare: 'Ha fatto qualcosa che non aveva dichiarato',
    an_extension_fell: 'Si è fermata',
    a_request_was_not_answered: 'Una richiesta non ha avuto risposta',
  },
  the_silence_because: {
    the_extension_is_not_installed: 'l’estensione non è installata',
    the_extension_is_not_active: 'l’estensione è spenta',
    the_extension_is_not_offered_to_the_bond: 'non usi l’estensione con quel contatto',
  },
  the_fall: {
    the_first: 'è ripartita',
    the_second: 'per la seconda volta, e resta ferma',
  },
} satisfies WhatHappenedTexts['the_news']

export const what_happened = {
  title: 'Cosa è successo',
  nothing_happened: 'Tutto a posto',
  nothing_happened_says:
    'Qui trovi i messaggi non partiti e gli avvisi di Cumino, quando ce ne sono.',
  in_progress: 'In corso',
  the_activities: {
    make_my_first_face: 'Creo il tuo volto',
    prepare_a_ticket: 'Preparo una stretta di mano',
    open_their_ticket: 'Stringo una mano',
    rename_a_bond: 'Cambio il nome di un contatto',
    remove_a_bond: 'Elimino un contatto',
    activate_an_extension: 'Accendo un’estensione',
    deactivate_an_extension: 'Spengo un’estensione',
    withdraw_the_offer_from_a_bond: 'Tolgo un’estensione a un contatto',
    offer_an_extension_to_a_bond: 'Accendo un’estensione con un contatto',
    ask_a_bond_for_the_extensions_in_common: 'Chiedo a un contatto cosa potete usare insieme',
    use_an_action: 'Aspetto la risposta di un contatto',
    send_a_held_letter_again: 'Riprovo a mandare',
    put_a_held_letter_aside: 'Lascio perdere una cosa da sistemare',
  },
  the_kernels: 'Cumino',
  the_news,
} satisfies WhatHappenedTexts
