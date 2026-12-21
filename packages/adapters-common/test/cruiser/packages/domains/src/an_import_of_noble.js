// A fixture of the cruiser's test (`../../../../the_cruiser.test.ts`): a domain importing noble's
// curves, which `secp256k1-and-nostr-in-the-adapters` refuses, as `domains-npm-allowlist` does.
import { schnorr } from '@noble/curves/secp256k1.js'

export const a_curve_in_a_domain = schnorr
