import type { TheExtensionsTexts } from '@q-mino/adapters-web/screens'

// The extensions installed (Alessandro, 22 Nov 2026 [Q, A, 22 Nov 2026]; to be reviewed on the phones at step 27).

export const the_extensions = {
  title: 'Estensioni',
  none: 'Nessuna estensione installata.',
  is: {
    active: 'Accesa',
    not_active: 'Spenta',
    waiting_for_the_new_manifest: 'Chiede permessi nuovi',
  },
} satisfies TheExtensionsTexts
