// The parts the screens share (UI-1, UI-3, UI-4): the course of what a
// screen asked, told; the gesture back; since part 22.2 the kernel's mark of
// an extension and the points it holds at a place (EXT-16, WEB-22); since
// the MVP's part 2 drawn with the design's components (WEB-27, WEB-29);
// since part M4 of messaging each slot holds its part (K-3), and the
// marks of a row of her contacts hold only slots, compact (MSG-15); since
// Nostr's stage 1 the flaws of the Nostr relays.

import { Flaw, Gesture, List, Mark, Notice, Row, Slot, type ANoticeKind } from '../design/index.ts'
import * as ui from '@q-mino/domains/ui/_dsl.ts'
import type * as ui_value from '@q-mino/domains/ui/_value.ts'
import type * as activities_value from '@q-mino/domains/user/activities/_value.ts'
import type { ComponentChildren } from 'preact'
import {
  in_its_words,
  the_app,
  the_word_or_its_fault,
  the_words_of_an_actions_end,
  the_words_of_an_end,
} from './the_app.ts'
import { APart } from './a_part.tsx'

/**
 * How an end is told, by its case (WEB-29): done, or done already, is
 * `done`; an answer that did not come, an end not followed, what cannot be
 * done and what the extension told are `information`, the normal outcomes
 * of a network of people (silence is one, never an error); what the app or
 * an extension could not do is a `fault`. [Q, C, 24 Nov 2026]
 */
export const the_kind_of_an_end = (how: activities_value.how_it_ended): ANoticeKind => {
  switch (how.ended) {
    case 'done':
    case 'done_already':
      return 'done'
    case 'cannot_be_done':
    case 'no_longer_followed':
    case 'the_extension_told_how_it_ended':
      return 'information'
    case 'the_extension_cannot_be_reached':
    case 'the_app_cannot_do_it':
      return 'fault'
  }
}

/** The course of what a screen asked: nothing, in progress, or how it ended, in her words. */
export const TheCourse = (props: { course: ui_value.a_course }) => {
  const app = the_app()
  switch (props.course.course) {
    case 'nothing_asked':
      return null
    case 'in_progress':
      return <Notice kind="waiting">{app.common.in_progress}</Notice>
    case 'ended':
      return (
        <Notice kind={the_kind_of_an_end(props.course.how)}>
          {the_words_of_an_end(app.common, props.course.how)}
        </Notice>
      )
  }
}

/**
 * The end of what a screen asked, told only where it must be (UX-R23): an
 * end that went well is told by the screen's new state (a name changed, a
 * switch turned), and a wait by its gesture; what did not go so stays told,
 * as `TheCourse` tells it. [Q, C, 14 Dec 2026]
 */
export const TheEndToTell = (props: { course: ui_value.a_course }) => {
  const course = props.course
  if (course.course !== 'ended') return null
  if (course.how.ended === 'done' || course.how.ended === 'done_already') return null
  return <TheCourse course={course} />
}

/** The gesture back. */
export const Back = (props: { onBack: () => void }) => {
  const app = the_app()
  return (
    <Gesture
      kind="quiet"
      shape="its_glyph_alone"
      label={app.common.back}
      glyph="arrow_left"
      does={{
        does: 'taps',
        taps: () => {
          props.onBack()
        },
      }}
    />
  )
}

/**
 * The kernel's mark of an extension (EXT-16, WEB-30): the design's `Mark`,
 * its title and its name from the extension's words; a name the app does
 * not have, drawn as a fault (WEB-22), in the title and in the chain of a
 * corner.
 */
export const TheMark = (props: { extension: string; children: ComponentChildren }) => {
  const app = the_app()
  const words = app.words(props.extension)
  const title = in_its_words(app.common, words?.name, props.extension, app.common.the_mark_of)
  return (
    <Mark name={the_word_or_its_fault(app.common, words?.name, props.extension)} title={title}>
      {props.children}
    </Mark>
  )
}

/**
 * How an action's course is told beside it: in progress, its wait in its
 * extension's words where it gives them (`waits`, UX-R20: a wait is named
 * by what it does), the kernel's else; or how it ended, in its extension's
 * words.
 */
