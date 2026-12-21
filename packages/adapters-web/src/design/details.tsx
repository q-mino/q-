// Details (WEB-27, UX-R24): what is one level down, folded under its
// title until she asks («Dettagli»): the machine's words (a relay, an
// address, a version, a leaf's name), which are never in her way and
// always one tap away (the direction's three levels of words).
// [Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'
import { Icon } from './icon.tsx'

export const Details = (props: {
  title: string
  /** Open when first drawn. */
  open?: boolean | undefined
  children: ComponentChildren
}) => (
  <details class="details" open={props.open === true}>
    <summary>
      <h2>{props.title}</h2>
      <Icon glyph="chevron_down" />
    </summary>
    <div data-part="content">{props.children}</div>
  </details>
)
