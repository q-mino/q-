// Cumino's logo as data (PWA-7): the head of Cumino, the cocker, tilted as
// he listens, drawn by hand on a grid of 96 as filled shapes; and the
// logotype, the word «Cumino» on a skeleton of one line, the dot of its i a
// seed of cumin. Data, and one drawing of it in SVG as text for what is a
// file (the icons, the favicon, an image's address): the pages draw the same
// shapes as elements (the design's `Logo`, the relay's page), never markup
// as a string. Shared by the browser, the relay's page and the script of the
// icons, as the QR is. The child's drawing on the blackboard
// (`phone/assets/cumino-drawing.jpg`) is what it comes from: the long ears,
// the long muzzle, the two dots of the eyes; not its outline.
// [Q, C, 14 Dec 2026]

/** What a shape of the logo is, which gives it its colour. */
export type APartOfTheLogo = 'face' | 'ear' | 'feature' | 'glint' | 'speckle'

/**
 * A shape of the logo, on its grid: an area filled, a line of a width with
 * round ends, or a dot. A `fine` one is drawn only where the logo is large
 * enough to hold it (the smile, the glints of the eyes, the speckle of the
 * roan coat).
 */
export type AShapeOfTheLogo =
  | {
      readonly shape: 'area'
      readonly part: APartOfTheLogo
      readonly d: string
      readonly fine?: true
    }
  | {
      readonly shape: 'line'
      readonly part: APartOfTheLogo
      readonly d: string
      readonly width: number
      readonly fine?: true
    }
  | {
      readonly shape: 'dot'
      readonly part: APartOfTheLogo
      readonly cx: number
      readonly cy: number
      readonly r: number
      readonly fine?: true
    }

/** A head drawn: its shapes from the one behind to the one in front, and how far its farthest point is from the grid's middle. */
export interface AHeadDrawn {
  readonly shapes: readonly AShapeOfTheLogo[]
  readonly radius: number
}

/** The side of the logo's grid. */
export const the_grid_of_the_logo = 96

/**
 * The logo's own colours, the same in both themes (an installed icon has
 * one): the ground the colour of cumin, the ears ink, the face paper, the
 * speckle the roan grey; Roano's, on cumin. Ink and paper on cumin are both
 * above 3:1 (4.7 and 3.2). `tokens.css` names them (`--logo-*`), and a test
 * keeps the two equal.
 */
export const the_colours_of_the_logo = {
  ground: '#bf7f2e',
  face: '#fbf8f3',
  ear: '#27221e',
  feature: '#27221e',
  glint: '#fbf8f3',
  speckle: '#8e857c',
} as const satisfies Readonly<Record<APartOfTheLogo | 'ground', string>>

