// Bar (WEB-27, UX-R22): the head of a screen, kept at its top. What leads:
// the gesture back, its glyph alone (an arrow, as every messenger's), or
// on the home the logo. Whose screen it is: its title, the subject and not
// the kind of screen (the contact's name, not «Un contatto»); for a
// person, her face before it and a line under it; tapped, if it opens
// something (a conversation's title opens the contact's card). At its end,
// at most two gestures of a glyph alone and a menu, or the mark of the
// extension that has the screen (`Corner`). The title is where the focus
// goes when the screen opens (WEB-29): read, not tapped, with no ring.
// [Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'

export const Bar = (props: {
  title: string
  /** What leads: the gesture back, or the logo on the home. */
  lead?: ComponentChildren
  /** The face of who the screen is about, before the title. */
  face?: ComponentChildren
  /** A line under the title. */
  detail?: string | undefined
  /** Her tap on who it is about: what it opens. */
  opens?: (() => void) | undefined
  /** The gestures at its end. */
  end?: ComponentChildren
}) => {
  const opens = props.opens
  const lead = props.lead
  const end = props.end
  return (
    <header class="bar">
      {lead !== undefined && lead !== null && lead !== false && <div data-part="lead">{lead}</div>}
      <div data-part="about">
        {props.face}
        {/* Where the focus goes when the screen is opened (WEB-29), not a stop of the tab key. */}
        <h1 tabIndex={-1}>
          {opens === undefined ? (
            props.title
          ) : (
            <button
              type="button"
              data-part="opens"
              onClick={() => {
                opens()
              }}
            >
              {props.title}
            </button>
          )}
        </h1>
        {props.detail !== undefined && <p data-part="detail">{props.detail}</p>}
      </div>
      {end !== undefined && end !== null && end !== false && <div data-part="end">{end}</div>}
    </header>
  )
}
