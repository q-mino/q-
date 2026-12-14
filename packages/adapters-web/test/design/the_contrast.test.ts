import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'
import { the_colours_of_the_logo } from '@q-mino/adapters-common'

// The contrast of the tokens, measured (WEB-26, WEB-34): every pair of a
// text and its ground, and of a graphic a hand finds and its ground, in
// Roano and in Lavagna, by WCAG 2.2's ratio of relative luminances: AA,
// 4.5:1 for a text (1.4.3), 3:1 for a graphic or the edge of a control
// (1.4.11). The colours are read from `tokens.css` as the pages read them
// (`light-dark(Roano, Lavagna)`), by role: the grounds and the inks, cumin
// in its three forms, how things stand, the hue of an extension, a
// conversation's bubbles, the eight colours of a face; and under her
// pointer and her finger, the veil laid over the ground (`--hover`,
// `--press`, and those of a fill). `--roan-line` is a line between parts,
// never what tells a component: decorative, not measured. A pair the look
// does not use is not listed: a fill of cumin on sunken paper (2.8:1 in
// Roano), the faint ink on a tint. Run alone with `pnpm contrast`.
// [Q, C, 25 Nov 2026; by role, with the veils: Q, C, 13 Dec 2026]

const the_tokens = readFileSync(
  join(import.meta.dirname, '..', '..', 'src', 'design', 'styles', 'tokens.css'),
  'utf8',
)

type ATheme = 'roano' | 'lavagna'
const themes = ['roano', 'lavagna'] as const

