// The words of the relay's pages, Italian, the first language (CLAUDE.md,
// "Language"): of a stand's (INV-7): what the assistant is, what leaves the
// network, when it answers, the steps, the link; and of the relay's own
// (REL-4, UX-R36). Every one provisional
// [Q, C, provisional: A to confirm]: the assistant's README, § Its words.

export const words = {
  // The name the signature at the top says (PWA-7).
  cumino: 'Cumino',
  title: "L'assistente di Cumino",
  what_it_is:
    "L'assistente è un contatto dentro Cumino a cui chiedere del progetto: come funziona, domande, idee, richieste di funzionalità, consigli. Risponde Claude, un'intelligenza artificiale.",
  before_writing: 'Prima di scrivergli',
  it_leaves_the_network: {
    before: 'Quello che gli scrivi ',
    marked: 'esce dalla rete di Cumino',
    after:
      ': lo legge Claude, un servizio esterno di Anthropic, e la chat resta sul computer di Alessandro, che cura Cumino e può leggerla. Non è una chat solo fra voi due.',
  },
  the_notes:
    "Se gli chiedi di salvare un'idea, finisce nelle note del progetto, anonima e riscritta con parole sue.",
  when_it_answers:
    'Risponde quando il computer di Alessandro è acceso: se è spento i tuoi messaggi aspettano fino a una settimana, e la risposta arriva più tardi.',
  what_it_answers: 'Risponde solo su Cumino, e a un numero limitato di messaggi al giorno.',
  how_to_add_it: 'Come aggiungerlo',
  install_cumino: 'Installa Cumino',
  // The app's own words for the same step (UX-R37): its first screen asks «Come ti chiami?».
  make_your_face: 'Scrivi come ti chiami',
  turn_on_messaging:
    'Accendi Messaggi: Cumino te lo propone appena hai un contatto, o lo trovi nel menu, fra le estensioni',
  take_the_link:
    "Prendi il link qui sotto e aprilo sul telefono dove hai Cumino: l'assistente diventa un tuo contatto e ti scrive per primo.",
  the_button: 'Prendi il link',
  one_link_one_person:
    'Ogni link vale per una persona sola. Dal computer, inquadra il QR col telefono.',
  here_is_your_link: 'Ecco il tuo link',
  open_in_cumino: 'Apri in Cumino',
  the_qr: 'Il QR del link, da inquadrare col telefono',
  use_it_soon:
    "Usalo entro un giorno, e non darlo ad altri: vale per chi lo apre per primo. Se l'assistente non ti scrive entro un paio di giorni, prendine un altro.",
  no_links_now:
    "Ora non ci sono link: il computer dell'assistente è spento, o i link di oggi sono finiti. Riprova più tardi.",
  not_there_yet: "L'assistente non è ancora arrivato: torna fra qualche giorno.",
  back: 'Torna alla pagina',
  the_qr_too_long: 'Il link è troppo lungo per un QR: aprilo dal telefono.',
  // The relay's own page (REL-4, UX-R36), in the words of the app's screen of
  // the server. [Q, C, provisional: A to confirm, 14 Dec 2026]
  the_relay: {
    title: 'Un server di Cumino',
    what_it_is:
      'Da qui passano le lettere di chi usa Cumino. Partono sigillate dal telefono di chi scrive: questo server le tiene finché il telefono di chi le riceve le ritira, e non le può aprire.',
    what_it_sees: {
      title: 'Cosa vede',
      points: [
        'Quando arriva una lettera, quanto pesa e in quale casella va.',
        'L’indirizzo di rete di chi si collega, come ogni server: solo in memoria, mai scritto.',
        'Non vede chi scrive, a chi, né cosa c’è scritto.',
      ],
    },
    what_it_keeps: {
      title: 'Cosa tiene',
      points: [
        'Le lettere, sigillate, per otto giorni: poi le dimentica, ritirate o no.',
        'Gli inviti dell’assistente di Cumino, in chiaro, finché qualcuno li prende o scadono.',
        'Nessun registro degli accessi.',
      ],
    },
    not_a_guarantee: {
      title: 'È una dichiarazione, non una garanzia',
      says: 'Lo dice chi gestisce questo server, e Cumino non può verificarlo. Per questo le lettere viaggiano sigillate.',
    },
    the_public_configuration: 'Leggi la configurazione pubblica del server',
    this_build: {
      title: 'Cosa gira qui',
      version: 'Versione',
      source: 'Codice sorgente',
      free_software:
        'Cumino è software libero (AGPL): il codice che gira su questo server è quello del link qui sopra.',
    },
  },
} as const
