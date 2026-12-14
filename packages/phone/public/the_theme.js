// The theme she chose, worn before the page is first drawn (USR-10, WEB-32):
// a script, not a module, run where the page names it, after the bar's
// colours and before the stylesheets, so that the first paint is already in
// it. It reads what `the_theme_on_the_page` (adapters-web, `theme/`) kept
// at her node's last read, under the same key, and wears it as that does:
// the root's scheme, the bar's colour of the theme always, the other never.
// Nothing kept, or a storage refused: the phone's, as the page declares it.
// Her node's read then wears what she chose (her node holds the choice; this
// is what the page kept of it). [Q, C, 28 Nov 2026] And the size of the text
// she chose (WEB-34, `the_size_of_the_text_on_the_page`), said on the root
// (`data-text-size`) before the first paint. [Q, C, 14 Dec 2026]
;(() => {
  const kept = (key) => {
    try {
      return localStorage.getItem(key)
    } catch {
      return null
    }
  }
  const size = kept('cumino.text_size')
  if (size === 'large' || size === 'larger') document.documentElement.dataset.textSize = size
  const theme = kept('cumino.theme')
  const scheme = theme === 'roano' ? 'light' : theme === 'lavagna' ? 'dark' : undefined
  if (scheme === undefined) return
  document.documentElement.style.colorScheme = scheme
  for (const meta of document.querySelectorAll('meta[name="theme-color"][data-scheme]')) {
    meta.media = meta.dataset.scheme === scheme ? 'all' : 'not all'
  }
})()
