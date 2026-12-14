// The relay's pages, drawn on the relay for each request, with no script:
// the page of a stand (INV-7): what the assistant is, what leaves the
// network, when it answers, the steps, and a form of one button (`GET`);
// the link taken, as a link and as its QR (`POST`); the stand empty; or no
// inviter yet; and, since U5, the relay's own page (REL-4, UX-R36): what
// this server is, what it sees and keeps, where its public configuration
// and its source are, for a person who opens its address. Their elements
// are built as data (`hono/jsx`'s `jsx`, which escapes every text and
// attribute), the QR's modules drawn as SVG elements, never markup as a
// string (INV-7); only the doctype is written as it is. Their words are
// `../texts/it.ts`'s. [Q, C, 27 Nov 2026] Since 14 Dec 2026 they open with
// Cumino's signature, the logo and the logotype (PWA-7), drawn as elements
// from the same data the app draws; their icon is the logo as an image's
// address (`data:`, the one source the page's policy lets an image come
// from). Their look is the app's (UX-R37, WEB-34): the values of the look's
// tokens, Roano and Lavagna by the visitor's scheme, written here by hand
// since a page of the relay loads no file, and kept equal to the app's by a
// test (`test/page.test.ts`). [Q, C, 14 Dec 2026]

import { jsx, type Child } from 'hono/jsx'
import {
  the_colours_of_the_logo,
  the_grid_of_the_logo,
  the_ground_of_the_logo,
  the_head,
  the_logotype,
  the_path_of,
  the_place_of_the_head,
  the_qr_of,
  the_shapes_at,
  the_svg_of_the_logo,
  type AShapeOfTheLogo,
  type Modules,
} from '@q-mino/adapters-common'
import type { AboutTheRelay, AStandsPage } from '@q-mino/adapters-node'
import { words } from '../texts/index.ts'

/** An element, its attributes and its children. */
const h = (
  tag: string,
  attributes: Readonly<Record<string, string>> | null,
  ...children: Child[]
) => jsx(tag, attributes === null ? null : { ...attributes }, ...children)

/**
 * The tokens of the app's look the pages use (WEB-34, `adapters-web`'s
 * `design/styles/tokens.css`), each its value in Roano and in Lavagna: a
 * test keeps them equal to the app's.
 */
export const the_tokens_of_the_pages = {
  paper: ['#fbf8f3', '#1b2023'],
  'paper-raised': ['#ffffff', '#242a2e'],
  'paper-sunken': ['#f0ebe3', '#151a1c'],
  ink: ['#27221e', '#ebe9e3'],
  'ink-soft': ['#5f5751', '#b3b7b8'],
  'roan-line': ['#d6cec4', '#384147'],
  cumin: ['#bf7f2e', '#bf7f2e'],
  'on-cumin': ['#27221e', '#27221e'],
  'cumin-ink': ['#85551a', '#dfa862'],
  focus: ['#1f5fbf', '#8cb4ff'],
} as const

/** The tokens as the custom properties of a scheme: Roano's (0) or Lavagna's (1). */
const the_tokens_in = (scheme: 0 | 1): string =>
  Object.entries(the_tokens_of_the_pages)
    .map(([name, values]) => `--${name}: ${values[scheme]};`)
    .join(' ')

/**
 * The pages' look: the app's, by its tokens: its papers and inks in Roano
 * and Lavagna by the visitor's scheme, one filled gesture in cumin, round
 * as the app's, cards on raised paper, the system's own face as the app's
 * (no name in quotes, no child combinator: the style is an element's text, whose quotes and angle brackets are
 * escaped, and a declaration with one is dropped); readable at a phone's
 * width; the QR on white whatever the theme.
 */
