// An extension's own screen (UI-5; EXT-7, EXT-16, USR-7, USR-8; stories
// 19–21 of `ui`'s README): its name, version and state; to activate it, the
// notice of what it asks, the flaws the kernel cannot fence included, and
// the manifest she was shown accepted or not; a new manifest accepted the
// same way; deactivating it. In the kernel's mark of it, its letters held
// and what happened to it, and since part 22.2 the points of its place
// (WEB-22): its actions, its slots, the pages it opens. Since the MVP's part 2
// drawn with the design's components (WEB-29).

import type * as boundary from '@q-mino/boundary'
import type * as ui_value from '@q-mino/domains/ui/_value.ts'
import * as an_extension from '@q-mino/domains/ui/an_extension/_dsl.ts'
import type * as an_extension_value from '@q-mino/domains/ui/an_extension/_value.ts'
import type * as user_value from '@q-mino/domains/user/_value.ts'
import type * as activities_value from '@q-mino/domains/user/activities/_value.ts'
import { Details, Flaw, Gesture, Notice, Screen, Sheet, Switch } from '../design/index.ts'
import { a_screen, kept, what_it_is_given } from './a_screen.ts'
import { Back, TheEndToTell, TheMark, ThePoints } from './parts.tsx'
import {
  in_its_words,
  the_app,
  the_word_or_its_fault,
  what_it_asked_now,
  type TheCommonTexts,
} from './the_app.ts'
import { TheNews, type TheNewsTexts } from './what_happened.tsx'

type the_extension_shown = Extract<an_extension_value.what_it_shows, { shows: 'the_extension' }>
type what_an_extension_asks = user_value.what_an_extension_asks
type a_place_asked = Extract<what_an_extension_asks, { asks: 'a_place_on_your_screens' }>

/** The words of an extension's own screen (provisional, A to confirm). */
export interface AnExtensionTexts {
  readonly title: string
  readonly no_such_extension: string
  readonly the_version: (version: string) => string
  readonly is: Readonly<Record<the_extension_shown['is'], string>>
  /** The gesture the screen allows, by its case. */
  readonly may: Readonly<Record<the_extension_shown['may'], string>>
  /** The switch's line, by what it would do (its state told by the switch itself). */
  readonly turned: Readonly<Record<'on' | 'off', string>>
  /** The notice's heading, with the extension's name (UX-R18): what it will be able to do. */
  readonly the_notice: (extension: string) => string
  /** Over what the kernel cannot fence, in the notice: the flaw's title. */
  readonly what_cumino_cannot_guarantee: string
  /** The title of the details, folded: the version, the leaves by their names. */
  readonly the_details: string
  /** What an extension asks, by its case (USR-7), the flaws included; the two with data below. */
  readonly what_it_asks: Readonly<
    Record<
      Exclude<what_an_extension_asks['asks'], 'to_answer_your_bonds' | 'a_place_on_your_screens'>,
      string
    >
  >
  readonly to_answer_your_bonds: (leaves: readonly string[]) => string
  /** A place on her screens, by its point: its name and its place. */
  readonly a_place_on_your_screens: Readonly<
    Record<a_place_asked['point'], (name: string, place: string) => string>
  >
  readonly accept: string
  readonly do_not_accept: string
  readonly no_news: string
  readonly the_news: TheNewsTexts
}

/** The plural of a point, as an extension's words name its labels (EXT-16). */
const the_labels_of = {
  action: 'actions',
  slot: 'slots',
  page: 'pages',
} as const satisfies Record<a_place_asked['point'], keyof boundary.the_words_of_an_extension>

/** What an extension asks, in her words: a place by its label in the extension's words, or the fault of its missing (WEB-22). */
const the_words_of_what_it_asks = (
  texts: AnExtensionTexts,
  common: TheCommonTexts,
  words: boundary.the_words_of_an_extension | undefined,
  asks: what_an_extension_asks,
): string => {
  switch (asks.asks) {
    case 'to_answer_your_bonds':
      return texts.to_answer_your_bonds(asks.leaves)
    case 'a_place_on_your_screens':
      return in_its_words(
        common,
        words?.[the_labels_of[asks.point]][asks.name],
        asks.name,
        (label) => texts.a_place_on_your_screens[asks.point](label, asks.place),
      )
    case 'to_see_the_peers_key':
    case 'to_see_the_name_of_the_bond':
    case 'to_see_the_time_they_declare':
    case 'to_send_requests_on_your_bonds':
    case 'a_storage_of_its_own':
    case 'all_that_cumino_reaches':
    case 'its_parts_act_with_no_tap':
      return texts.what_it_asks[asks.asks]
  }
}

