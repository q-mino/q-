// List and Row (WEB-27): things one under the other (the extensions, what
// happened, the lines of a setting), each a row: a glyph before it, its
// title and a detail, gestures after it. A row she opens has its title a
// button whose target is the whole row; its gestures stay their own.
// [Q, C, 24 Nov 2026] Under its main, what the row holds beside it (the
// marks of the extensions on a row of her contacts, MSG-15), its gestures
// its own too. [Q, C, 27 Nov 2026] (part M4 of messaging)
// PersonRow (UX-R1): the row of a person as a list of chats draws it: her
// face, her name and an hour on the first line, a line and a badge on the
// second; the kernel draws the face and the name, a slot's part fills the
// rest through the row's areas (WEB-35). [Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'
import type { AGlyph } from './glyphs.ts'
import { Icon } from './icon.tsx'

/** How a list sits in its screen: in the page's column, or to the screen's edges (a list that is the screen: the home). */
export type AListKind = 'in_the_page' | 'to_the_edges'

export const List = (props: {
  label?: string | undefined
  kind?: AListKind | undefined
  children: ComponentChildren
}) => (
  <ul class="list" data-kind={props.kind ?? 'in_the_page'} aria-label={props.label}>
    {props.children}
  </ul>
)

export const Row = (props: {
  title: string
  detail?: ComponentChildren
  glyph?: AGlyph
  /** Her gesture on the row: the row opens what it is. */
  opens?: () => void
  /** The gestures after it. */
  trail?: ComponentChildren
  /** What it holds under its main, its gestures its own (the marks of a row of her contacts). */
  below?: ComponentChildren
}) => {
  const opens = props.opens
  return (
    <li class="row">
      {props.glyph !== undefined && (
        <span data-part="lead">
          <Icon glyph={props.glyph} />
        </span>
      )}
      <div data-part="main">
        {opens === undefined ? (
          <span data-part="title">{props.title}</span>
        ) : (
          <button
            type="button"
            data-part="title"
            onClick={() => {
              opens()
            }}
          >
            {props.title}
          </button>
        )}
        {/* A space between them, for what reads the row as one text; a grid draws none. */}
        {props.detail !== undefined && ' '}
        {props.detail !== undefined && <small data-part="detail">{props.detail}</small>}
      </div>
      {props.trail !== undefined && <div data-part="trail">{props.trail}</div>}
      {props.below !== undefined && <div data-part="below">{props.below}</div>}
    </li>
  )
}

export const PersonRow = (props: {
  /** Her name, the row's title. */
  name: string
  /** What the row is of, for who reads the list as data (the home reads the hours its rows show by it): the bond. */
  of?: string | undefined
  /** Her face (`Face`), at the row's start; a face she taps keeps its own gesture. */
  face: ComponentChildren
  /** Her tap on the row: what it opens (none where a slot of the row takes it: its conversation). */
  opens?: (() => void) | undefined
  /** At the end of the first line: an hour. */
  meta?: ComponentChildren
  /** The second line: what the kernel knows of her («In attesa che ti aggiunga»). */
  line?: ComponentChildren
  /** At the end of the second line: a badge. */
  end?: ComponentChildren
  /** Whether there is something to attend to: the hour in cumin, the line in ink. */
  attend?: boolean | undefined
  /** What fills its areas from outside: the marks of the extensions, whose parts draw `meta`, `line` and `end`. */
  children?: ComponentChildren
}) => {
  const opens = props.opens
  const attend = props.attend === true ? 'yes' : 'no'
  return (
    <li class="person-row" data-of={props.of}>
      <span data-part="lead">{props.face}</span>
      {opens === undefined ? (
        <span data-part="title">{props.name}</span>
      ) : (
        <button
          type="button"
          data-part="title"
          onClick={() => {
            opens()
          }}
        >
          {props.name}
        </button>
      )}
      {props.meta !== undefined && (
        <span data-part="meta" data-attend={attend}>
          {props.meta}
        </span>
      )}
      {props.line !== undefined && (
        <span data-part="line" data-attend={attend}>
          {props.line}
        </span>
      )}
      {props.end !== undefined && <span data-part="end">{props.end}</span>}
      {props.children}
    </li>
  )
}