/** Cumino's head, listening: the head tilted, the ear on the high side lying on it, the other hanging by its weight. */
export const the_head: AHeadDrawn = {
  radius: 51.4,
  shapes: [
    {
      shape: 'area',
      part: 'face',
      d: 'M53.4 10.2C68.2 12.6 76.6 24 74.4 37.8C73 46.7 68.6 52.1 64.7 57.5C60.6 64 58.2 69.7 53.6 73C50.2 75.5 46.6 75.9 43.1 75.4C39.6 74.8 36.3 73.3 33.9 69.9C30.5 65.3 30 59.1 28.1 51.8C26.1 45.4 23.6 38.9 25 30C27.2 16.2 38.6 7.9 53.4 10.2Z',
    },
    {
      shape: 'area',
      part: 'ear',
      d: 'M33.6 17.2C25.3 12.3 15.3 17.3 10.5 28.7C5.7 40.1 3 53.9 3.8 65.1C4 72.8 7.8 77.5 12.4 77.4C14.2 82 20.6 83.2 23.8 79.4C27.5 75.5 28.9 69.1 29.3 63.1C29.5 59.1 29.4 57 29.3 54C29.2 44.8 29.7 38.8 31.9 32.6C34 26.4 36.5 21.2 33.6 17.2Z',
    },
    {
      shape: 'area',
      part: 'ear',
      d: 'M71.9 24.6C79.4 21.1 87.9 26.6 90.2 37.1C92.4 48.1 93 61.1 91.4 72.1C90.2 79.6 85.9 83.7 81.4 82.9C78.9 87.1 72.4 87.3 69.8 83.1C66.8 78.6 66.4 72.1 67.2 66.1C67.8 62.1 68.9 60.1 69.9 56.6C71.4 48.1 71.4 42.1 69.9 36.1C68.9 31.6 68.4 27.1 71.9 24.6Z',
    },
    { shape: 'dot', part: 'feature', cx: 39.3, cy: 38.8, r: 4 },
    { shape: 'dot', part: 'feature', cx: 58, cy: 41.8, r: 4 },
    {
      shape: 'area',
      part: 'feature',
      d: 'M38.9 54C39.5 50.5 43.1 49.6 47.1 50.2C51 50.8 54.3 52.9 53.7 56.3C53.1 60.3 48.6 63.1 45.1 62.6C41.7 62 38.3 57.9 38.9 54Z',
    },
    {
      shape: 'line',
      part: 'feature',
      d: 'M45.2 62.1L44.6 66M38.1 65.5C39 69.5 43 69.6 44.6 66C45 69.9 48.9 71 50.9 67.5',
      width: 2.3,
      fine: true,
    },
    { shape: 'dot', part: 'glint', cx: 40.9, cy: 37.7, r: 1.2, fine: true },
    { shape: 'dot', part: 'glint', cx: 59.6, cy: 40.7, r: 1.2, fine: true },
    { shape: 'dot', part: 'speckle', cx: 33.7, cy: 54.7, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 35, cy: 59.4, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 32.8, cy: 50, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 58.4, cy: 58.6, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 55.7, cy: 62.7, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 60.8, cy: 54.4, r: 1.1, fine: true },
  ],
}

/**
 * How the head sits on its ground: on a **tile** (the ground rounded, its
 * corners 22.4% of the side, the head at 84%); on a **square** (the same,
 * its corners left to who shows it: iOS rounds an icon by itself); or **to
 * the edges** (a maskable icon's: the ground square, the head inside the
 * safe circle, 40% of the side as its radius, so that no launcher's mask
 * cuts it).
 */
export const the_ground_of_the_logo = {
  tile: { corner: 21.5, scale: 0.84 },
  square: { corner: 0, scale: 0.84 },
  to_the_edges: { corner: 0, scale: (0.4 * the_grid_of_the_logo) / the_head.radius },
} as const

/** How wide the gap is between an ear and the face where the logo is in one colour, on its grid (half of it falls on the face). */
export const the_gap_of_the_logo = 5

/**
 * The logotype: the word «Cumino» as one line of a width with round ends,
 * its capital 54 high and the others 40 (the height of an x), on a box of
 * 277 by 68; the dot of the i is the **seed**, an ellipse turned a little (more, and
 * it reads as an accent), the one place of the word that takes the colour
 * of cumin.
 */
export const the_logotype = {
  width: 277,
  height: 68,
  line: 8.5,
  d: 'M52.6 17.4A27 27 0 1 0 52.6 53.6M67.5 22.5L67.5 48.5A14 14 0 0 0 95.5 48.5M95.5 22.5L95.5 62.5M110.5 62.5L110.5 22.5M110.5 36.5A13 13 0 0 1 136.5 36.5L136.5 62.5M136.5 36.5A13 13 0 0 1 162.5 36.5L162.5 62.5M177.5 62.5L177.5 22.5M192.5 62.5L192.5 22.5M192.5 36.5A14 14 0 0 1 220.5 36.5L220.5 62.5M271.5 42.5A20 20 0 1 1 231.5 42.5A20 20 0 1 1 271.5 42.5Z',
  seed: { cx: 178.1, cy: 8, rx: 4.9, ry: 6.3, turned: 16 },
} as const

/** The shapes of a head at a size: all of them, or without the fine ones. */
export const the_shapes_at = (
  head: AHeadDrawn,
  size: 'large' | 'small',
): readonly AShapeOfTheLogo[] =>
  size === 'large' ? head.shapes : head.shapes.filter((shape) => shape.fine !== true)