const the_style = `
  :root { color-scheme: light dark; ${the_tokens_in(0)} }
  @media (prefers-color-scheme: dark) { :root { ${the_tokens_in(1)} } }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--paper); color: var(--ink); font: 1rem/1.5 system-ui, -apple-system, Roboto, Arial, sans-serif; -webkit-text-size-adjust: 100%; }
  main { max-width: 36rem; margin: 0 auto; padding: 1.5rem 1rem 3rem; }
  h1 { font-size: 1.625rem; line-height: 1.2; margin: 0 0 0.75rem; }
  h2 { font-size: 1.125rem; line-height: 1.3; margin: 1.75rem 0 0.5rem; }
  p { margin: 0 0 0.75rem; }
  ul, ol { margin: 0 0 0.75rem; padding-left: 1.3rem; }
  li { margin: 0.375rem 0; }
  a { color: var(--cumin-ink); text-underline-offset: 0.15em; }
  :focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  .lead { color: var(--ink-soft); font-size: 1.0625rem; }
  .note { color: var(--ink-soft); font-size: 0.875rem; }
  .card { margin: 1rem 0; padding: 1rem; border: 1px solid var(--roan-line); border-radius: 0.75rem; background: var(--paper-raised); }
  .card p:first-child { margin-top: 0; }
  .card p:last-child { margin-bottom: 0; }
  form { margin: 1.5rem 0 0.5rem; }
  button, .open { display: inline-flex; align-items: center; justify-content: center; min-height: 3rem; padding: 0.5rem 1.5rem; border: 0; border-radius: 999rem; background: var(--cumin); color: var(--on-cumin); font: inherit; font-weight: 600; text-decoration: none; cursor: pointer; }
  .qr { width: min(18rem, 100%); margin: 1.25rem 0; background: #ffffff; padding: 0.5rem; border-radius: 0.75rem; }
  .qr svg { display: block; width: 100%; height: auto; }
  .link { word-break: break-all; font-size: 0.8125rem; color: var(--ink-soft); }
  .signature { display: flex; align-items: center; gap: 0.875rem; margin: 0 0 1.75rem; }
  .signature .logo { width: 2.75rem; height: 2.75rem; }
  .signature .logotype { width: auto; height: 1.625rem; }
  dl { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 0.25rem 1rem; margin: 0 0 0.75rem; font-size: 0.875rem; }
  dt { color: var(--ink-soft); }
  dd { margin: 0; word-break: break-all; }
`

/** A shape of the logo as an SVG element, in the logo's own colour of its part. */
const the_shape = (shape: AShapeOfTheLogo): Child => {
  const colour = the_colours_of_the_logo[shape.part]
  switch (shape.shape) {
    case 'area':
      return h('path', { d: shape.d, fill: colour })
    case 'line':
      return h('path', {
        d: shape.d,
        fill: 'none',
        stroke: colour,
        'stroke-width': String(shape.width),
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      })
    case 'dot':
      return h('circle', {
        cx: String(shape.cx),
        cy: String(shape.cy),
        r: String(shape.r),
        fill: colour,
      })
  }
}

/** Cumino's signature (PWA-7): the logo on its tile and the logotype in the page's ink, one picture named by the word. */
const the_signature = (): Child => {
  const side = String(the_grid_of_the_logo)
  const seed = the_logotype.seed
  return h(
    'p',
    { class: 'signature', role: 'img', 'aria-label': words.cumino },
    h(
      'svg',
      { xmlns: 'http://www.w3.org/2000/svg', viewBox: `0 0 ${side} ${side}`, class: 'logo' },
      h('rect', {
        width: side,
        height: side,
        rx: String(the_ground_of_the_logo.tile.corner),
        fill: the_colours_of_the_logo.ground,
      }),
      h(
        'g',
        { transform: the_place_of_the_head(the_ground_of_the_logo.tile.scale) },
        ...the_shapes_at(the_head, 'small').map(the_shape),
      ),
    ),
    h(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        viewBox: `0 0 ${String(the_logotype.width)} ${String(the_logotype.height)}`,
        class: 'logotype',
      },
      h('path', {
        d: the_logotype.d,
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': String(the_logotype.line),
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      }),
      h('ellipse', {
        cx: String(seed.cx),
        cy: String(seed.cy),
        rx: String(seed.rx),
        ry: String(seed.ry),
        transform: `rotate(${String(seed.turned)} ${String(seed.cx)} ${String(seed.cy)})`,
        fill: the_colours_of_the_logo.ground,
      }),
    ),
  )
}

/** The page's icon: the logo on its tile, as an image's address. */
const the_icon = `data:image/svg+xml,${encodeURIComponent(
  the_svg_of_the_logo({ logo: 'in_its_colours', ground: 'tile', size: 'small' }),
)}`

/** A QR's modules as SVG elements, a module a unit: a light square, the dark runs in one path's data. */
const the_svg_of = (modules: Modules) => {
  const size = String(modules.length)
  return h(
    'svg',
    {
      xmlns: 'http://www.w3.org/2000/svg',
      viewBox: `0 0 ${size} ${size}`,
      'shape-rendering': 'crispEdges',
      role: 'img',
      'aria-label': words.the_qr,
    },
    h('rect', { width: size, height: size, fill: '#fff' }),
    h('path', { fill: '#000', d: the_path_of(modules) }),
  )
}

/** What the assistant is, and what to know before writing to it (INV-7, INV-9). */
const what_it_is = (): Child[] => [
  h('p', { class: 'lead' }, words.what_it_is),
  h('h2', null, words.before_writing),
  h(
    'ul',
    null,
    h(
      'li',
      null,
      words.it_leaves_the_network.before,
      h('strong', null, words.it_leaves_the_network.marked),
      words.it_leaves_the_network.after,
    ),
    h('li', null, words.the_notes),
    h('li', null, words.when_it_answers),
    h('li', null, words.what_it_answers),
  ),
]

