// A component in each of its states, side by side (WEB-34): at rest, under
// her pointer, under her finger, with the keyboard on it, off, waiting.
// What a pointer, a finger and a keyboard show is drawn still by the
// gallery's look (`.gallery-states`: the same veil, the same ring), so
// that one page, and one screenshot, shows them all. [Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'
import { the_gallery } from '../texts/index.ts'

const words = the_gallery.samples.the_system.the_states

/** A state the gallery shows of a component. */
export type AStateShown = keyof typeof words

const every_state: readonly AStateShown[] = ['rest', 'hover', 'pressed', 'focus', 'off', 'waiting']

export const InItsStates = (props: {
  /** The states shown; all of them, else. */
  states?: readonly AStateShown[]
  /** The component in a state: `off` and `waiting` are its own cases, the others the look's. */
  children: (state: AStateShown) => ComponentChildren
}) => (
  <ul class="gallery-states">
    {(props.states ?? every_state).map((state) => (
      <li key={state}>
        <span data-shows={state}>{props.children(state)}</span>
        <small>{words[state]}</small>
      </li>
    ))}
  </ul>
)
