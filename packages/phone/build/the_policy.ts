// The app's policy (PWA-4): a `<meta>` Content-Security-Policy first in the
// page's head, written by the build (`compose.ts`). Its scripts are the
// app's own files: the extensions it carries are integrated (EXT-13, A's
// decision of 24 Nov 2026), files of its origin on their path; the one
// script named by its hash is the import map, inline (a page's import map
// cannot be a file). [Q, C, 24 Nov 2026] Since Nostr's stage 1, the relays
// it reaches are a list fixed at the build (REL-8, decision 1 (b)): the
// Cumino relay and the Nostr relays of the release, and those withdrawn
// less than eight days before. [Q, C, 12 Dec 2026]

/** The app's policy: its own files and its import map, WebAssembly, the relays its only other addresses, no frame. */
export const the_policy_of_the_app = (relays: readonly string[], the_import_map: string): string =>
  [
    "default-src 'self'",
    // `'wasm-unsafe-eval'`: libsodium's WebAssembly compiled (SEA-9), never a script's `eval`.
    `script-src 'self' 'wasm-unsafe-eval' ${the_import_map}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    `connect-src ${["'self'", ...new Set(relays.map((relay) => new URL(relay).origin))].join(' ')}`,
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ')
