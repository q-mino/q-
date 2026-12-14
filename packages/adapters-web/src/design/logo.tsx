// Logo, Logotype, Signature (WEB-27, PWA-7): Cumino's logo as the pages draw
// it. `Logo` is the head, in its colours on its ground of cumin (a tile, as
// the installed icon) or in one colour, that of its text, on what is behind
// it; `Logotype` is the word «Cumino», in the colour of its text, the seed
// on its i in cumin; `Signature` is the two side by side. The shapes are
// `adapters-common`'s data (the icons and the relay's page draw the same);
// the colours are the look's, by part (`components.css`). Decorative unless
// it is named. [Q, C, 14 Dec 2026]

import {
  the_ground_of_the_logo,
  the_grid_of_the_logo,
  the_head,
  the_logotype,
  the_place_of_the_head,
  the_shapes_at,
  type AHeadDrawn,
  type AShapeOfTheLogo,
} from '@q-mino/adapters-common'

/** How large a logo is drawn: `small` in a line or a bar, `medium` beside a title, `large` where it is the picture. */
export type ASizeOfTheLogo = 'small' | 'medium' | 'large'

/** A logo in its colours on its ground, or in one colour on what is behind it. */
export type AKindOfLogo = 'in_its_colours' | 'in_one_colour'

const Shape = (props: { shape: AShapeOfTheLogo }) => {
  const shape = props.shape
  switch (shape.shape) {
    case 'area':
      return <path data-part={shape.part} d={shape.d} />
    case 'line':
      return (
        <path data-part={shape.part} data-shape="line" d={shape.d} stroke-width={shape.width} />
      )
    case 'dot':
      return <circle data-part={shape.part} cx={shape.cx} cy={shape.cy} r={shape.r} />
  }
}

/** A name for a screen reader, or none: a picture beside its word is decoration. */
const named = (name: string | undefined) =>
  name === undefined
    ? ({ 'aria-hidden': 'true' } as const)
    : ({ role: 'img', 'aria-label': name } as const)

export const Logo = (props: {
  kind?: AKindOfLogo
  size?: ASizeOfTheLogo
  /** What it is, when no text beside it says it. */
  named?: string
  /** Another head than Cumino's: a proposal, in the gallery. */
  head?: AHeadDrawn
}) => {
  const kind = props.kind ?? 'in_its_colours'
  const size = props.size ?? 'medium'
  const side = the_grid_of_the_logo
  // The fine shapes only where it is large; in one colour never: they would be holes too small to read.
  const shapes = the_shapes_at(
    props.head ?? the_head,
    size === 'small' || kind === 'in_one_colour' ? 'small' : 'large',
  )
  return (
    <svg
      class="logo"
      data-kind={kind}
      data-size={size}
      viewBox={`0 0 ${String(side)} ${String(side)}`}
      focusable="false"
      {...named(props.named)}
    >
      {kind === 'in_its_colours' && (
        <rect
          data-part="ground"
          width={side}
          height={side}
          rx={the_ground_of_the_logo.tile.corner}
        />
      )}
      <g
        {...(kind === 'in_its_colours'
          ? { transform: the_place_of_the_head(the_ground_of_the_logo.tile.scale) }
          : {})}
      >
        {shapes.map((shape, at) => (
          <Shape key={at} shape={shape} />
        ))}
      </g>
    </svg>
  )
}

export const Logotype = (props: {
  size?: ASizeOfTheLogo
  /** What it says, when no text beside it does. */
  named?: string
}) => {
  const seed = the_logotype.seed
  return (
    <svg
      class="logotype"
      data-size={props.size ?? 'medium'}
      viewBox={`0 0 ${String(the_logotype.width)} ${String(the_logotype.height)}`}
      focusable="false"
      {...named(props.named)}
    >
      <path data-part="word" d={the_logotype.d} stroke-width={the_logotype.line} />
      <ellipse
        data-part="seed"
        cx={seed.cx}
        cy={seed.cy}
        rx={seed.rx}
        ry={seed.ry}
        transform={`rotate(${String(seed.turned)} ${String(seed.cx)} ${String(seed.cy)})`}
      />
    </svg>
  )
}

export const Signature = (props: {
  kind?: AKindOfLogo
  size?: ASizeOfTheLogo
  /** What it says («Cumino»), for a screen reader: the two are one picture. */
  named: string
}) => (
  <span class="signature" data-size={props.size ?? 'medium'} role="img" aria-label={props.named}>
    <Logo kind={props.kind ?? 'in_its_colours'} size={props.size ?? 'medium'} />
    <Logotype size={props.size ?? 'medium'} />
  </span>
)
