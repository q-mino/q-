// Gesture (WEB-27): what she taps, a button with its label and, if any, its
// glyph. Its kind says how much it weighs: `primary`, the one a screen
// leads to, filled with cumin (one per screen); `secondary`, another she
// may do, edged; `quiet`, one that steps aside (a detail, a way out), its
// words alone; `dangerous`, one that deletes or cannot be undone;
// `floating`, the first gesture of a screen that is a list, round, over it
// at the bottom end (the home's «Nuovo contatto»); `extension`, an action
// of an extension's, its label and what it does the extension's (EXT-16),
// drawn in the extension's hue, so that it never reads as a gesture of the
// kernel («Ping» beside «Cambia nome»; WEB-30). Its shape: its words, or
// its glyph alone (the arrow of a bar), its words still what a screen
// reader says. It taps, or submits the form it is in. Off, it is drawn and
// does nothing; waiting, it is off and says so, its label the wait's own
// words («Accendo Messaggi…», UX-R23). [Q, C, 24 Nov 2026; `floating`, the
// shape and the wait: Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'
import type { AGlyph } from './glyphs.ts'
import { Icon } from './icon.tsx'

/** How much a gesture weighs. */
export type AGestureKind =
  'primary' | 'secondary' | 'quiet' | 'dangerous' | 'floating' | 'extension'

/** What a gesture does: a tap handled here, or the submission of its form. */
export type WhatAGestureDoes =
  { readonly does: 'taps'; readonly taps: () => void } | { readonly does: 'submits' }

/** What a gesture shows: its words (with its glyph before them, if any), or its glyph alone. */
export type TheShapeOfAGesture = 'its_words' | 'its_glyph_alone'

export const Gesture = (props: {
  kind: AGestureKind
  label: string
  does: WhatAGestureDoes
  glyph?: AGlyph | undefined
  shape?: TheShapeOfAGesture | undefined
  /** Off: it is drawn, and does nothing (what it needs is missing). */
  off?: boolean | undefined
  /** Waiting: off, with a ring that turns; its label says what it waits for. */
  waiting?: boolean | undefined
  /** A badge on it (`Badge`): what waits behind it (the count of what happened, on the bell of a bar). */
  badge?: ComponentChildren
}) => {
  const does = props.does
  const state = props.waiting === true ? 'waiting' : props.off === true ? 'off' : 'ready'
  const alone = props.shape === 'its_glyph_alone' && props.glyph !== undefined
  return (
    <button
      class="gesture"
      data-kind={props.kind}
      data-shape={alone ? 'glyph' : 'words'}
      data-state={state}
      type={does.does === 'submits' ? 'submit' : 'button'}
      disabled={state !== 'ready'}
      aria-busy={state === 'waiting' ? 'true' : undefined}
      onClick={
        does.does === 'taps'
          ? () => {
              does.taps()
            }
          : undefined
      }
    >
      {props.glyph !== undefined && <Icon glyph={props.glyph} />}
      <span data-part="words">{props.label}</span>
      {props.badge}
    </button>
  )
}
