// Slot (EXT-16, WEB-30): where a part of an extension's sits at a place of
// the kernel's screens, told the place (`place`) and what it speaks of, its
// subject (`subject`: on a bond, the contact), which it hands to the part.
// In its place, a head with its label and the gesture that takes it to the
// whole screen; on a row, no head is drawn: the gesture is the row's tap
// (MSG-15). On the whole screen (Alessandro, 24 Nov 2026), the same part
// with the same subject under a bar of the kernel's, as every screen's
// (UX-R5): the arrow that gives the screen back, who it is about (her face
// and her name), and at its end the mark of who has the screen (`Corner`:
// the chain of the marks around it). The part is never drawn anew: the
// slot itself goes to the top layer (a popover), so what the part holds
// stays as it was; it is told where it is, so that it draws a line in its
// place and a screen on the whole one (K-3, part M4 of messaging). Escape
// and Android's back give the screen back, as the browser closes a
// popover. Slots nest, a mark inside a slot's part holding slots of its
// own. Whether it is on the whole screen is a state of the look, not of
// `ui` (the MVP's plan, § 6): nothing she can do or read changes.
// [Q, C, 24 Nov 2026; the bar: Q, C, 13 Dec 2026]

import { createContext, type ComponentChildren } from 'preact'
import { useSignal } from '@preact/signals'
import { useContext, useEffect, useRef } from 'preact/hooks'
import { Bar } from './bar.tsx'
import { Corner } from './corner.tsx'
import { Face } from './face.tsx'
import { Gesture } from './gesture.tsx'
import { TheMarksAround } from './mark.tsx'

/**
 * Whether a slot on the whole screen takes the page's: it does in the app;
 * in the gallery, where many stories share a page, only a story shown
 * alone (WEB-28), so that one opened covers its own frame, not the gallery.
 */
export const SlotsTakeTheScreen = createContext(true)

/** Where a slot is: in its place, or on the whole screen. */
export type WhereASlotIs = 'in_its_place' | 'on_the_whole_screen'

/** The kernel's words around a slot. */
export interface TheWordsOfASlot {
  /** The gesture that takes it to the whole screen. */
  readonly takes_the_screen: string
  /** The gesture that gives the screen back. */
  readonly gives_it_back: string
  /** What the corner is, to a screen reader. */
  readonly who_has_the_screen: string
}

/**
 * A slot to the top layer, after the slot around it on the whole screen if
 * there is one (a story opens both at once: the inner one first, it would
 * close as the outer one opens, a popover not inside the last one shown).
 */
const on_the_top_layer = (slot: HTMLElement): void => {
  const around = slot.parentElement?.closest<HTMLElement>('.slot[data-state="on_the_whole_screen"]')
  if (around !== null && around !== undefined && !around.matches(':popover-open')) {
    around.addEventListener(
      'toggle',
      () => {
        if (slot.isConnected && slot.dataset['state'] === 'on_the_whole_screen')
          on_the_top_layer(slot)
      },
      { once: true },
    )
    return
  }
  slot.showPopover()
}

export const Slot = <Subject,>(props: {
  /** The place of the kernel's screens it sits in (`a_bond`, `the_extension`). */
  place: string
  /** What it speaks of, handed to its part: the place's data. */
  subject: Subject
  /** Its label, in its extension's words. */
  label: string
  /**
   * Who or what its subject is, in the kernel's words, at the top of the
   * whole screen beside the corner (on a bond, the contact's name), so that
   * the screen an extension holds still says what it speaks of (part M5 of
   * messaging: a conversation names its contact); none, the corner alone.
   */
  about?: string
  /** What the face of its subject takes its colour from (on a bond, the bond): drawn before `about` in the bar. */
  face_of?: string | undefined
  /**
   * Her tap on who it is about, in the bar of the whole screen: what it
   * opens (the contact's card), once the slot has given the screen back.
   */
  opens_the_subject?: (() => void) | undefined
  words: TheWordsOfASlot
  /** Where it is when first drawn (a story's case); in its place, else. */
  at_first?: WhereASlotIs
  /** Its part, told its subject and where it is (a part draws a line in its place, a screen on the whole one: K-3). */
  children: (subject: Subject, where: WhereASlotIs) => ComponentChildren
}) => {
  const at = useSignal<WhereASlotIs>(props.at_first ?? 'in_its_place')
  const moves = (to: WhereASlotIs): void => {
    at.value = to
  }
  const where = at.value
  const the_slot = useRef<HTMLDivElement>(null)
  const takes = useContext(SlotsTakeTheScreen)
  const around = useContext(TheMarksAround)
  const popover = takes ? 'auto' : undefined
  // The browser gives the screen back (Escape, Android's back): the slot is in its place again.
  useEffect(() => {
    const slot = the_slot.current
    if (slot === null || popover === undefined || !('showPopover' in slot)) return
    const toggled = (event: Event): void => {
      if (event instanceof ToggleEvent && event.newState === 'closed' && slot.isConnected)
        moves('in_its_place')
    }
    slot.addEventListener('toggle', toggled)
    return () => {
      slot.removeEventListener('toggle', toggled)
    }
  }, [])
  // The top layer follows where it is; after a move of hers, the focus goes to the title of the bar on the
  // whole screen (read, with no ring: UX-R32), and back in its place to the gesture that took it there.
  const shown = useRef<boolean | undefined>(undefined)
  useEffect(() => {
    const slot = the_slot.current
    if (slot === null) return
    const whole = where === 'on_the_whole_screen'
    if (whole === shown.current) return
    if (popover !== undefined && 'showPopover' in slot) {
      if (whole) on_the_top_layer(slot)
      else if (shown.current === true) slot.hidePopover()
    }
    if (shown.current !== undefined)
      slot
        .querySelector<HTMLElement>(whole ? ':scope > .bar h1' : ':scope > [data-part] .gesture')
        ?.focus()
    shown.current = whole
  }, [where])
  const whole = where === 'on_the_whole_screen'
  const opens_the_subject = props.opens_the_subject
  return (
    <div
      class="slot"
      role="region"
      aria-label={props.label}
      data-place={props.place}
      data-state={where}
      popover={popover}
      ref={the_slot}
    >
      {/* Each keyed: the part is the same element wherever the slot is, never matched with its head (never drawn again). */}
      {whole ? (
        <Bar
          key="bar"
          title={props.about ?? props.label}
          lead={
            <Gesture
              kind="quiet"
              shape="its_glyph_alone"
              label={props.words.gives_it_back}
              glyph="arrow_left"
              does={{
                does: 'taps',
                taps: () => {
                  moves('in_its_place')
                },
              }}
            />
          }
          face={
            props.about !== undefined && props.face_of !== undefined ? (
              <Face name={props.about} of={props.face_of} />
            ) : undefined
          }
          opens={
            // Her tap on who it is about gives the screen back first: what it opens is a screen of the kernel's, under the slot.
            opens_the_subject === undefined
              ? undefined
              : () => {
                  moves('in_its_place')
                  opens_the_subject()
                }
          }
          end={<Corner label={props.words.who_has_the_screen} chain={around} />}
        />
      ) : (
        <div key="head" data-part="head">
          <span data-part="label">{props.label}</span>
          <Gesture
            kind="quiet"
            label={props.words.takes_the_screen}
            glyph="maximize_2"
            does={{
              does: 'taps',
              taps: () => {
                moves('on_the_whole_screen')
              },
            }}
          />
        </div>
      )}
      <div key="part" data-part="part">
        {props.children(props.subject, where)}
      </div>
    </div>
  )
}