/** What the kernel cannot fence (USR-7): told apart from what the extension asks, in the sign of a flaw (UX-R18). */
const it_is_a_flaw = (asks: what_an_extension_asks): boolean =>
  asks.asks === 'all_that_cumino_reaches' || asks.asks === 'its_parts_act_with_no_tap'

const nothing_asked: ui_value.a_course = { course: 'nothing_asked' }

/** The course of its activation or deactivation, the last she asked. */
/** The course of the last activity of an action of its mark (UI-3). */
const the_course_of_an_action = (shown: the_extension_shown, action: string): ui_value.a_course =>
  shown.courses.filter((one) => one.for.for === 'an_action' && one.for.action === action).at(-1)
    ?.course ?? nothing_asked

const the_course_of_its_state = (shown: the_extension_shown): ui_value.a_course =>
  shown.courses
    .filter((one) => one.for.for === 'activating' || one.for.for === 'deactivating')
    .at(-1)?.course ?? nothing_asked

export const AnExtension = (props: {
  texts: AnExtensionTexts
  screen: Extract<ui_value.a_screen, { screen: 'an_extension' }>
}) => {
  const app = the_app()
  const extension = kept(() => props.screen.extension)
  // Opened from the home's proposal (UX-R9), its notice is open already.
  const the_notice_at_first = kept(() =>
    props.screen.the_notice === 'open' ? ('open' as const) : ('closed' as const),
  )
  const screen = a_screen<an_extension_value.the_state, an_extension_value.what_happens>(app, {
    at_the_start: () => an_extension.at_the_start(extension, the_notice_at_first),
    after: an_extension.after,
    told_the_end: (ended) => ended,
  })
  const given = what_it_is_given(
    app,
    screen.state,
    async (state): Promise<an_extension_value.what_it_is_given> => {
      const [extensions, held_letters, happened, activities] = await Promise.all([
        app.node.the_extensions(),
        app.node.the_held_letters(),
        app.node.what_happened(),
        Promise.all(state.asked.map((one) => app.node.an_activity(one.asked.activity_id))),
      ])
      return {
        extension: extensions.find((one) => one.extension === state.extension),
        held_letters: [...held_letters],
        happened: [...happened],
        activities: activities.filter(
          (card): card is activities_value.activity_card => card !== undefined,
        ),
      }
    },
  )
  const the_manifest = () => given.value?.given.extension?.manifest
  const may = (it: the_extension_shown): void => {
    switch (it.may) {
      case 'activate':
      case 'accept_the_new_manifest':
        screen.happens({ happens: 'she_asks_to_activate_it' })
        return
      case 'deactivate':
        screen.happens({ happens: 'she_deactivates_it', asked: what_it_asked_now(app.device) })
        return
      case 'wait':
        return
    }
  }
  const accepts = (): void => {
    const manifest = the_manifest()
    if (manifest === undefined) return
    screen.happens({ happens: 'she_accepts', manifest, asked: what_it_asked_now(app.device) })
  }
  const state = screen.state.value
  const read = given.value
  const shown =
    state === undefined || read === undefined
      ? undefined
      : an_extension.what_it_shows(state, read.given)
  const manifest = the_manifest()
  const taps = (does: () => void) => ({ does: 'taps', taps: does }) as const
  const the_notice_title =
    manifest === undefined
      ? undefined
      : in_its_words(
          app.common,
          app.words(manifest.name)?.name,
          manifest.name,
          props.texts.the_notice,
        )
  return (
    <Screen
      title={
        shown?.shows === 'the_extension'
          ? the_word_or_its_fault(app.common, app.words(shown.extension)?.name, shown.extension)
          : props.texts.title
      }
      state={shown?.shows}
      back={
        <Back
          onBack={() => {
            screen.happens({ happens: 'she_goes_back' })
          }}
        />
      }
    >
      {shown?.shows === 'no_such_extension' && (
        <Notice kind="information">{props.texts.no_such_extension}</Notice>
      )}
      {shown?.shows === 'the_extension' && (
        <>
          <div data-part="the-extension">
            {app.words(shown.extension)?.what_it_is_for !== undefined && (
              <p data-part="what-it-is-for">{app.words(shown.extension)?.what_it_is_for}</p>
            )}
            <div data-part="may" data-state={shown.may}>
              {shown.may === 'accept_the_new_manifest' ? (
                <>
                  <p data-part="the-state" data-state={shown.is}>
                    {props.texts.is[shown.is]}
                  </p>
                  <Gesture
                    kind="primary"
                    label={props.texts.may[shown.may]}
                    does={taps(() => {
                      may(shown)
                    })}
                  />
                </>
              ) : (
                <Switch
                  label={props.texts.is[shown.is]}
                  detail={
                    shown.may === 'wait'
                      ? props.texts.may.wait
                      : props.texts.turned[shown.is === 'active' ? 'off' : 'on']
                  }
                  on={shown.is === 'active'}
                  turns={() => {
                    may(shown)
                  }}
                />
              )}
            </div>
            <TheEndToTell course={the_course_of_its_state(shown)} />
            <Details title={props.texts.the_details}>
              <p data-part="the-version">{props.texts.the_version(shown.version)}</p>
            </Details>
          </div>
          {shown.the_notice !== undefined && (
            <Sheet
              title={the_notice_title ?? props.texts.title}
              closes={() => {
                screen.happens({ happens: 'she_does_not_accept' })
              }}
              gestures={
                <>
                  <Gesture kind="primary" label={props.texts.accept} does={taps(accepts)} />
                  <Gesture
                    kind="quiet"
                    label={props.texts.do_not_accept}
                    does={taps(() => {
                      screen.happens({ happens: 'she_does_not_accept' })
                    })}
                  />
                </>
              }
            >
              <ul data-part="what-it-asks">
                {shown.the_notice
                  .filter((asks) => !it_is_a_flaw(asks))
                  .map((asks, index) => (
                    <li key={index}>
                      {the_words_of_what_it_asks(
                        props.texts,
                        app.common,
                        app.words(shown.extension),
                        asks,
                      )}
                    </li>
                  ))}
              </ul>
              {shown.the_notice.some(it_is_a_flaw) && (
                <Flaw title={props.texts.what_cumino_cannot_guarantee}>
                  <ul data-part="the-flaws">
                    {shown.the_notice.filter(it_is_a_flaw).map((asks, index) => (
                      <li key={index}>
                        {the_words_of_what_it_asks(
                          props.texts,
                          app.common,
                          app.words(shown.extension),
                          asks,
                        )}
                      </li>
                    ))}
                  </ul>
                </Flaw>
              )}
            </Sheet>
          )}
          <TheMark extension={shown.extension}>
            {shown.mark.points !== undefined && (
              <ThePointsOfItsMark
                shown={shown}
                points={shown.mark.points}
                happens={screen.happens}
              />
            )}
            {shown.mark.held_letters.length + shown.mark.happened.length > 0 ? (
              <TheNews
                texts={props.texts.the_news}
                held_letters={shown.mark.held_letters}
                happened={shown.mark.happened}
                sends_again={(held) => {
                  screen.happens({
                    happens: 'she_sends_a_letter_again',
                    held,
                    asked: what_it_asked_now(app.device),
                  })
                }}
                puts_aside={(held, because) => {
                  screen.happens({
                    happens: 'she_puts_a_letter_aside',
                    held,
                    because,
                    asked: what_it_asked_now(app.device),
                  })
                }}
              />
            ) : (
              shown.mark.points === undefined && <p>{props.texts.no_news}</p>
            )}
          </TheMark>
        </>
      )}
    </Screen>
  )
}

/** The points of its mark on its own screen, and her gestures on them. */
const ThePointsOfItsMark = (props: {
  shown: the_extension_shown
  points: ui_value.a_mark
  happens: (what: an_extension_value.what_happens) => void
}) => {
  const app = the_app()
  return (
    <ThePoints
      mark={props.points}
      course_of={(action) => the_course_of_an_action(props.shown, action)}
      taps={(action) => {
        props.happens({
          happens: 'she_taps_an_action',
          mark: props.points,
          action,
          asked: what_it_asked_now(app.device),
        })
      }}
      opens={(page) => {
        props.happens({ happens: 'she_opens_a_page', mark: props.points, page })
      }}
    />
  )
}
