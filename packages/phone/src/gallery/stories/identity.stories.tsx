// The identity (PWA-7): the proposals of the logo, the one chosen at every
// size, in its colours and in one, the logotype and the signature, the
// icons as files (the maskable one cut to a circle and to a squircle, as a
// launcher cuts it), and the space kept around. [Q, C, 14 Dec 2026]

import { Logo, Logotype, Signature } from '@q-mino/adapters-web/design'
import { the_head, type AHeadDrawn } from '@q-mino/adapters-common'
import { the_gallery } from '../../texts/index.ts'
import { from_the_front, in_chalk, in_profile } from './the_proposals.ts'

const words = the_gallery.samples.the_identity

/** A logo at a size in pixels, whatever the story's text size. */
const at = (pixels: number) => ({ '--logo-size': `${String(pixels)}px` })

const the_proposals: readonly (readonly [string, AHeadDrawn])[] = [
  [words.proposals.listening, the_head],
  [words.proposals.from_the_front, from_the_front],
  [words.proposals.in_profile, in_profile],
  [words.proposals.in_chalk, in_chalk],
]

export default { title: 'Design/Identity', component: Logo }

/** The four heads drawn, the chosen one first: large, small, and in one colour. */
export const the_proposals_of_the_logo = {
  render: () => (
    <ul class="gallery-identity" data-part="proposals">
      {the_proposals.map(([name, head]) => (
        <li key={name}>
          <span class="gallery-row">
            <span style={at(112)}>
              <Logo head={head} size="large" />
            </span>
            <span style={at(40)}>
              <Logo head={head} size="small" />
            </span>
            <span style={at(20)}>
              <Logo head={head} size="small" />
            </span>
            <span style={at(56)}>
              <Logo head={head} kind="in_one_colour" />
            </span>
          </span>
          <small>{name}</small>
        </li>
      ))}
    </ul>
  ),
}

/** The logo in its colours from a tab's 16 px to the welcome's: the fine shapes from 48 px up. */
export const the_logo_at_every_size = {
  render: () => (
    <p class="gallery-row gallery-identity" data-part="sizes">
      {[16, 24, 32].map((pixels) => (
        <span key={pixels} style={at(pixels)}>
          <Logo size="small" />
        </span>
      ))}
      {[48, 72, 96, 160].map((pixels) => (
        <span key={pixels} style={at(pixels)}>
          <Logo size="large" />
        </span>
      ))}
    </p>
  ),
}

/** In one colour, that of its text: on the paper, on a raised paper told to it, in the soft ink. */
export const the_logo_in_one_colour = {
  render: () => (
    <div class="gallery-identity" data-part="one-colour">
      <p class="gallery-row">
        {[16, 24, 32, 48, 96].map((pixels) => (
          <span key={pixels} style={at(pixels)}>
            <Logo kind="in_one_colour" />
          </span>
        ))}
      </p>
      <p class="gallery-row" data-part="raised">
        <Logo kind="in_one_colour" size="small" />
        <Logo kind="in_one_colour" />
      </p>
      <p class="gallery-row" data-part="soft">
        <Logo kind="in_one_colour" size="small" />
        <Logo kind="in_one_colour" />
        <Logo kind="in_one_colour" size="large" />
      </p>
    </div>
  ),
}

/** The word «Cumino», and the signature: the logo beside it, small, medium and large. */
export const the_logotype_and_the_signature = {
  render: () => (
    <div class="gallery-identity" data-part="signatures">
      <p class="gallery-row">
        <Logotype size="small" named="Cumino" />
        <Logotype named="Cumino" />
        <Logotype size="large" named="Cumino" />
      </p>
      <p>
        <Signature size="small" named="Cumino" />
      </p>
      <p>
        <Signature named="Cumino" />
      </p>
      <p>
        <Signature size="large" named="Cumino" />
      </p>
      <p>
        <Signature kind="in_one_colour" named="Cumino" />
      </p>
    </div>
  ),
}

/** The files of the installed app: the icon, the maskable one whole and as a launcher cuts it, the one in one colour as a launcher tints it, iOS's, the favicon. */
export const the_icons = {
  render: () => (
    <ul class="gallery-identity" data-part="icons">
      <li>
        <img src="./icon-512.png" alt="" width="96" height="96" />
        <img src="./icon-192.png" alt="" width="48" height="48" />
        <small>{words.icons.any}</small>
      </li>
      <li>
        <img src="./icon-maskable-512.png" alt="" width="96" height="96" />
        <img src="./icon-maskable-512.png" alt="" width="96" height="96" data-cut="circle" />
        <img src="./icon-maskable-512.png" alt="" width="96" height="96" data-cut="squircle" />
        <img src="./icon-maskable-512.png" alt="" width="48" height="48" data-cut="circle" />
        <small>{words.icons.maskable}</small>
      </li>
      <li>
        <span data-part="tinted">
          <img src="./icon-monochrome-512.png" alt="" width="96" height="96" />
        </span>
        <small>{words.icons.monochrome}</small>
      </li>
      <li>
        <img src="./apple-touch-icon.png" alt="" width="90" height="90" data-cut="squircle" />
        <small>{words.icons.apple}</small>
      </li>
      <li>
        <img src="./favicon.svg" alt="" width="16" height="16" />
        <img src="./favicon.svg" alt="" width="32" height="32" />
        <small>{words.icons.favicon}</small>
      </li>
    </ul>
  ),
}

/** The space kept free around the logo and the signature: a quarter of the logo's side, on every side. */
export const the_space_around = {
  render: () => (
    <div class="gallery-identity" data-part="space">
      <span data-part="kept">
        <Logo size="large" />
      </span>
      <span data-part="kept">
        <Signature named="Cumino" />
      </span>
    </div>
  ),
}
