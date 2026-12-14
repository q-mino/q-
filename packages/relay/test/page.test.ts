import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { describe, expect, test } from 'vitest'
import { the_page_of_a_stand, the_tokens_of_the_pages } from '../src/page/index.ts'

// The look of the relay's pages (UX-R37, WEB-34): the app's, by its tokens.
// A page of the relay loads no file, so the values are written in the page;
// this keeps each equal to the app's (`adapters-web`'s `tokens.css`), in
// Roano and in Lavagna, so that a palette redrawn there does not leave the
// relay's pages behind.

const the_app_s_tokens = fileURLToPath(
  new URL('../../adapters-web/src/design/styles/tokens.css', import.meta.url),
)

/** A token's two values in the app's look: `light-dark(Roano, Lavagna)`, or one value for both. */
const in_the_app = (css: string, name: string): readonly [string, string] | undefined => {
  const value = new RegExp(`^\\s*--${name}:\\s*([^;]+);`, 'm').exec(css)?.[1]?.trim()
  if (value === undefined) return undefined
  const both = /^light-dark\(\s*(#[0-9a-f]{6})\s*,\s*(#[0-9a-f]{6})\s*\)$/.exec(value)
  if (both?.[1] !== undefined && both[2] !== undefined) return [both[1], both[2]]
  return /^#[0-9a-f]{6}$/.test(value) ? [value, value] : undefined
}

describe("the relay's pages wear the app's look", () => {
  test('each token of the pages has the value the app gives it, in Roano and in Lavagna', async () => {
    const css = await readFile(the_app_s_tokens, 'utf8')
    for (const [name, values] of Object.entries(the_tokens_of_the_pages))
      expect([name, in_the_app(css, name)]).toEqual([name, [...values]])
  })

  test('a page declares both schemes and writes the tokens of each; no colour of its own but the QR’s white', () => {
    const page = the_page_of_a_stand({
      page: 'the_stand',
      stand: { name: 'assistente', has_an_inviter: true, app: 'https://example.test/q-/' },
    })
    const style = /<style>([\s\S]*?)<\/style>/.exec(page)?.[1] ?? ''
    expect(style).toContain('color-scheme: light dark')
    expect(style).toContain('--paper: #fbf8f3;')
    expect(style).toContain('@media (prefers-color-scheme: dark) { :root { --paper: #1b2023;')
    // No quote and no angle bracket in it: the style is an element's text, escaped, and a rule with one is dropped.
    expect(style).not.toMatch(/['"&]/)
    // Past the two lists of tokens, every colour is a token's.
    const the_rules = style.slice(style.indexOf('* { box-sizing'))
    expect(the_rules.match(/#[0-9a-f]{3,8}\b/g)).toEqual(['#ffffff'])
  })
})