/** Every colour token, in each theme: `light-dark(a, b)`, or one colour for both. */
const the_colours: ReadonlyMap<string, Readonly<Record<ATheme, string>>> = new Map(
  [
    ...the_tokens.matchAll(
      /(--[a-z-]+):\s*(?:light-dark\(\s*(#[0-9a-f]{6})\s*,\s*(#[0-9a-f]{6})\s*\)|(#[0-9a-f]{6}))\s*;/gi,
    ),
  ].map((match) => {
    const [, name = '', light, dark, both] = match
    return [name, { roano: light ?? both ?? '', lavagna: dark ?? both ?? '' }] as const
  }),
)

/** A veil: a colour and how much of it is laid over a ground. */
interface AVeil {
  readonly colour: string
  readonly alpha: number
}

const a_veil = (r: string, g: string, b: string, alpha: string): AVeil => ({
  colour: `#${[r, g, b].map((channel) => Number(channel).toString(16).padStart(2, '0')).join('')}`,
  alpha: Number(alpha),
})

const rgb = String.raw`rgb\(\s*(\d+) (\d+) (\d+) \/ ([\d.]+)\s*\)`

/** Every veil token, in each theme: `light-dark(rgb(r g b / a), rgb(…))`, or one for both. */
const the_veils: ReadonlyMap<string, Readonly<Record<ATheme, AVeil>>> = new Map(
  [
    ...the_tokens.matchAll(
      new RegExp(
        String.raw`(--[a-z-]+):\s*(?:light-dark\(\s*${rgb}\s*,\s*${rgb}\s*\)|${rgb})\s*;`,
        'g',
      ),
    ),
  ].map((match) => {
    const [, name = '', ...parts] = match
    const [lr, lg, lb, la, dr, dg, db, da, br, bg, bb, ba] = parts
    const both = br === undefined ? undefined : a_veil(br, bg ?? '', bb ?? '', ba ?? '')
    return [
      name,
      {
        roano: both ?? a_veil(lr ?? '', lg ?? '', lb ?? '', la ?? ''),
        lavagna: both ?? a_veil(dr ?? '', dg ?? '', db ?? '', da ?? ''),
      },
    ] as const
  }),
)

const the_colour = (token: string, theme: ATheme): string => {
  const colour = the_colours.get(token)?.[theme]
  if (colour === undefined || colour === '') throw new Error(`no colour ${token} in tokens.css`)
  return colour
}

/** A ground under a veil: the colour a text is read on while she presses. */
const under = (veil_token: string, ground: string, theme: ATheme): string => {
  const veil = the_veils.get(veil_token)?.[theme]
  if (veil === undefined) throw new Error(`no veil ${veil_token} in tokens.css`)
  const channels = (hex: string) =>
    [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16))
  const [top, bottom] = [channels(veil.colour), channels(the_colour(ground, theme))]
  return `#${top
    .map((channel, at) => Math.round(channel * veil.alpha + (bottom[at] ?? 0) * (1 - veil.alpha)))
    .map((channel) => channel.toString(16).padStart(2, '0'))
    .join('')}`
}

/** WCAG's relative luminance of an sRGB colour. */
const luminance = (hex: string): number => {
  const [r = 0, g = 0, b = 0] = [1, 3, 5].map((at) => {
    const channel = Number.parseInt(hex.slice(at, at + 2), 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** WCAG's contrast ratio of two colours. */
const the_ratio = (one: string, other: string): number => {
  const [lighter, darker] = [luminance(one), luminance(other)].sort((a, b) => b - a)
  return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05)
}

const papers = ['--paper', '--paper-raised', '--paper-sunken', '--paper-floating'] as const
const tints = [
  '--cumin-tint',
  '--done-tint',
  '--waiting-tint',
  '--fault-tint',
  '--info-tint',
] as const
const the_extension_s_grounds = ['--extension-paper', '--extension-raised'] as const
const bubbles = ['--bubble-mine', '--bubble-theirs'] as const
const faces = ['cumin', 'brick', 'plum', 'slate', 'sea', 'sage', 'moss', 'ochre'].map(
  (colour) => `--face-${colour}`,
)

/** What is read, and where (4.5:1). */
const texts: readonly (readonly [string, readonly string[]])[] = [
  ['--ink', [...papers, ...tints, ...the_extension_s_grounds, ...bubbles]],
  ['--ink-soft', [...papers, ...tints, ...the_extension_s_grounds, ...bubbles]],
  ['--ink-faint', papers],
  ['--cumin-ink', [...papers, '--cumin-tint']],
  ['--on-cumin', ['--cumin']],
  ['--done', [...papers, '--done-tint']],
  ['--waiting', [...papers, '--waiting-tint']],
  ['--fault', [...papers, '--fault-tint', ...bubbles]],
  ['--info', [...papers, '--info-tint']],
  ['--danger', papers],
  ['--extension-ink', [...the_extension_s_grounds, ...papers]],
  ['--on-face', faces],
  // A passing word, the reverse of the page; a fault's badge.
  ['--paper', ['--ink', '--fault']],
  ['--qr-ink', ['--qr-paper']],
]

/** What a hand finds, and where (3:1): an edge, a fill, the ring of the keyboard, a glyph, a face. */
const graphics: readonly (readonly [string, readonly string[]])[] = [
  ['--roan-edge', papers],
  // A switch's knob on its track, off.
  ['--paper-raised', ['--roan-edge']],
  // A fill of cumin never sits on sunken paper.
  ['--cumin', ['--paper', '--paper-raised', '--paper-floating']],
  ['--focus', [...papers, ...tints, ...the_extension_s_grounds]],
  ['--extension-edge', [...papers, ...the_extension_s_grounds]],
  ['--ink-soft', papers],
  ...faces.map((face) => [face, ['--paper', '--paper-raised', '--paper-floating']] as const),
  // The logo (PWA-7): its ears and its face on its ground, and its ground on the papers a page puts it on.
  ['--logo-ear', ['--logo-ground']],
  ['--logo-face', ['--logo-ground']],
  ['--logo-ground', ['--paper', '--paper-raised']],
]

/** What is read under her pointer and her finger (4.5:1): the text, its ground, the veils laid over it. */
const pressed: readonly (readonly [string, readonly string[], readonly string[]])[] = [
  ['--ink', ['--paper', '--paper-raised', '--paper-floating'], ['--hover', '--press']],
  ['--ink-soft', ['--paper', '--paper-raised', '--paper-floating'], ['--hover', '--press']],
  ['--cumin-ink', ['--paper', '--paper-raised', '--paper-floating'], ['--hover', '--press']],
  ['--danger', ['--paper', '--paper-raised', '--paper-floating'], ['--hover', '--press']],
  ['--extension-ink', ['--extension-raised'], ['--hover', '--press']],
  ['--on-cumin', ['--cumin'], ['--hover-on-fill', '--press-on-fill']],
  ['--on-face', faces, ['--hover-on-face', '--press-on-face']],
]

const pairs = (
  of: readonly (readonly [string, readonly string[]])[],
  at_least: number,
): readonly (readonly [string, string, ATheme, number])[] =>
  of.flatMap(([ink, on]) =>
    on.flatMap((ground) => themes.map((theme) => [ink, ground, theme, at_least] as const)),
  )

describe('the logo’s colours (PWA-7), and one cumin', () => {
  test('the tokens name the colours of the logo’s data, the same in both themes', () => {
    for (const [token, colour] of [
      ['--logo-ground', the_colours_of_the_logo.ground],
      ['--logo-face', the_colours_of_the_logo.face],
      ['--logo-ear', the_colours_of_the_logo.ear],
      ['--logo-speckle', the_colours_of_the_logo.speckle],
    ] as const)
      for (const theme of themes) expect(the_colour(token, theme)).toBe(colour)
  })

  test('cumin is the logo’s ground, in both themes: what is filled with it looks like the icon', () => {
    for (const theme of themes) {
      expect(the_colour('--cumin', theme)).toBe(the_colours_of_the_logo.ground)
      expect(the_colour('--on-cumin', theme)).toBe(the_colours_of_the_logo.ear)
      expect(the_colour('--bubble-mine', theme)).toBe(the_colour('--cumin-tint', theme))
    }
  })
})

describe('the contrast of the tokens (AA)', () => {
  test('reads both themes of every colour it measures', () => {
    for (const [ink, on] of [...texts, ...graphics])
      for (const token of [ink, ...on])
        for (const theme of themes) expect(the_colour(token, theme)).toMatch(/^#[0-9a-f]{6}$/i)
  })

  test('measures as WCAG does, a veil laid over its ground too', () => {
    expect(the_ratio('#000000', '#ffffff')).toBeCloseTo(21, 5)
    expect(the_ratio('#777777', '#ffffff')).toBeCloseTo(4.48, 2)
    expect(under('--press-on-fill', '--qr-ink', 'roano')).toBe('#333333')
  })

  test.each(pairs(texts, 4.5))(
    'a text: %s on %s, %s, at least %d:1',
    (ink, ground, theme, at_least) => {
      expect(the_ratio(the_colour(ink, theme), the_colour(ground, theme))).toBeGreaterThanOrEqual(
        at_least,
      )
    },
  )

  test.each(pairs(graphics, 3))(
    'a graphic: %s on %s, %s, at least %d:1',
    (ink, ground, theme, at_least) => {
      expect(the_ratio(the_colour(ink, theme), the_colour(ground, theme))).toBeGreaterThanOrEqual(
        at_least,
      )
    },
  )

  test.each(
    pressed.flatMap(([ink, grounds, veils]) =>
      grounds.flatMap((ground) =>
        veils.flatMap((veil) => themes.map((theme) => [ink, ground, veil, theme] as const)),
      ),
    ),
  )(
    'a text under her finger: %s on %s under %s, %s, at least 4.5:1',
    (ink, ground, veil, theme) => {
      expect(the_ratio(the_colour(ink, theme), under(veil, ground, theme))).toBeGreaterThanOrEqual(
        4.5,
      )
    },
  )
})
