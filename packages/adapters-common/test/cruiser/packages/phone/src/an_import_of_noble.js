// A fixture of the cruiser's test (`../../../../the_cruiser.test.ts`): a configurator importing
// noble's curves, which `secp256k1-and-nostr-in-the-adapters` refuses: it composes the adapters.
import { schnorr } from '@noble/curves/secp256k1.js'

export const a_curve_in_a_configurator = schnorr
