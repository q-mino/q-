import { useSignal } from '@preact/signals'
import type * as boundary from '@q-mino/boundary'
import { useEffect } from 'preact/hooks'
import { the_words_of_the_chat as words } from '../texts/it.ts'
import { Glyph, the_glyph_of } from './glyphs.tsx'
import { when_in_a_line } from './in_words.ts'
import type { ThePhoneOfTheChat } from './the_phone.ts'
import {
  a_glance_after,
  follows,
  it_went_wrong,
  the_version,
  type a_glance,
  type a_glance_read,
} from './what_it_reads.ts'

// The chat in its place (MSG-7, MSG-15; part M5; drawn anew in U5, UX-R1):
// a line, as a list of chats draws it. It follows `a_chat_at_a_glance`
// while it is shown (EXT-16, K-4), again each time it is shown again (G-2:
// what it read is told anew), and tells the chat's last message: its first
// words, for hers where it stands before them (a glyph, named for a screen
// reader; what went wrong in the fault's colour), when, and how many of
// theirs are to read, in a badge. On a row of her contacts it fills the
// row's areas (WEB-35, UI-7): the hour at the end of the first line, as an
// instant, where the home reads it for its order; the last message on the
// second; the badge at its end. On a contact's screen, under the slot's
// head, the same in one line. It holds no gesture of its own: on a row the
// row's tap is the slot's, to the whole screen (MSG-15); on a contact's
// screen the slot's head. It tells the chat how many were to read, so that
// the conversation, once opened, marks where they begin.

/** How many are to read, as a badge shows it: over 99, «99+». */
const counted = (how_many: number): string => (how_many > 99 ? '99+' : String(how_many))

/** The last message of a chat in a line: for hers, where it stands before it; then its first words. */
const TheLastMessage = (props: { glance: a_glance }) => {
  const last = props.glance.the_last_message
  return (
    <>
      {last.whose.whose === 'mine' && (
        <span
          data-part="stage"
          data-stage={last.whose.stage.stage}
          data-state={it_went_wrong(last.whose.stage) ? 'fault' : 'fine'}
        >
          <span class="for-a-screen-reader">{`${words.the_line.mine} `}</span>
          <Glyph
            glyph={the_glyph_of(last.whose.stage)}
            named={words.the_stages_in_a_line[last.whose.stage.stage]}
          />
        </span>
      )}
      <span data-part="words">{last.text}</span>
    </>
  )
}

/** How many of theirs are to read, in a badge: the number for the eye, what it counts for a screen reader. */
const TheBadge = (props: { to_read: number }) => (
  <span class="badge" data-kind="to_attend" data-shape="count">
    <span aria-hidden="true">{counted(props.to_read)}</span>
    <span class="for-a-screen-reader">{words.the_line.to_read(props.to_read)}</span>
  </span>
)

export const TheLine = (props: {
  bond: string
  door: boundary.APartsDoor
  shown: boolean
  phone: ThePhoneOfTheChat
  /** Whether it is on a row of her contacts, whose areas it fills (WEB-35), or under a slot's head on a contact's screen. */
  on_a_row: boolean
  /** Told how many of theirs are to read, at each reading: the conversation marks where they begin. */
  tells_to_read: (how_many: number) => void
}) => {
  const glance = useSignal<a_glance_read>({ read: 'reading' })
  const again = useSignal(0)
  const reads = again.value
  useEffect(() => {
    if (!props.shown) return
    return follows(
      props.door,
      { use_case: 'usecase/a_chat_at_a_glance', version: the_version, input: { bond: props.bond } },
      (told) => {
        const after = a_glance_after(glance.peek(), told)
        glance.value = after.glance
        props.tells_to_read(after.glance.read === 'read' ? after.glance.glance.to_read : 0)
        if (after.then === 'reads_again') again.value += 1
      },
    )
  }, [props.shown, props.bond, reads])
  const it = glance.value
  const where = props.on_a_row ? 'on_a_row' : 'in_its_place'
  // On a row its pieces are the row's areas; under a slot's head, one line of its own.
  const its_class = props.on_a_row ? 'the-chat row-areas' : 'the-chat'
  switch (it.read) {
    case 'reading':
      return <p class={its_class} data-where={where} data-state="reading" />
    case 'none':
    case 'not_read':
      return (
        <p class={its_class} data-where={where} data-state={it.read}>
          <span data-area="line">
            <span data-part="words">{words.the_line[it.read]}</span>
          </span>
        </p>
      )
    case 'read': {
      const last = it.glance.the_last_message
      const attend = it.glance.to_read > 0 ? 'yes' : 'no'
      return (
        <p class={its_class} data-where={where} data-state="read">
          <time data-area="meta" data-attend={attend} dateTime={last.at}>
            {when_in_a_line(last.at, props.phone)}
          </time>
          <span data-area="line" data-attend={attend}>
            <TheLastMessage glance={it.glance} />
          </span>
          {it.glance.to_read > 0 && (
            <span data-area="end">
              <TheBadge to_read={it.glance.to_read} />
            </span>
          )}
        </p>
      )
    }
  }
}