/** How a head is moved and scaled to sit at a scale in the middle of its grid: an SVG `transform`. */
export const the_place_of_the_head = (scale: number): string => {
  const edge = (the_grid_of_the_logo * (1 - scale)) / 2
  const rounded = (value: number): string => String(Math.round(value * 1000) / 1000)
  return `translate(${rounded(edge)} ${rounded(edge)}) scale(${rounded(scale)})`
}

/** A shape as SVG text, filled or drawn in a colour. */
const the_text_of = (shape: AShapeOfTheLogo, colour: string): string => {
  switch (shape.shape) {
    case 'area':
      return `<path d="${shape.d}" fill="${colour}"/>`
    case 'line':
      return `<path d="${shape.d}" fill="none" stroke="${colour}" stroke-width="${String(shape.width)}" stroke-linecap="round" stroke-linejoin="round"/>`
    case 'dot':
      return `<circle cx="${String(shape.cx)}" cy="${String(shape.cy)}" r="${String(shape.r)}" fill="${colour}"/>`
  }
}

/** How a logo is drawn as a file. */
export type ALogoAsAFile =
  /** In its colours, on its ground. */
  | {
      readonly logo: 'in_its_colours'
      readonly ground: keyof typeof the_ground_of_the_logo
      readonly size: 'large' | 'small'
      readonly head?: AHeadDrawn
    }
  /**
   * In one colour on nothing: what is drawn is opaque, the rest transparent
   * (a `monochrome` icon's, of which a launcher reads only the alpha); the
   * eyes, the nose and the gap around the ears are holes.
   */
  | {
      readonly logo: 'in_one_colour'
      readonly colour: string
      readonly scale: number
      readonly head?: AHeadDrawn
    }

/**
 * The logo as an SVG document, text: for a file (an icon, the favicon) or an
 * image's address, never for a page's markup. `pixels` gives it a size of
 * its own, for what photographs it.
 */
export const the_svg_of_the_logo = (form: ALogoAsAFile, pixels?: number): string => {
  const side = String(the_grid_of_the_logo)
  const head = form.head ?? the_head
  const open = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}"${pixels === undefined ? '' : ` width="${String(pixels)}" height="${String(pixels)}"`}>`
  switch (form.logo) {
    case 'in_its_colours': {
      const ground = the_ground_of_the_logo[form.ground]
      return [
        open,
        `<rect width="${side}" height="${side}" rx="${String(ground.corner)}" fill="${the_colours_of_the_logo.ground}"/>`,
        `<g transform="${the_place_of_the_head(ground.scale)}">`,
        ...the_shapes_at(head, form.size).map((shape) =>
          the_text_of(shape, the_colours_of_the_logo[shape.part]),
        ),
        '</g>',
        '</svg>',
        '',
      ].join('\n')
    }
    case 'in_one_colour': {
      const shapes = the_shapes_at(head, 'small')
      const solid = shapes.filter((shape) => shape.part === 'face' || shape.part === 'ear')
      const ears = shapes.flatMap((shape) =>
        shape.part === 'ear' && shape.shape === 'area' ? [shape] : [],
      )
      const holes = shapes.filter((shape) => shape.part === 'feature')
      return [
        open,
        // The mask: white keeps, black cuts; the gap is a black line around each ear, under the ear itself.
        `<mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="${side}" height="${side}">`,
        ...solid
          .filter((shape) => shape.part === 'face')
          .map((shape) => the_text_of(shape, '#fff')),
        ...ears.map(
          (shape) =>
            `<path d="${shape.d}" fill="none" stroke="#000" stroke-width="${String(the_gap_of_the_logo)}" stroke-linejoin="round"/>`,
        ),
        ...solid.filter((shape) => shape.part === 'ear').map((shape) => the_text_of(shape, '#fff')),
        ...holes.map((shape) => the_text_of(shape, '#000')),
        '</mask>',
        `<g transform="${the_place_of_the_head(form.scale)}">`,
        `<rect width="${side}" height="${side}" fill="${form.colour}" mask="url(#m)"/>`,
        '</g>',
        '</svg>',
        '',
      ].join('\n')
    }
  }
}
