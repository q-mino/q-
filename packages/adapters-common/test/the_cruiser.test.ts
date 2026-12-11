import { cruise } from 'dependency-cruiser'
import extractDepcruiseOptions from 'dependency-cruiser/config-utl/extract-depcruise-options'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

// The cruiser's rule on secp256k1 and Nostr fires (SEA-10): the repository's configuration over a
// fixture laid out as the repository (`cruiser/packages/...`), each file an import of noble's curves
// or of nostr-tools (Nostr's part T3) that the rule refuses or allows. The fixture sits under this
// package's tests, where noble resolves (a dependency of `adapters-common`), and nostr-tools (a
// dependency of its tests), and no rule of the normal run reaches it; the rules on the
// other npm imports have their fixture in `domains`' tests.
const the_configuration = fileURLToPath(
  new URL('../../../.dependency-cruiser.mjs', import.meta.url),
)
const the_fixture = fileURLToPath(new URL('cruiser', import.meta.url))

const the_refusals = async (): Promise<readonly string[]> => {
  const options = await extractDepcruiseOptions(the_configuration)
  const result = await cruise(['packages'], { ...options, baseDir: the_fixture })
  if (typeof result.output === 'string') throw new Error('the cruiser gave a report, not a result')
  return result.output.summary.violations
    .map((violation) => `${violation.from} ${violation.rule.name}`)
    .toSorted()
}

describe("the cruiser's rule on secp256k1 and Nostr", () => {
  it('refuses noble and nostr-tools outside the adapters, and only there', async () => {
    expect(await the_refusals()).toEqual([
      'packages/domains/src/an_import_of_noble.js domains-npm-allowlist',
      'packages/domains/src/an_import_of_noble.js secp256k1-and-nostr-in-the-adapters',
      'packages/domains/src/an_import_of_nostr_tools.js domains-npm-allowlist',
      'packages/domains/src/an_import_of_nostr_tools.js secp256k1-and-nostr-in-the-adapters',
      'packages/phone/src/an_import_of_noble.js secp256k1-and-nostr-in-the-adapters',
      'packages/phone/src/an_import_of_nostr_tools.js secp256k1-and-nostr-in-the-adapters',
    ])
  })
})
