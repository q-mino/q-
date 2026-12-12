// A fixture of the cruiser's test (`../../../../the_cruiser.test.ts`): an adapter importing noble's
// curves, which `secp256k1-and-nostr-in-the-adapters` allows.
import { schnorr } from '@noble/curves/secp256k1.js'

export const a_curve_in_an_adapter = schnorr
