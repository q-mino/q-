// The theme the page wears (USR-10, WEB-26, WEB-32; A, 28 Nov 2026: «Se
// possibile, usa di default il tema predefinito di sistema»): the scheme of
// the page's root, the colour of the browser's bar, and the theme kept for
// the page's next start, so that the page is drawn in it before her node is
// read (`phone/public/the_theme.js`, the only other reader of the key). The
// browser's objects given, typed by the parts used (WEB-5).

import type * as choices_value from '@q-mino/domains/user/choices/_value.ts'

/** The colour scheme of the page's root (WEB-26): both, the phone's choosing between Roano and Lavagna; Roano's; Lavagna's. */
export type AScheme = 'light dark' | 'light' | 'dark'

/** The scheme of a theme: none chosen, as the phone's. */
export const the_scheme_of = (theme: choices_value.a_theme | undefined): AScheme => {
  switch (theme) {
    case undefined:
    case 'like_the_phone':
      return 'light dark'
    case 'roano':
      return 'light'
    case 'lavagna':
      return 'dark'
  }
}

/** The key the theme is kept under for the page's start, in the origin's local storage (`phone/public/the_theme.js` reads it). */
export const the_key_of_the_theme = 'cumino.theme'

/** The page's parts the theme is worn on (WEB-5): its document, and its local storage, which a private window may refuse. */
export interface ThePageOfTheTheme {
  readonly document: Pick<Document, 'documentElement' | 'querySelectorAll'>
  readonly storage: () => Pick<Storage, 'setItem' | 'removeItem'>
}

/** The media of a bar's colour of this scheme (`data-scheme`) when the page wears `worn`: by the phone's scheme, always, or never. */
const the_media_of = (its: string, worn: AScheme): string =>
  worn === 'light dark' ? `(prefers-color-scheme: ${its})` : its === worn ? 'all' : 'not all'

/**
 * The page wears a theme: its root's scheme, which every token of the look
 * resolves by (`light-dark()`, WEB-26); the bar's colours, each of the
 * page's `theme-color` metas named by its scheme (`data-scheme`), the one
 * of the theme always, the other never, both by the phone's scheme when it
 * is the phone's; and the theme kept for the next start (none kept for the
 * phone's). A storage refused keeps nothing: the next start is drawn as the
 * phone's until her node is read.
 */
export const the_theme_on_the_page =
  (page: ThePageOfTheTheme) =>
  (theme: choices_value.a_theme | undefined): void => {
    const worn = the_scheme_of(theme)
    page.document.documentElement.style.colorScheme = worn
    for (const meta of page.document.querySelectorAll<HTMLMetaElement>(
      'meta[name="theme-color"][data-scheme]',
    )) {
      const its = meta.dataset['scheme']
      if (its !== undefined) meta.media = the_media_of(its, worn)
    }
    try {
      const storage = page.storage()
      if (worn === 'light dark') storage.removeItem(the_key_of_the_theme)
      else storage.setItem(the_key_of_the_theme, worn === 'light' ? 'roano' : 'lavagna')
    } catch {
      // A storage refused (a private window, the site's data blocked): nothing kept.
    }
  }

/**
 * The size of the text she chose (WEB-34, UX-R29): as it is, large, or
 * larger: a multiplier of the type's roles, said on the page's root
 * (`data-text-size`). It is the device's, not her node's: how large she
 * reads is of this screen and these eyes, so the page keeps it (its local
 * storage, as it keeps the theme for its first paint) and her node knows
 * nothing of it. [Q, C, 14 Dec 2026]
 */
export const the_sizes_of_the_text = ['as_it_is', 'large', 'larger'] as const

/** A size of the text. */
export type ASizeOfTheText = (typeof the_sizes_of_the_text)[number]

/** The key the size of the text is kept under, in the origin's local storage (`phone/public/the_theme.js` reads it). */
export const the_key_of_the_size_of_the_text = 'cumino.text_size'

/** The size of the text of a page: read, and chosen. */
export interface TheSizeOfTheText {
  readonly reads: () => ASizeOfTheText
  readonly chooses: (size: ASizeOfTheText) => void
}

/** The page's parts the size of the text is worn on (WEB-5): its document's root, and its local storage, which a private window may refuse. */
export interface ThePageOfTheSizeOfTheText {
  readonly document: Pick<Document, 'documentElement'>
  readonly storage: () => Pick<Storage, 'setItem' | 'removeItem'>
}

/**
 * The size of the text on the page: read from its root, where the page's
 * first script wrote what was kept; chosen, said on the root and kept for
 * the next start (none kept for the size as it is). A storage refused keeps
 * nothing: the next start is drawn as it is.
 */
export const the_size_of_the_text_on_the_page = (
  page: ThePageOfTheSizeOfTheText,
): TheSizeOfTheText => ({
  reads: () => {
    const said = page.document.documentElement.dataset['textSize']
    return said === 'large' || said === 'larger' ? said : 'as_it_is'
  },
  chooses: (size) => {
    const root = page.document.documentElement
    if (size === 'as_it_is') delete root.dataset['textSize']
    else root.dataset['textSize'] = size
    try {
      const storage = page.storage()
      if (size === 'as_it_is') storage.removeItem(the_key_of_the_size_of_the_text)
      else storage.setItem(the_key_of_the_size_of_the_text, size)
    } catch {
      // A storage refused (a private window, the site's data blocked): nothing kept.
    }
  },
})
