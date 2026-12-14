// The primitives port of `seals` on secp256k1 (SEA-10), over noble's curves:
// BIP-340's Schnorr signatures, which libsodium has not. Each call one of
// noble's, translated (ADP-1); pure JavaScript, the same in the browser and
// in Node, no WebAssembly.

import { schnorr } from '@noble/curves/secp256k1.js'
import type { Primitives } from '@q-mino/domains/seals/safe/_dsl.ts'

/**
 * The port's two calls on secp256k1. A private key is the safe's, a number
 * from 1 to the group's order less one (SEA-10): noble refuses another by a
 * throw, a fault of the caller, as the port's contract says.
 */
export const schnorr_over_noble: Pick<Primitives, 'schnorr_public_key_of' | 'schnorr_sign'> = {
  schnorr_public_key_of: (private_key) => schnorr.getPublicKey(private_key),
  schnorr_sign: (private_key, message, auxiliary) => schnorr.sign(message, private_key, auxiliary),
}
