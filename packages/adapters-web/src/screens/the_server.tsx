// The server (UI-5; 1c of the notes on screens): informative, no choice. The
// relay of the configuration her letters go through, what it declares, what
// it sees and what it does not; shown once after her first face, read again
// from the menu; she goes on, to the start. Since the MVP's part 2 drawn with the
// design's components (WEB-29). Since step 24's part 3, a link to the relay's
// public configuration, when the composition root gives it (REL-8). Since
// Nostr's stage 1, the Nostr relays of the configuration and their flaws.

import * as the_server from '@q-mino/domains/ui/the_server/_dsl.ts'
import type * as the_server_value from '@q-mino/domains/ui/the_server/_value.ts'
import { Details, Flaw, Gesture, Screen } from '../design/index.ts'
import { a_screen, what_it_is_given } from './a_screen.ts'
import { the_app } from './the_app.ts'
import { TheFlawsOfTheNostrRelays } from './parts.tsx'

/** The words of the server's screen (Alessandro, 22 Nov 2026). */
export interface TheServerTexts {
  readonly title: string
  /** Her letters go through a server, and what it says it is. */
  readonly it_carries_your_letters: string
  /** The title of the details, folded: the machine's words (UX-R27). */
  readonly the_details: string
  /** In the details: the server's address. */
  readonly its_address: (address: string) => string
  readonly it_sees: string
  readonly it_does_not_see: string
  /** What a relay declares, Cumino tells: it cannot verify it. */
  readonly it_is_told_not_guaranteed: string
  /** The link to what its operator declares of it, when the app knows it (REL-8). */
  readonly its_public_configuration: string
  /** The Nostr relays of the configuration, by their addresses (Nostr's stage 1): run by others, declared by the bonds made since. */
  readonly the_nostr_relays: (addresses: readonly string[]) => string
  /** The link to what the project declares of the Nostr relays (`docs/relay.md`, § The Nostr relays), when the app knows it. */
  readonly what_the_nostr_relays_are: string
  readonly go_on: string
}

export const TheServer = (props: {
  texts: TheServerTexts
  /** The address of the relay's public configuration (REL-8); none, no link. */
  its_public_configuration?: string | undefined
}) => {
  const app = the_app()
  const screen = a_screen<the_server_value.the_state, the_server_value.what_happens>(app, {
    at_the_start: the_server.at_the_start,
    after: the_server.after,
  })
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
  const state = screen.state.value
  const read = given.value
  const it =
    state === undefined || read === undefined
      ? undefined
      : the_server.what_it_shows(state, read.given)
  const taps = (does: () => void) => ({ does: 'taps', taps: does }) as const
  return (
    <Screen
      title={props.texts.title}
      gestures={
        it !== undefined && (
          <Gesture
            kind="primary"
            label={props.texts.go_on}
            does={taps(() => {
              screen.happens({ happens: 'she_goes_on' })
            })}
          />
        )
      }
    >
      {it !== undefined && (
        <TheServerTold
          texts={props.texts}
          it={it}
          its_public_configuration={props.its_public_configuration}
        />
      )}
    </Screen>
  )
}

/**
 * The server, told (UI-5, UX-R10): what it does and what it sees, in three
 * sentences; that Cumino tells it and cannot verify it, the flaw; and, one
 * level down, the machine's words: its address, its public configuration,
 * the Nostr relays and their flaws. Drawn on the server's screen, once
 * after the introduction, and on the information's, where it stays.
 */
export const TheServerTold = (props: {
  texts: TheServerTexts
  it: the_server_value.what_it_shows
  its_public_configuration: string | undefined
}) => {
  const app = the_app()
  const it = props.it
  return (
    <div data-part="the-server">
      <p>{props.texts.it_carries_your_letters}</p>
      <p>{props.texts.it_sees}</p>
      <p>{props.texts.it_does_not_see}</p>
      <Flaw title={app.common.what_it_does_not_guarantee}>
        {props.texts.it_is_told_not_guaranteed}
      </Flaw>
      <Details title={props.texts.the_details}>
        <p data-part="the-relay">{props.texts.its_address(it.relay)}</p>
        {props.its_public_configuration !== undefined && (
          <p>
            <a href={props.its_public_configuration}>{props.texts.its_public_configuration}</a>
          </p>
        )}
        {it.nostr_relays.are === 'these' && (
          <>
            <p data-part="the_nostr_relays">
              {props.texts.the_nostr_relays(it.nostr_relays.addresses)}
            </p>
            {props.its_public_configuration !== undefined && (
              <p>
                <a href={`${props.its_public_configuration}#the-nostr-relays`}>
                  {props.texts.what_the_nostr_relays_are}
                </a>
              </p>
            )}
            <TheFlawsOfTheNostrRelays />
          </>
        )}
      </Details>
    </div>
  )
}
