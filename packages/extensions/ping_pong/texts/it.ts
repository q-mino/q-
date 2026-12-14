import type * as boundary from '@q-mino/boundary'
import type { manifest } from '../manifest.ts'
import type { registry } from '../persona/self/_registry.ts'

// Ping pong's words in Italian (EXT-16, WEB-22; A, 22 Nov 2026), the texts
// the kernel draws in its mark (confirmed by Alessandro, 22 Nov 2026, the
// label "Ping" and "ping annullato" with them; to be reviewed on the phones
// at step 27):
// its name, the label of its action, and words for each own event of the
// leaf its action invokes on `self`, typed by its declaration and the
// registry of `self`, so that a word missing does not compile. The events
// the kernel tells in its own words (the base events, the wait over: USR-3)
// need none. Its build writes it as data, `texts/it.json`
// (`pnpm --filter @q-mino/ping_pong words`), the one form the kernel reads:
// no module of the extension runs to draw.

export const words = {
  name: 'Ping pong',
  // [Q, C, provisional: A to confirm, 14 Dec 2026] (UX-R18)
  what_it_is_for: 'Manda un ping a un contatto e aspetta il suo pong.',
  actions: { ping: 'Ping' },
  // The wait of a ping, up to a minute, named by what it does (UX-R20). [Q, C, provisional: A to confirm, 14 Dec 2026]
  waits: { ping: 'Mando il ping e aspetto il pong: fino a un minuto…' },
  slots: {},
  pages: {},
  // How a ping ended, each a whole sentence in the voice of `docs/ux/direction.md` § 3 (UX-R20, UX-R28): the
  // silence told whole and calm, since it is the first she meets. A's words of 22 Nov 2026 («pong!», «nessuna
  // risposta», «ping annullato») kept as their first words. [Q, C, provisional: A to confirm, 14 Dec 2026]
  events: {
    the_ping_is_sent: 'Ping mandato: aspetto il pong…',
    the_ping_cannot_be_sent: 'Il ping non è partito.',
    pong: 'Pong!',
    no_response:
      'Nessuna risposta. Il tuo contatto non ha il ping pong acceso, non lo usa con te, o non ha aperto Cumino: Cumino non sa dirti quale.',
    the_peer_cannot_answer: 'Il telefono del tuo contatto non può rispondere al ping.',
    called_off: 'Ping annullato: hai spento il ping pong, o non lo usi più con questo contatto.',
  },
} satisfies boundary.Words<typeof manifest, typeof registry>
