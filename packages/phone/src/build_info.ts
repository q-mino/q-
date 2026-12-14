// The release this page is (PWA-1, PWA-2): where its files come from, shown
// in the update prompt and in "Informazioni", and the relays its tickets
// declare. The build writes these values over this file's emission
// (`build/compose.ts`, in place of a bundler's `define`); the values here
// are a page not built, the tests'. [Q, C, 24 Nov 2026]

export interface TheBuild {
  /** `git describe`, or the tag of the release. */
  readonly version: string
  readonly commit: string
  /** When the commit was made, ISO 8601 in UTC, or 'unknown' (A, 23 Nov 2026). */
  readonly committed_at: string
  /** 'release' on q-mino, 'test' on q-mino-prova, 'dev' locally. */
  readonly channel: 'release' | 'test' | 'dev'
  /** The Cumino relay of the release (PWA-2, REL-8): the screens' relay, declared by the node's tickets unless `declares` says otherwise. */
  readonly relay: string
  /** The Nostr relays the node's tickets declare beside it (REL-8), `wss` URLs, at most three. */
  readonly nostr_relays: readonly string[]
  /** What the node's tickets declare (REL-8): the Cumino relay and the Nostr relays, or the Nostr relays alone (a build of the round on Nostr, `Q_NOSTR_ALONE`). */
  readonly declares: 'the_relay_and_the_nostr_relays' | 'the_nostr_relays_alone'
  /** The path the app is served from, its service worker's scope. */
  readonly base: string
}

export const the_build: TheBuild = {
  version: '0.0.0',
  commit: '0000000000000000000000000000000000000000',
  committed_at: 'unknown',
  channel: 'dev',
  relay: 'https://relay.cumino.test',
  nostr_relays: [],
  declares: 'the_relay_and_the_nostr_relays',
  base: '/q-/',
}
