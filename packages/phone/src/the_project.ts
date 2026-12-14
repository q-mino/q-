// What the app knows of the project that publishes it (REL-8): where its code
// is (AGPL § 13: "Informazioni" links the commit), the project's relay, which
// the test and the release channels declare, and that relay's public
// configuration at a commit (`docs/relay.md`, REL-7), which screen 1c points
// to. Not in `build_info.ts`, whose emission the build writes over.
// [Q, C, 25 Nov 2026]

/** The repository of Cumino's code. */
export const the_repository = 'https://github.com/q-mino/q-'

/** The project's relay (REL-7): the one of the test and the release channels (REL-8). */
export const the_project_s_relay = 'https://relay.cumino.aleclofabbro.it'

/**
 * The Nostr relays the test and the release channels declare beside the
 * project's relay (REL-8; Nostr's stage 1, decisions 1 (b) and 4 (a)): run
 * by others, free, two of them giving a mailbox's wraps only to who proves
 * its key (NIP-42: auth.nostr1.com, nip17.com), one open (nos.lol). A bond
 * made since declares the four; a bond made before keeps the relay it
 * declared. Provisional until the checks of keeping at 1, 3 and 7 days
 * (12, 14, 18 Dec 2026). [Q, C, 12 Dec 2026]
 */
export const the_project_s_nostr_relays: readonly string[] = [
  'wss://auth.nostr1.com',
  'wss://nip17.com',
  'wss://nos.lol',
]

/**
 * A Nostr relay taken out of the defaults, and the day it was (ISO 8601):
 * the page's policy still names it for eight days after (REL-8), so that the
 * wraps deposited on it before (seven days, WEB-33) are still collected; a
 * bond that declares it reaches it no more after. None yet.
 */
export interface ANostrRelayWithdrawn {
  readonly relay: string
  readonly on: string
}

/** The Nostr relays withdrawn from the defaults (REL-8). */
export const the_nostr_relays_withdrawn: readonly ANostrRelayWithdrawn[] = []

/** The project's relay's public configuration, as the code at `commit` declares it. */
export const the_public_configuration_at = (commit: string): string =>
  `${the_repository}/blob/${commit}/docs/relay.md`