const TheCourseOfAnAction = (props: {
  extension: string
  action: string
  course: ui_value.a_course
}) => {
  const app = the_app()
  switch (props.course.course) {
    case 'nothing_asked':
      return null
    case 'in_progress':
      return (
        <Notice kind="waiting">
          {app.words(props.extension)?.waits?.[props.action] ?? app.common.in_progress}
        </Notice>
      )
    case 'ended':
      return (
        <Notice kind={the_kind_of_an_end(props.course.how)}>
          {the_words_of_an_actions_end(app.common, app.words(props.extension), props.course.how)}
        </Notice>
      )
  }
}

/**
 * The points a mark holds at its place (UI-4, EXT-16, WEB-22, WEB-30): each
 * action, a gesture of the kind `extension` the kernel draws with the
 * extension's label, off while its activity is in progress, and how it
 * ended in the extension's words; each slot, a `Slot` told the place and
 * its subject, the place's data, holding its part (`APart`, K-3, WEB-23),
 * which she may take to the whole screen; each page, the
 * gesture that opens it, by its label. A word the extension's words lack is
 * drawn as a fault, never silently its name.
 */
export const ThePoints = (props: {
  mark: ui_value.a_mark
  /** Who the place's subject is, in the kernel's words: on a bond, the contact's name, told at the top of a slot on the whole screen. */
  about?: string
  /**
   * Her tap on who a slot on the whole screen is about, in its bar (UX-R5):
   * what it opens, once the slot has given the screen back (the contact's
   * card; on the card itself, nothing more: the card is under the slot).
   */
  opens_the_subject?: (() => void) | undefined
  /** The course of the last activity of an action. */
  course_of: (action: string) => ui_value.a_course
  taps: (action: string) => void
  opens: (page: string) => void
}) => {
  const app = the_app()
  const words = app.words(props.mark.extension)
  const told = props.mark.told
  // On a bond, the face of who the place is about takes its colour from the bond (`Face`).
  const face_of = 'bond' in told ? told.bond : undefined
  return (
    <>
      {props.mark.actions.map((action) => (
        <div key={action} data-part="action">
          <Gesture
            kind="extension"
            label={the_word_or_its_fault(app.common, words?.actions[action], action)}
            off={!ui.it_may_ask(props.course_of(action))}
            does={{
              does: 'taps',
              taps: () => {
                props.taps(action)
              },
            }}
          />
          <TheCourseOfAnAction
            extension={props.mark.extension}
            action={action}
            course={props.course_of(action)}
          />
        </div>
      ))}
      {props.mark.slots.map((slot) => (
        <Slot
          key={slot}
          place={props.mark.told.place}
          subject={props.mark.told}
          label={the_word_or_its_fault(app.common, words?.slots[slot], slot)}
          words={app.common.the_points.the_slot}
          {...(props.about === undefined ? {} : { about: props.about })}
          face_of={face_of}
          opens_the_subject={props.opens_the_subject}
        >
          {(_, where) => (
            <APart
              extension={props.mark.extension}
              point={{ point: 'slot', name: slot }}
              told={props.mark.told}
              where={where}
            />
          )}
        </Slot>
      ))}
      {props.mark.pages.length > 0 && (
        <List>
          {props.mark.pages.map((page) => (
            <Row
              key={page}
              glyph="chevron_right"
              title={in_its_words(
                app.common,
                words?.pages[page],
                page,
                app.common.the_points.opens_the_page,
              )}
              opens={() => {
                props.opens(page)
              }}
            />
          ))}
        </List>
      )}
    </>
  )
}

/**
 * The flaws of the Nostr relays (Nostr's stage 1, plan § 2.9), declared: on
 * the server's screen when the configuration has Nostr relays, on a
 * contact's when its mailbox has one. [Q, C, 12 Dec 2026]
 */
export const TheFlawsOfTheNostrRelays = () => {
  const app = the_app()
  return (
    <Flaw title={app.common.what_the_nostr_relays_do_not_guarantee} folded>
      <ul data-part="the_flaws_of_the_nostr_relays">
        {app.common.the_flaws_of_the_nostr_relays.map((flaw) => (
          <li key={flaw}>{flaw}</li>
        ))}
      </ul>
    </Flaw>
  )
}
