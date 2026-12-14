import type * as boundary from '@q-mino/boundary'
import type { manifest } from '../manifest.ts'
import type { registry } from '../persona/self/_registry.ts'

// Messaging's words in Italian (EXT-16, WEB-22; MSG-10; part M2), the texts
// the kernel draws for it: its name and the labels of its slots, typed by its
// declaration and the registry of `self`, so that a word missing does not
// compile. No action, so no words of events: the part tells its messages
// in its own words (part M5). Provisional [Q, C, provisional: A to
// confirm]. Its build writes it as data, `texts/it.json`
// (`pnpm --filter @q-mino/messaging words`), the one form the kernel reads.

export const words = {
  name: 'Messaggi',
  // [Q, C, provisional: A to confirm, 14 Dec 2026] (UX-R18, UX-R9)
  what_it_is_for: 'Scrivi ai tuoi contatti e leggi cosa ti scrivono.',
  actions: {},
  // The slot on a row of her contacts (MSG-15, part M4): the same part, the same word.
  slots: { the_chat: 'Chat', the_chat_in_my_contacts: 'Chat' },
  pages: {},
  events: {},
} satisfies boundary.Words<typeof manifest, typeof registry>

/**
 * The words of its part, the chat (MSG-7, MSG-13, MSG-6; part M5; drawn
 * anew in U5, UX-R6, UX-R7, UX-R8): what it tells in the line on a
 * contact's row and on the whole screen, the conversation. The part's own,
 * never read by the kernel (so not in `texts/it.json`). In the voice of
 * `docs/ux/direction.md` § 3: hers («messaggio», «contatto»), «Cumino» by
 * name for what it cannot know, the machine's words only in a message's
 * details. Provisional [Q, C, provisional: A to confirm, 14 Dec 2026]. The
 * times come formatted by the part, in the phone's zone.
 */
export const the_words_of_the_chat = {
  /** In its place: the chat in a line, on a contact's row and on a contact's screen. */
  the_line: {
    none: 'Ancora nessun messaggio',
    /** Before her own last message, to a screen reader. */
    mine: 'Tu:',
    to_read: (how_many: number) =>
      how_many === 1 ? '1 messaggio da leggere' : `${String(how_many)} messaggi da leggere`,
    not_read: 'Chat non disponibile ora',
  },
  /** On the whole screen: the conversation. */
  the_conversation: {
    the_list: 'Messaggi della chat',
    reading: 'Apro la chat…',
    /** No message yet: what to do, and how a message leaves (the place of «crittografia end-to-end»). */
    none: {
      title: 'Scrivi il primo messaggio',
      says: 'Parte sigillato dal tuo telefono: lo apre solo il tuo contatto.',
    },
    not_read: 'La chat non si apre: Messaggi non risponde.',
    read_again: 'Riprova',
    older: 'Messaggi precedenti',
    /** Who wrote it and when, to a screen reader: «Tu, oggi alle 10:00». */
    by_me: (when: string) => `Tu, ${when}`,
    by_them: (when: string) => `Il tuo contatto, ${when}`,
    /** Where what she has not read begins. */
    to_read: (how_many: number) =>
      how_many === 1 ? '1 messaggio da leggere' : `${String(how_many)} messaggi da leggere`,
    /** The gesture back to the newest message, and the same when one came meanwhile. */
    to_the_newest: 'Vai all’ultimo messaggio',
    to_the_newest_one_came: 'Nuovi messaggi: vai all’ultimo',
  },
  /**
   * What Cumino tells in the conversation itself, where it happens (UX-R7):
   * why her message waits. Calm, never a fault: silence is a state.
   */
  told: {
    /** Her message has waited a minute, and none of hers was ever delivered in this chat. */
    silence:
      'Il tuo contatto riceve i messaggi quando apre Cumino con Messaggi acceso. Cumino non sa dirti se li ha visti.',
    /** Her message has waited a minute, in a chat where hers were delivered before. */
    waiting: 'In attesa che il tuo contatto apra Cumino.',
    no_network: 'Senza rete: i messaggi partono appena torna.',
  },
  /**
   * Where her message stands, in a word (MSG-13): the name of its glyph for
   * a screen reader on every message, drawn where it tells her something.
   */
  the_stages: {
    on_its_way: 'in attesa',
    delivered: 'consegnato',
    no_receipt: 'nessuna conferma dopo 7 giorni',
    could_not_be_delivered: 'non consegnato',
    called_off: 'annullato',
    held: 'non partito',
    put_aside: 'lasciato perdere',
  },
  /** The same, in a line on a contact's row, where room is short. */
  the_stages_in_a_line: {
    on_its_way: 'in attesa',
    delivered: 'consegnato',
    no_receipt: 'nessuna conferma',
    could_not_be_delivered: 'non consegnato',
    called_off: 'annullato',
    held: 'non partito',
    put_aside: 'lasciato perdere',
  },
  /** The details of a message, in a sheet at her tap (MSG-6, MSG-13, UX-R8). */
  the_details: {
    title: 'Dettagli del messaggio',
    /** The gesture on a bubble that opens them. */
    opens: 'Dettagli del messaggio',
    written: 'Scritto',
    received: 'Ricevuto',
    received_by: (when: string) => `${when}, secondo il tuo telefono`,
    declared: 'Ora dichiarata',
    declared_by: (when: string) => `${when}, secondo il suo telefono`,
    signature: 'Firma',
    signature_valid: 'Valida: è di un tuo contatto',
    mailbox: 'Casella',
    the_bond_s_mailbox: 'Quella del vostro legame',
    stage: 'Stato',
    learned: 'Aggiornato',
    learned_by: (when: string) => `${when}, secondo il tuo telefono`,
    /** Where it stands, said whole: the stage's word with a capital, and why. */
    why: {
      on_its_way:
        'Aspetta la conferma del tuo contatto: arriva quando apre Cumino con Messaggi acceso, entro 7 giorni.',
      on_its_way_with_no_network: 'Il telefono non ha rete: parte appena torna.',
      delivered: 'La conferma del tuo contatto è arrivata.',
      no_receipt:
        'In 7 giorni la conferma non è arrivata: forse non l’ha ricevuto, forse la conferma si è persa.',
      could_not_be_delivered: 'Il telefono del tuo contatto non può riceverlo.',
      called_off: 'Hai spento Messaggi, o l’hai tolto a questo contatto, mentre aspettava.',
      held: 'La sua lettera si è fermata prima di partire. La trovi anche in «Cosa è successo».',
      put_aside: 'Hai lasciato perdere la sua lettera in «Cosa è successo».',
    },
    send_again: 'Invia di nuovo',
    copy: 'Copia il testo',
    copied: 'Testo copiato',
    not_copied: 'Il testo non si è copiato',
  },
  /** When, in words: today, yesterday, or the date. */
  the_times: {
    today_at: (hour: string) => `oggi alle ${hour}`,
    yesterday_at: (hour: string) => `ieri alle ${hour}`,
    on_at: (date: string, hour: string) => `${date} alle ${hour}`,
    today: 'Oggi',
    yesterday: 'Ieri',
    yesterday_short: 'ieri',
  },
  /** The field and its gesture. */
  the_field: {
    label: 'Messaggio',
    placeholder: 'Scrivi un messaggio',
    send: 'Invia',
    not_written: 'Il messaggio non è stato salvato. Riprova.',
  },
  /** What a screen reader is told politely, as it comes. */
  announced: {
    theirs: (text: string) => `Nuovo messaggio: ${text}`,
    mine: (stage: string, text: string) => `Tuo messaggio, ${stage}: ${text}`,
  },
} as const
