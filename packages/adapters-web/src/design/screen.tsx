// Screen (WEB-27): the grid of a screen, its areas the strip, the bar (the
// gesture back, its title, the gestures at its end), the body, the
// floating gesture, and the gestures of its foot, held at the bottom where
// a thumb finds them. Its case in `data-state`, from the screen's ADT
// (WEB-18). A container: what it holds fits its width, a page's or a
// narrow slot's. [Q, C, 24 Nov 2026; the bar and the floating gesture:
// Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'
import { Bar } from './bar.tsx'

export const Screen = (props: {
  title: string
  /** The case of the screen, from what it shows (WEB-18); none until it is read. */
  state?: string | undefined
  /** The strip over it (`Strip`). */
  strip?: ComponentChildren
  /** The gesture back, before its title. */
  back?: ComponentChildren
  /** The gestures at the end of its bar. */
  end?: ComponentChildren
  /** A bar of its own (`Bar`: a face, a line, a title she taps), in place of the one its title makes. */
  bar?: ComponentChildren
  children: ComponentChildren
  /** The floating gesture, over the body at its bottom end. */
  floating?: ComponentChildren
  /** The gestures at its bottom. */
  gestures?: ComponentChildren
}) => (
  <section class="screen" aria-label={props.title} data-state={props.state}>
    {props.strip !== undefined && <div data-part="strip">{props.strip}</div>}
    {props.bar ?? <Bar title={props.title} lead={props.back} end={props.end} />}
    <div data-part="body">{props.children}</div>
    {props.floating !== undefined && <div data-part="floating">{props.floating}</div>}
    {props.gestures !== undefined && <footer>{props.gestures}</footer>}
  </section>
)
