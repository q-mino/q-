// EmptyState (WEB-27, UX-R35): a place with nothing in it yet (no
// contacts, nothing happened, no message): in the middle of the screen,
// Cumino's head in one colour (or a glyph of what the place is for) on the
// faint speckle, a title, one sentence of what goes there, and the one
// gesture that fills it. Every state is designed: an empty place is a case
// of the data, not a grey sentence. [Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'
import type { AGlyph } from './glyphs.ts'
import { Icon } from './icon.tsx'
import { Logo } from './logo.tsx'

export const EmptyState = (props: {
  title: string
  /** Its picture: Cumino's head, or a glyph of what the place is for. */
  picture?: AGlyph | undefined
  /** One sentence: what goes here. */
  children?: ComponentChildren
  /** The gesture that fills it. */
  gestures?: ComponentChildren
}) => (
  <div class="empty-state">
    <div data-part="picture">
      {props.picture === undefined ? (
        <Logo kind="in_one_colour" />
      ) : (
        <Icon glyph={props.picture} size="huge" />
      )}
    </div>
    <h2>{props.title}</h2>
    {props.children !== undefined && <p>{props.children}</p>}
    {props.gestures !== undefined && <div data-part="gestures">{props.gestures}</div>}
  </div>
)
