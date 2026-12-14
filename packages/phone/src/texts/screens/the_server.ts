import type { TheServerTexts } from '@q-mino/adapters-web/screens'

// The server, 1c (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]); since U4 short,
// the machine's words under «Dettagli» (UX-R10, UX-R27)
// [Q, C, provisional: A to confirm, 14 Dec 2026].

export const the_server = {
  title: 'Il server',
  it_carries_your_letters:
    'Le tue lettere passano da un server. Dice di trasportarle senza aprirle.',
  it_sees:
    'Vede quando arrivano e quanto pesano, a quale casella vanno, e l’indirizzo di rete del telefono.',
  it_does_not_see:
    'Non vede il tuo nome, i tuoi contatti, cosa c’è scritto: le lettere sono sigillate.',
  it_is_told_not_guaranteed: 'Cumino non può verificarlo: te lo dice, non lo garantisce.',
  the_details: 'Dettagli',
  its_address: (address) => `Il server di questa versione: ${address}`,
  // [Q, C, provisional: A to confirm] (REL-8): the link to docs/relay.md, in English.
  its_public_configuration:
    'Cosa dichiara chi lo gestisce: la sua configurazione pubblica (in inglese)',
  // [Q, C, provisional: A to confirm, 12 Dec 2026] (Nostr's stage 1, REL-8).
  the_nostr_relays: (addresses) =>
    `Le lettere passano anche da relay Nostr, server gestiti da altri: ${addresses.join(' · ')}.`,
  what_the_nostr_relays_are: 'Cosa sono i relay Nostr e cosa vedono (in inglese)',
  go_on: 'Continua',
} satisfies TheServerTexts
