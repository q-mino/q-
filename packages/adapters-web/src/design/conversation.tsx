// Conversation, ConversationLine, Bubble, Composer (WEB-27, WEB-35, UX-R6):
// the pieces of a chat as a messenger draws it, in Cumino's colours. The
// kernel has no chat: these are the reference of the anatomy it gives the
// extensions, which draw it with plain elements and these classes
// (`docs/design-system.md`); the gallery shows them in every state.
// - `Conversation`: what was said, the newest at the bottom.
// - `ConversationLine`: a line that is nobody's: a `day` («Oggi»); `told`,
//   what Cumino tells where it happens (why a message waits: silence is a
//   state, UX-R7); `to_read`, where what she has not read begins.
// - `Bubble`: a message, hers at the end on a tint of cumin, theirs at the
//   start on raised paper, the last of a run with the tail; inside, its
//   words, its hour and its stage as a glyph, named for a screen reader,
//   the stage in words only where it tells her something (UX-R6); what did
//   not leave in the fault's colour; tapped, it opens its details.
// - `Composer`: the field that grows and the round gesture that sends.
// [Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'
import type { AGlyph } from './glyphs.ts'
import { Icon } from './icon.tsx'

export const Conversation = (props: { label: string; children: ComponentChildren }) => (
  <ol class="conversation" aria-label={props.label}>
    {props.children}
  </ol>
)

/** What a line of a conversation that is nobody's is. */
export type AKindOfLine = 'day' | 'told' | 'to_read'

export const ConversationLine = (props: { kind: AKindOfLine; children: ComponentChildren }) => (
  <li class="conversation-line" data-kind={props.kind}>
    {props.children}
  </li>
)

/** Where a message stands: its glyph, its name for a screen reader, whether the name is drawn too, whether it is a fault. */
export interface TheStageOfABubble {
  readonly glyph: AGlyph
  readonly named: string
  /** Drawn in words too: on the last of hers, and on what is not on its usual way. */
  readonly in_words?: boolean
  /** What did not leave: the fault's colour. */
  readonly fault?: boolean
}

export const Bubble = (props: {
  whose: 'mine' | 'theirs'
  /** The last of a run: it has the tail. */
  tail?: boolean | undefined
  /** Its hour, as she reads it, and as a machine does. */
  at: { readonly shown: string; readonly iso?: string }
  stage?: TheStageOfABubble | undefined
  /** Her tap on it: its details, and the gesture's words for a screen reader. */
  opens?: { readonly label: string; readonly taps: () => void } | undefined
  children: string
}) => {
  const stage = props.stage
  const opens = props.opens
  return (
    <li
      class="bubble"
      data-whose={props.whose}
      data-tail={props.tail === true ? 'yes' : 'no'}
      data-state={stage?.fault === true ? 'fault' : 'fine'}
    >
      <p data-part="text">{props.children}</p>
      <p data-part="meta">
        {stage?.in_words === true && <span data-part="stage">{stage.named}</span>}
        <time dateTime={props.at.iso}>{props.at.shown}</time>
        {stage !== undefined && (
          <Icon glyph={stage.glyph} named={stage.in_words === true ? undefined : stage.named} />
        )}
      </p>
      {opens !== undefined && (
        <button
          type="button"
          data-part="opens"
          aria-label={opens.label}
          onClick={() => {
            opens.taps()
          }}
        />
      )}
    </li>
  )
}

export const Composer = (props: {
  /** What the field is, for a screen reader («Messaggio»). */
  label: string
  /** What it shows before she writes («Scrivi un messaggio»). */
  placeholder: string
  /** The words of the gesture that sends («Invia»). */
  sending: string
  /** What she wrote, the screen's, told at each key. */
  holds: { readonly value: string; readonly types: (value: string) => void }
  sends: () => void
  /** A note over the field: what she must know before writing, or what went wrong with the last. */
  note?: { readonly kind: 'information' | 'fault'; readonly text: string } | undefined
  /** Inert: drawn, and takes nothing. */
  inert?: boolean | undefined
}) => (
  <form
    class="composer"
    onSubmit={(event) => {
      event.preventDefault()
      props.sends()
    }}
  >
    {props.note !== undefined && (
      <p data-part="note" data-kind={props.note.kind} role="status">
        {props.note.text}
      </p>
    )}
    <label data-part="field">
      <span class="for-a-screen-reader">{props.label}</span>
      <textarea
        rows={1}
        placeholder={props.placeholder}
        value={props.holds.value}
        disabled={props.inert === true}
        onInput={(event) => {
          props.holds.types(event.currentTarget.value)
        }}
      />
    </label>
    <button
      type="submit"
      data-part="send"
      aria-label={props.sending}
      disabled={props.inert === true || props.holds.value.trim() === ''}
    >
      <Icon glyph="send" />
    </button>
  </form>
)
