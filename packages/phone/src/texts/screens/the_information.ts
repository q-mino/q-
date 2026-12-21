import type { TheInformationTexts } from '@q-mino/adapters-web/screens'

// The information (UX-R11): the release, the data on the phone, the server.
// The words of the storage were the app's frame's ([Q, C, 24 Nov 2026]);
// rewritten in the voice of `docs/ux/direction.md` § 3.
// [Q, C, provisional: A to confirm, 14 Dec 2026]

export const the_information = {
  title: 'Informazioni',
  cumino: 'Cumino',
  a_test_release: 'Versione di prova',
  the_release: 'Questa versione',
  the_version: (version) => `Versione ${version}`,
  the_code: 'Codice:',
  committed_on: (at, time_zone) =>
    `del ${new Intl.DateTimeFormat('it-IT', {
      dateStyle: 'short',
      timeStyle: 'short',
      timeZone: time_zone,
    }).format(new Date(at))}`,
  the_data: 'I dati sul telefono',
  the_storage: {
    persistent:
      'I tuoi contatti e i tuoi messaggi stanno solo su questo telefono. Il browser ha detto che li tiene.',
    best_effort:
      'I tuoi contatti e i tuoi messaggi stanno solo su questo telefono, e il browser può cancellarli se il telefono resta senza spazio.',
    not_told:
      'I tuoi contatti e i tuoi messaggi stanno solo su questo telefono, e il browser non dice se li terrà.',
  },
  what_she_can_do: 'Per tenerli al sicuro, installa Cumino dal menu del browser.',
  the_server: 'Il server',
} satisfies TheInformationTexts
