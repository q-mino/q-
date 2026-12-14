import { useEffect, useRef } from 'preact/hooks'
import { the_words_of_the_chat as words } from '../texts/it.ts'
import { Glyph } from './glyphs.tsx'
import { the_stage_said_whole, when_in_words } from './in_words.ts'
import type { ThePhoneOfTheChat } from './the_phone.ts'
import { it_may_be_sent_again, type a_message } from './what_it_reads.ts'

// The details of a message (MSG-6, MSG-13; UX-R8; U5): what rises from the
// bottom at her tap on a bubble, the look's `sheet` (WEB-35), a `<dialog>`
// the part draws itself (GR-10). Theirs: what her node can tell of it (when
// her phone received it, the time its letter declares, whose signature,
// which mailbox). Hers: where it stands, said whole, when she wrote it and
// when her phone learned its stage; «Invia di nuovo» when it did not arrive
// (the same text, a message of its own). «Copia il testo» for both. A tap
// outside, Escape and Android's back close it. It holds the page when the
// conversation does (its slot in the top layer); in the gallery's page of
// many stories it is drawn in its frame.
// [Q, C, 14 Dec 2026] Rejected: the annotations inside the bubble (M5's:
// the bubble grew and pushed the conversation, its gesture a line of 24 px,
// UX-R8, UX-R30); «Invia di nuovo» under every message not delivered (five
// pills in a row, more ink than the messages, UX-R6).

/** Whether an element is in the top layer, under a popover shown: the conversation on the whole screen of the app. */
const in_the_top_layer = (element: Element): boolean => {
  try {
    return element.closest(':popover-open') !== null
  } catch {
    // A browser, or a test's page, that does not know the popovers: none is shown.
    return false
  }
}

export const TheDetails = (props: {
  message: a_message
  offline: boolean
  phone: ThePhoneOfTheChat
  closes: () => void
  copies: () => void
  sends_again: () => void
}) => {
  const its = words.the_details
  const message = props.message
  const whose = message.whose
  const the_dialog = useRef<HTMLDialogElement>(null)
  const closes = useRef(props.closes)
  closes.current = props.closes
  useEffect(() => {
    const dialog = the_dialog.current
    if (dialog === null) return
    const cancelled = (event: Event): void => {
      event.preventDefault()
      closes.current()
    }
    // A tap on what is under the sheet reaches the dialog itself, not what it holds.
    const tapped = (event: Event): void => {
      if (event.target === dialog) closes.current()
    }
    dialog.addEventListener('cancel', cancelled)
    dialog.addEventListener('click', tapped)
    if (in_the_top_layer(dialog)) dialog.showModal()
    else dialog.show()
    return () => {
      dialog.removeEventListener('cancel', cancelled)
      dialog.removeEventListener('click', tapped)
      if (dialog.open) dialog.close()
    }
  }, [])
  return (
    <dialog class="sheet" data-part="details" aria-label={its.title} ref={the_dialog}>
      {/* Where the focus goes when it opens: its title, read and not tapped, never a gesture. */}
      <h2 tabIndex={-1} autofocus>
        {its.title}
      </h2>
      <p data-part="quoted" data-whose={whose.whose}>
        {message.text}
      </p>
      <dl data-part="annotations">
        {whose.whose === 'theirs' ? (
          <>
            <dt>{its.received}</dt>
            <dd>{its.received_by(when_in_words(message.at, props.phone))}</dd>
            <dt>{its.declared}</dt>
            <dd>{its.declared_by(when_in_words(whose.declared_at, props.phone))}</dd>
            <dt>{its.signature}</dt>
            <dd>{its.signature_valid}</dd>
            <dt>{its.mailbox}</dt>
            <dd>{its.the_bond_s_mailbox}</dd>
            {/* The relay's time is not told until the kernel gives it (K-5): a row that read «non disponibile» on every message read as a fault (part M7). */}
          </>
        ) : (
          <>
            <dt>{its.stage}</dt>
            <dd>{the_stage_said_whole(whose.stage, props.offline)}</dd>
            <dt>{its.written}</dt>
            <dd>{when_in_words(message.at, props.phone)}</dd>
            {'at' in whose.stage && (
              <>
                <dt>{its.learned}</dt>
                <dd>{its.learned_by(when_in_words(whose.stage.at, props.phone))}</dd>
              </>
            )}
          </>
        )}
      </dl>
      <div data-part="gestures">
        {whose.whose === 'mine' && it_may_be_sent_again(whose.stage) && (
          <button
            type="button"
            class="gesture"
            data-kind="primary"
            data-shape="words"
            data-state="ready"
            data-part="send-again"
            onClick={props.sends_again}
          >
            <Glyph glyph="rotate" />
            <span data-part="words">{its.send_again}</span>
          </button>
        )}
        <button
          type="button"
          class="gesture"
          data-kind="secondary"
          data-shape="words"
          data-state="ready"
          data-part="copy"
          onClick={props.copies}
        >
          <Glyph glyph="copy" />
          <span data-part="words">{its.copy}</span>
        </button>
      </div>
    </dialog>
  )
}
