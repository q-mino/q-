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
 * by others, free, one of them giving a mailbox's wraps only to who proves
 * its key (NIP-42: auth.nostr1.com), two open (nos.lol, relay.primal.net).
 * A bond made since declares the four; a bond made before keeps the relays
 * it declared. Chosen on what was measured of them from 11 to 21 Dec 2026:
 * the wraps kept at three days, the time of a collect. [Q, C, 21 Dec 2026]
 */
export const the_project_s_nostr_relays: readonly string[] = [
  'wss://auth.nostr1.com',
  'wss://nos.lol',
  'wss://relay.primal.net',
]

/**
 * A Nostr relay taken out of the defaults, and the day it was (ISO 8601):
 * the page's policy still names it for eight days after (REL-8), so that the
 * wraps deposited on it before (seven days, WEB-33) are still collected; a
 * bond that declares it reaches it no more after.
 */
export interface ANostrRelayWithdrawn {
  readonly relay: string
  readonly on: string
}

/**
 * The Nostr relays withdrawn from the defaults (REL-8): nip17.com, whose
 * collects took 4.9 s at the median and up to 26 s, measured on 21 Dec 2026.
 */
export const the_nostr_relays_withdrawn: readonly ANostrRelayWithdrawn[] = [
  { relay: 'wss://nip17.com', on: '2026-12-21T00:00:00.000Z' },
]

/** The project's relay's public configuration, as the code at `commit` declares it. */
export const the_public_configuration_at = (commit: string): string =>
  `${the_repository}/blob/${commit}/docs/relay.md`
