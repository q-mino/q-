// Notice (WEB-27): what a screen tells her that stays true while it is
// shown, by its kind, each with its glyph in the kind's ink on the kind's
// tint: `information`; `waiting`, a wait that is a case of the data (an
// activity in progress, a letter held: no generic loader, the MVP's plan
// § 3), calm, since silence is a state and not an error; `done`; `fault`,
// which a screen reader says at once, in three parts: what happened, what
// it means for her, what she can do. [Q, C, 24 Nov 2026] With a title and
// the gesture that closes it, it is what she is told once (her data are
// only on this phone, the first time, UX-R11): closed, it is where she can
// read it again, not over every screen. What passes by itself is a
// `PassingWord`. [Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'
import { Gesture } from './gesture.tsx'
import type { AGlyph } from './glyphs.ts'
import { Icon } from './icon.tsx'

/** What a notice tells. */
export type ANoticeKind = 'information' | 'waiting' | 'done' | 'fault'

const the_glyph_of: Readonly<Record<ANoticeKind, AGlyph>> = {
  information: 'info',
  waiting: 'clock',
  done: 'check',
  fault: 'circle_alert',
}

export const Notice = (props: {
  kind: ANoticeKind
  /** Its title, over its words: what it is about, when it is more than a line. */
  title?: string | undefined
  /** She closes it, told once: the gesture's words and what it does. */
  closes?: { readonly label: string; readonly taps: () => void } | undefined
  children: ComponentChildren
}) => {
  const closes = props.closes
  return (
    <div class="notice" data-kind={props.kind} role={props.kind === 'fault' ? 'alert' : 'status'}>
      <Icon glyph={the_glyph_of[props.kind]} />
      <div data-part="text">
        {props.title !== undefined && <strong>{props.title}</strong>}
        <span>{props.children}</span>
      </div>
      {closes !== undefined && (
        <div data-part="closes">
          <Gesture kind="quiet" label={closes.label} does={{ does: 'taps', taps: closes.taps }} />
        </div>
      )}
    </div>
  )
}
