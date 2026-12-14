// `node scripts/icons.mjs`: draws the files of Cumino's logo from its data
// (`packages/adapters-common/src/logo/index.ts`: the head on a grid of 96,
// the logotype, the colours), so that the installed icon, the favicon, the
// pages and the README show one drawing. No dependencies: the SVGs are text,
// the PNGs are photographed by headless Chrome. Run it again when the logo
// changes, and commit what it writes. [Q, C, 14 Dec 2026]
//
// Into `packages/phone/public/` (the app's, PWA-7):
//   favicon.svg               the tile, without the fine shapes (a tab's 16 px)
//   icon-192.png, icon-512.png  the tile, its corners transparent (`any`)
//   icon-maskable-512.png     the ground to the edges, the head inside the safe circle
//   icon-monochrome-512.png   the head in one colour on nothing (`monochrome`: a launcher reads its alpha)
//   apple-touch-icon.png      180 px, the ground square and opaque (iOS rounds it)
// Into `packages/phone/assets/` (the repository's, for the README and the docs):
//   logo.svg                  the tile
//   logo-one-colour.svg       the head in ink on nothing
//   signature.svg, signature-on-dark.svg  the tile and the logotype, in ink and in chalk
//
// Usage: node scripts/icons.mjs [--chrome <path>]

import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import console from 'node:console'
import process from 'node:process'
import {
  the_colours_of_the_logo,
  the_ground_of_the_logo,
  the_grid_of_the_logo,
  the_logotype,
  the_svg_of_the_logo,
} from '../packages/adapters-common/src/logo/index.ts'

const the_phone = join(import.meta.dirname, '..', 'packages', 'phone')
const the_public = join(the_phone, 'public')
const the_assets = join(the_phone, 'assets')
const flag = process.argv.indexOf('--chrome')
const chrome = flag > 0 ? process.argv[flag + 1] : (process.env.CHROME ?? '/usr/bin/google-chrome')

/** Lavagna's chalk and Roano's ink (`tokens.css`'s `--ink`), for the logotype of a file. */
const chalk = '#ebe9e3'
const ink = the_colours_of_the_logo.ear

/** The signature as a file: the tile, a third of its side of space, the logotype as tall as 58% of the tile. */
const the_signature = (colour) => {
  const side = the_grid_of_the_logo
  const scale = (side * 0.58) / the_logotype.height
  const width = side + side / 3 + the_logotype.width * scale
  const seed = the_logotype.seed
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${String(Math.ceil(width))} ${String(side)}" role="img" aria-label="Cumino">`,
    the_svg_of_the_logo({ logo: 'in_its_colours', ground: 'tile', size: 'large' })
      .replace('<svg ', `<svg width="${String(side)}" height="${String(side)}" `)
      .trim(),
    `<g transform="translate(${String(side + side / 3)} ${String((side - the_logotype.height * scale) / 2)}) scale(${String(Math.round(scale * 1000) / 1000)})">`,
    `<path d="${the_logotype.d}" fill="none" stroke="${colour}" stroke-width="${String(the_logotype.line)}" stroke-linecap="round" stroke-linejoin="round"/>`,
    `<ellipse cx="${String(seed.cx)}" cy="${String(seed.cy)}" rx="${String(seed.rx)}" ry="${String(seed.ry)}" transform="rotate(${String(seed.turned)} ${String(seed.cx)} ${String(seed.cy)})" fill="${the_colours_of_the_logo.ground}"/>`,
    '</g>',
    '</svg>',
    '',
  ].join('\n')
}

const tile = (size) => ({ logo: 'in_its_colours', ground: 'tile', size })

for (const [where, name, svg] of [
  [the_public, 'favicon.svg', the_svg_of_the_logo(tile('small'))],
  [the_assets, 'logo.svg', the_svg_of_the_logo(tile('large'))],
  [
    the_assets,
    'logo-one-colour.svg',
    the_svg_of_the_logo({ logo: 'in_one_colour', colour: ink, scale: 1 }),
  ],
  [the_assets, 'signature.svg', the_signature(ink)],
  [the_assets, 'signature-on-dark.svg', the_signature(chalk)],
]) {
  writeFileSync(join(where, name), svg)
  console.log(`ok   ${join(where, name)}`)
}

const where = mkdtempSync(join(tmpdir(), 'q-icons-'))
try {
  for (const [name, form, pixels] of [
    ['icon-192.png', tile('large'), 192],
    ['icon-512.png', tile('large'), 512],
    [
      'icon-maskable-512.png',
      { logo: 'in_its_colours', ground: 'to_the_edges', size: 'large' },
      512,
    ],
    [
      'icon-monochrome-512.png',
      {
        logo: 'in_one_colour',
        colour: '#ffffff',
        scale: the_ground_of_the_logo.to_the_edges.scale,
      },
      512,
    ],
    ['apple-touch-icon.png', { logo: 'in_its_colours', ground: 'square', size: 'large' }, 180],
  ]) {
    const page = join(where, `${name}.html`)
    writeFileSync(
      page,
      `<!doctype html><html><body style="margin:0;background:transparent">${the_svg_of_the_logo(form, pixels)}</body></html>`,
    )
    execFileSync(
      chrome,
      [
        '--headless',
        '--disable-gpu',
        '--no-sandbox',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--default-background-color=00000000',
        `--window-size=${String(pixels)},${String(pixels)}`,
        `--screenshot=${join(the_public, name)}`,
        `file://${page}`,
      ],
      { stdio: 'ignore', timeout: 60_000 },
    )
    console.log(`ok   ${join(the_public, name)}`)
  }
} finally {
  rmSync(where, { recursive: true, force: true })
}
