// The extensions installed (UI-5; EXT-7, EXT-10): each by its name, with its
// version and whether it is active, not active, or waiting for her to
// accept a new manifest; each opens its own screen. Since the MVP's part 2 drawn
// with the design's components (WEB-29).

import * as the_extensions from '@q-mino/domains/ui/the_extensions/_dsl.ts'
import type * as the_extensions_value from '@q-mino/domains/ui/the_extensions/_value.ts'
import { EmptyState, List, Row, Screen } from '../design/index.ts'
import { a_screen, what_it_is_given } from './a_screen.ts'
import { Back } from './parts.tsx'
import { the_app, the_word_or_its_fault } from './the_app.ts'

/** The words of the extensions installed (provisional, A to confirm). */
export interface TheExtensionsTexts {
  readonly title: string
  readonly none: string
  /** Its state, by its case. */
  readonly is: Readonly<Record<the_extensions_value.an_extension_in_the_list['is'], string>>
}

export const TheExtensions = (props: { texts: TheExtensionsTexts }) => {
  const app = the_app()
  const screen = a_screen<the_extensions_value.the_state, the_extensions_value.what_happens>(app, {
    at_the_start: the_extensions.at_the_start,
    after: the_extensions.after,
  })
  const given = what_it_is_given(app, screen.state, () => app.node.the_extensions())
  const state = screen.state.value
  const read = given.value
  const it =
    state === undefined || read === undefined
      ? undefined
      : the_extensions.what_it_shows(state, read.given)
  return (
    <Screen
      title={props.texts.title}
      back={
        <Back
          onBack={() => {
            screen.happens({ happens: 'she_goes_back' })
          }}
        />
      }
    >
      {it !== undefined &&
        (it.extensions.length > 0 ? (
          <List label={props.texts.title}>
            {it.extensions.map((one) => (
              <Row
                key={one.extension}
                glyph="puzzle"
                title={the_word_or_its_fault(
                  app.common,
                  app.words(one.extension)?.name,
                  one.extension,
                )}
                detail={
                  <>
                    {app.words(one.extension)?.what_it_is_for !== undefined && (
                      <span>{app.words(one.extension)?.what_it_is_for}</span>
                    )}
                    <span data-part="the-extension" data-state={one.is}>
                      {props.texts.is[one.is]}
                    </span>
                  </>
                }
                opens={() => {
                  screen.happens({
                    happens: 'she_opens_an_extension',
                    extension: one.extension,
                  })
                }}
              />
            ))}
          </List>
        ) : (
          <EmptyState title={props.texts.none} picture="puzzle" />
        ))}
    </Screen>
  )
}