/** The steps, the first with the app's link (INV-7). */
const the_steps = (app: string): Child =>
  h(
    'ol',
    null,
    h('li', null, h('a', { href: app }, words.install_cumino)),
    h('li', null, words.make_your_face),
    h('li', null, words.turn_on_messaging),
    h('li', null, words.take_the_link),
  )

/** The form of one button, which takes a link (`POST`, INV-3). */
const the_form = (name: string): Child =>
  h(
    'form',
    { method: 'post', action: `/${name}` },
    h('button', { type: 'submit' }, words.the_button),
  )

/** The link taken, as a link and as its QR. */
const the_link = (link: string): Child[] => {
  const qr = the_qr_of(link)
  return [
    h('h2', null, words.here_is_your_link),
    h('p', null, h('a', { class: 'open', href: link }, words.open_in_cumino)),
    qr.drawn === 'a_qr'
      ? h('div', { class: 'qr' }, the_svg_of(qr.modules))
      : h('p', { class: 'note' }, words.the_qr_too_long),
    h('p', null, words.use_it_soon),
    h('p', { class: 'link' }, link),
  ]
}

/** What the page shows, by its case. */
const the_body_of = (page: AStandsPage): Child[] => {
  switch (page.page) {
    case 'the_stand':
      return [
        ...what_it_is(),
        h('h2', null, words.how_to_add_it),
        the_steps(page.stand.app),
        the_form(page.stand.name),
        h('p', { class: 'note' }, words.one_link_one_person),
      ]
    case 'no_inviter_yet':
      return [...what_it_is(), h('p', null, h('strong', null, words.not_there_yet))]
    case 'a_link_taken':
      return [
        ...the_link(page.link),
        h('p', null, h('a', { href: `/${page.stand.name}` }, words.back)),
      ]
    case 'the_stand_is_empty':
      return [
        h('p', null, h('strong', null, words.no_links_now)),
        h('p', null, h('a', { href: `/${page.stand.name}` }, words.back)),
      ]
  }
}

/** The doctype, the one piece written as it is: no element says it. */
const the_doctype = '<!doctype html>'

/** A page of the relay's, a whole HTML document: its title, its case, what it shows under Cumino's signature. */
const the_document = (page: {
  readonly title: string
  readonly state: string
  readonly body: Child[]
}): string => {
  const document = h(
    'html',
    { lang: 'it' },
    h(
      'head',
      null,
      h('meta', { charset: 'utf-8' }),
      h('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }),
      h('meta', { name: 'robots', content: 'noindex' }),
      h('title', null, page.title),
      h('link', { rel: 'icon', type: 'image/svg+xml', href: the_icon }),
      h('style', null, the_style),
    ),
    h(
      'body',
      null,
      h(
        'main',
        { 'data-state': page.state },
        the_signature(),
        h('h1', null, page.title),
        ...page.body,
      ),
    ),
  )
  return `${the_doctype}${String(document)}`
}

/** A stand's page, a whole HTML document (INV-7): the relay's `DrawAStandsPage`. */
export const the_page_of_a_stand = (page: AStandsPage): string =>
  the_document({ title: words.title, state: page.page, body: the_body_of(page) })

/**
 * The relay's own page, a whole HTML document (REL-4, UX-R36): the relay's
 * `DrawTheRelaysPage`. What this server is, what it sees and what it keeps,
 * in the words the app's screen of the server uses, told as a declaration
 * and not a guarantee; then where to read it whole (its public
 * configuration, at the commit that runs) and which build runs, with its
 * source (AGPL § 13). The same three values `GET /` gives a program.
 */
export const the_page_of_the_relay = (about: AboutTheRelay): string => {
  const its = words.the_relay
  return the_document({
    title: its.title,
    state: 'the_relay',
    body: [
      h('p', { class: 'lead' }, its.what_it_is),
      h('h2', null, its.what_it_sees.title),
      h('ul', null, ...its.what_it_sees.points.map((point) => h('li', null, point))),
      h('h2', null, its.what_it_keeps.title),
      h('ul', null, ...its.what_it_keeps.points.map((point) => h('li', null, point))),
      h(
        'div',
        { class: 'card' },
        h('p', null, h('strong', null, its.not_a_guarantee.title)),
        h('p', null, its.not_a_guarantee.says),
        h(
          'p',
          null,
          h('a', { href: `${about.source}/docs/relay.md` }, its.the_public_configuration),
        ),
      ),
      h('h2', null, its.this_build.title),
      h(
        'dl',
        null,
        h('dt', null, its.this_build.version),
        h('dd', null, about.version),
        h('dt', null, its.this_build.source),
        h('dd', null, h('a', { href: about.source }, about.commit.slice(0, 12))),
      ),
      h('p', { class: 'note' }, its.this_build.free_software),
    ],
  })
}
