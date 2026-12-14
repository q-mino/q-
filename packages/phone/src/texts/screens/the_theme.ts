import type { TheThemeTexts } from '@q-mino/adapters-web/screens'

// The settings: the theme (WEB-32; A, 28 Nov 2026: «scegliere il tema», «usa di
// default il tema predefinito di sistema») and, since U4, the size of the text
// (WEB-34, UX-R29). [Q, C, provisional: A to confirm]

export const the_theme = {
  title: 'Impostazioni',
  which: 'Tema',
  the_themes: {
    like_the_phone: {
      name: 'Come il telefono',
      detail: 'Chiaro o scuro, come è impostato il telefono',
    },
    roano: { name: 'Chiaro', detail: 'Sempre chiaro' },
    lavagna: { name: 'Scuro', detail: 'Sempre scuro' },
  },
  which_size: 'Dimensione del testo',
  the_sizes: { as_it_is: 'Normale', large: 'Grande', larger: 'Molto grande' },
  a_sample: 'Così leggerai i messaggi e tutto il resto.',
} satisfies TheThemeTexts
