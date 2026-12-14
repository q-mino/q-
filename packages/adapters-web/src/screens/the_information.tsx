// The information (UX-R11, UI-5): what the app's frame told over and under
// every screen, in a place of its own, read from the home's menu: the
// release she runs (its name, its code, the mark of a test release); what
// the browser does with the data on the phone (WEB-11), with what she can
// do about it; the server her letters go through, as its own screen tells
// it. Informative, no choice. [Q, C, 14 Dec 2026]

import * as the_information from '@q-mino/domains/ui/the_information/_dsl.ts'
import type * as the_information_value from '@q-mino/domains/ui/the_information/_value.ts'
import * as the_server from '@q-mino/domains/ui/the_server/_dsl.ts'
import type * as the_server_value from '@q-mino/domains/ui/the_server/_value.ts'
import { Flaw, Screen, Section, Signature } from '../design/index.ts'
import { a_screen, what_it_is_given } from './a_screen.ts'
import { Back } from './parts.tsx'
import { the_app, type TheInformationGiven } from './the_app.ts'
import { TheServerTold, type TheServerTexts } from './the_server.tsx'

/** The words of the information's screen [Q, C, provisional: A to confirm]. */
export interface TheInformationTexts {
  readonly title: string
  /** The app's name, said by its signature. */
  readonly cumino: string
  /** The mark of a test release. */
  readonly a_test_release: string
  readonly the_release: string
  readonly the_version: (version: string) => string
  /** The code of the release: the words before its commit, and when it was committed, told in her zone. */
  readonly the_code: string
  readonly committed_on: (at: string, time_zone: string) => string
  /** The data on the phone: its title, what the browser does with them by its case, and what she can do. */
  readonly the_data: string
  readonly the_storage: Readonly<Record<TheInformationGiven['storage'], string>>
  readonly what_she_can_do: string
  readonly the_server: string
}

export const TheInformation = (props: {
  texts: TheInformationTexts
  the_servers: TheServerTexts
  /** The address of the relay's public configuration (REL-8); none, no link. */
  its_public_configuration?: string | undefined
}) => {
  const app = the_app()
  const screen = a_screen<the_information_value.the_state, the_information_value.what_happens>(
    app,
    { at_the_start: the_information.at_the_start, after: the_information.after },
  )
  const given = what_it_is_given(
    app,
    screen.state,
    async (): Promise<the_server_value.what_it_is_given> => {
      const relays = await app.node.the_relay()
      return {
        relay: relays.address,
        nostr_relays: relays.nostr_relays.map((each) => each.address),
      }
    },
  )
  const read = given.value
  const told = app.the_information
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
      <div data-part="the-signature">
        <Signature size="medium" named={props.texts.cumino} />
        {told?.release.on_the_test_channel === true && (
          <p data-part="channel">{props.texts.a_test_release}</p>
        )}
      </div>
      {told !== undefined && (
        <Section title={props.texts.the_release}>
          <p data-part="the-version">{props.texts.the_version(told.release.version)}</p>
          <p data-part="the-code">
            {props.texts.the_code}{' '}
            <a href={told.release.the_code}>{told.release.commit.slice(0, 7)}</a>
            {told.release.committed_at !== undefined && (
              <>
                {' '}
                {props.texts.committed_on(told.release.committed_at, app.device.clock.time_zone)}
              </>
            )}
          </p>
        </Section>
      )}
      {told !== undefined && (
        <Section title={props.texts.the_data}>
          <div data-part="the-storage" data-state={told.storage}>
            {told.storage === 'persistent' ? (
              <p>{props.texts.the_storage.persistent}</p>
            ) : (
              <Flaw title={app.common.what_it_does_not_guarantee}>
                {props.texts.the_storage[told.storage]} {props.texts.what_she_can_do}
              </Flaw>
            )}
          </div>
        </Section>
      )}
      {read !== undefined && (
        <Section title={props.texts.the_server}>
          <TheServerTold
            texts={props.the_servers}
            it={the_server.what_it_shows({}, read.given)}
            its_public_configuration={props.its_public_configuration}
          />
        </Section>
      )}
    </Screen>
  )
}
