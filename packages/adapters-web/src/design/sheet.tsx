// Sheet (WEB-27, UX-R3, UX-R24): what rises from the bottom over the
// screen, under her thumb, and holds it: a choice among a few ways (the
// two handshakes), the details of one thing (a message), a notice to read
// before a yes (what an extension asks). A `<dialog>`, modal: a tap
// outside it, Escape and Android's back close it, which it tells the
// screen, whose state it is (UI-1). In the gallery's page of many stories
// it does not hold the page (`QuestionsHoldThePage`). [Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'
import { useContext, useEffect, useRef } from 'preact/hooks'
import { QuestionsHoldThePage } from './question.tsx'

export const Sheet = (props: {
  title: string
  children?: ComponentChildren
  /** Her gestures at its bottom. */
  gestures?: ComponentChildren
  /** She closes it without a gesture of its own (a tap outside, Escape, Android's back). */
  closes: () => void
}) => {
  const the_dialog = useRef<HTMLDialogElement>(null)
  const closes = useRef(props.closes)
  closes.current = props.closes
  const holds = useContext(QuestionsHoldThePage)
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
    if (holds) dialog.showModal()
    else dialog.show()
    return () => {
      dialog.removeEventListener('cancel', cancelled)
      dialog.removeEventListener('click', tapped)
      if (dialog.open) dialog.close()
    }
  }, [])
  return (
    <dialog class="sheet" aria-label={props.title} ref={the_dialog}>
      {/* Where the focus goes when it opens (UX-R32): its title, read and not tapped, never a gesture. */}
      <h2 tabIndex={-1} autofocus>
        {props.title}
      </h2>
      {props.children}
      {props.gestures !== undefined && <div data-part="gestures">{props.gestures}</div>}
    </dialog>
  )
}
