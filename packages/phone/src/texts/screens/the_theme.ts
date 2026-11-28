import type { TheThemeTexts } from '@q-mino/adapters-web/screens'

// The theme (WEB-32; A, 28 Nov 2026: «scegliere il tema», «usa di default il
// tema predefinito di sistema»). [Q, C, provisional: A to confirm]

export const the_theme = {
  title: 'Tema',
  which: 'Come vuoi vedere Cumino?',
  the_themes: {
    like_the_phone: {
      name: 'Come il telefono',
      detail: 'Chiaro o scuro, come è impostato il telefono',
    },
    roano: { name: 'Chiaro', detail: 'Sempre chiaro' },
    lavagna: { name: 'Scuro', detail: 'Sempre scuro' },
  },
} satisfies TheThemeTexts
