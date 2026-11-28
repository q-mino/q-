// The theme (USR-10, WEB-32; A, 28 Nov 2026: «manca l'opzione per scegliere
// il tema. Si può mettere nel menu»): the three themes, one under the other,
// as the choices of one question (native radios: a screen reader says which
// one is chosen and how many there are); the one she chose checked, the
// phone's when she chose none. A tap chooses it, asked of her node; the app
// wears it once her node has it (`TheScreens`, `the_theme_on_the_page`).

import * as the_theme from '@q-mino/domains/ui/the_theme/_dsl.ts'
import type * as the_theme_value from '@q-mino/domains/ui/the_theme/_value.ts'
import type * as choices_value from '@q-mino/domains/user/choices/_value.ts'
import { Screen } from '../design/index.ts'
import { a_screen, what_it_is_given } from './a_screen.ts'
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
        <fieldset data-part="themes">
          <legend>{props.texts.which}</legend>
          {it.themes.map((one) => (
            <label key={one.theme} data-part="theme">
              <input
                type="radio"
                name="theme"
                value={one.theme}
                checked={one.chosen}
                onChange={() => {
                  screen.happens({ happens: 'she_chooses', theme: one.theme })
                }}
              />
              <span data-part="name">{props.texts.the_themes[one.theme].name}</span>
              <small data-part="detail">{props.texts.the_themes[one.theme].detail}</small>
            </label>
          ))}
        </fieldset>
      )}
    </Screen>
  )
}
