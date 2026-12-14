// The theme (USR-10, WEB-32; A, 28 Nov 2026: «manca l'opzione per scegliere
// il tema. Si può mettere nel menu»): the three themes, one under the other,
// as the choices of one question (native radios: a screen reader says which
// one is chosen and how many there are); the one she chose checked, the
// phone's when she chose none. A tap chooses it, asked of her node; the app
// wears it once her node has it (`TheScreens`, `the_theme_on_the_page`).

import * as the_theme from '@q-mino/domains/ui/the_theme/_dsl.ts'
import type * as the_theme_value from '@q-mino/domains/ui/the_theme/_value.ts'
import type * as choices_value from '@q-mino/domains/user/choices/_value.ts'
import { signal } from '@preact/signals'
import { Choices, Screen } from '../design/index.ts'
import { the_sizes_of_the_text, type ASizeOfTheText } from '../theme/index.ts'
import { a_screen, kept, what_it_is_given } from './a_screen.ts'
import { Back } from './parts.tsx'
import { the_app } from './the_app.ts'

/** The words of the theme's screen [Q, C, provisional: A to confirm]. */
export interface TheThemeTexts {
  readonly title: string
  /** The question the three themes answer. */
  readonly which: string
  /** Each theme, its name and what it is. */
  readonly the_themes: Readonly<
    Record<choices_value.a_theme, { readonly name: string; readonly detail: string }>
  >
  /** The question the sizes of the text answer (WEB-34, UX-R29). */
  readonly which_size: string
  /** Each size of the text, its name. */
  readonly the_sizes: Readonly<Record<ASizeOfTheText, string>>
  /** A sentence drawn under the sizes, in the size chosen: what she will read like. */
  readonly a_sample: string
}

export const TheTheme = (props: { texts: TheThemeTexts }) => {
  const app = the_app()
  const screen = a_screen<the_theme_value.the_state, the_theme_value.what_happens>(app, {
    at_the_start: the_theme.at_the_start,
    after: the_theme.after,
  })
  const given = what_it_is_given(
    app,
    screen.state,
    async (): Promise<the_theme_value.what_it_is_given> => {
      const chosen = await app.node.the_theme()
      return chosen === undefined ? {} : { chosen }
    },
  )
  // The size of the text is the page's (WEB-34): read from it once, chosen on it, drawn from what was chosen.
  const the_size = kept(() =>
    signal<ASizeOfTheText>(app.device.the_size_of_the_text?.reads() ?? 'as_it_is'),
  )
  const state = screen.state.value
  const read = given.value
  const it =
    state === undefined || read === undefined
      ? undefined
      : the_theme.what_it_shows(state, read.given)
  return (
    <Screen
      title={props.texts.title}
      state={it?.themes.find((one) => one.chosen)?.theme}
      back={
        <Back
          onBack={() => {
            screen.happens({ happens: 'she_goes_back' })
          }}
        />
      }
    >
      {it !== undefined && (
        <Choices
          question={props.texts.which}
          name="theme"
          answers={it.themes.map((one) => ({
            answer: one.theme,
            name: props.texts.the_themes[one.theme].name,
            detail: props.texts.the_themes[one.theme].detail,
          }))}
          chosen={it.themes.find((one) => one.chosen)?.theme}
          chooses={(theme) => {
            screen.happens({ happens: 'she_chooses', theme })
          }}
        />
      )}
      {it !== undefined && app.device.the_size_of_the_text !== undefined && (
        <div data-part="the-size-of-the-text" data-state={the_size.value}>
          <Choices
            question={props.texts.which_size}
            name="text-size"
            answers={the_sizes_of_the_text.map((size) => ({
              answer: size,
              name: props.texts.the_sizes[size],
            }))}
            chosen={the_size.value}
            chooses={(size) => {
              app.device.the_size_of_the_text?.chooses(size)
              the_size.value = size
            }}
          />
          <p data-part="a-sample">{props.texts.a_sample}</p>
        </div>
      )}
    </Screen>
  )
}
