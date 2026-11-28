// The theme she chose, worn before the page is first drawn (USR-10, WEB-32):
// a script, not a module, run where the page names it, after the bar's
// colours and before the stylesheets, so that the first paint is already in
// it. It reads what `the_theme_on_the_page` (adapters-web, `theme/`) kept
// at her node's last read, under the same key, and wears it as that does:
// the root's scheme, the bar's colour of the theme always, the other never.
// Nothing kept, or a storage refused: the phone's, as the page declares it.
// Her node's read then wears what she chose (her node holds the choice; this
// is what the page kept of it). [Q, C, 28 Nov 2026]
;(() => {
  const kept = () => {
    try {
      return localStorage.getItem('cumino.theme')
    } catch {
      return null
    }
  }
  const theme = kept()
  const scheme = theme === 'roano' ? 'light' : theme === 'lavagna' ? 'dark' : undefined
  if (scheme === undefined) return
  document.documentElement.style.colorScheme = scheme
  for (const meta of document.querySelectorAll('meta[name="theme-color"][data-scheme]')) {
    meta.media = meta.dataset.scheme === scheme ? 'all' : 'not all'
  }
})()
