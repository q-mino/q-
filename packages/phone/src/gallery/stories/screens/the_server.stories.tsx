// The server (UI-5; WEB-29): the relay told once, after the first face is made
// and the introduction read or skipped (UI-6;
// `phone/test/screens/the_first_face.test.tsx`).

import { TheScreens } from '@q-mino/adapters-web/screens'
import { the_public_configuration_at } from '../../../the_project.ts'
import { nothing_held } from '../../../the_node_of_a_story/index.ts'
import { AScreenStory } from '../../a_screen_story.tsx'
import { words } from './fixtures_a.ts'

export default { title: 'Screens/The server', component: TheScreens }

const the_nostr_relays = ['wss://auth.nostr1.com', 'wss://nos.lol', 'wss://relay.primal.net']

/** The story of the server, on a configuration with no Nostr relay or with the test channel's (Nostr's stage 1). */
const the_server_with = (nostr_relays: readonly string[]) => (
  <AScreenStory
    holds={{
      ...nothing_held,
      the_relay: {
        ...nothing_held.the_relay,
        nostr_relays: nostr_relays.map((address) => ({ address, met: 'answered' })),
      },
    }}
    the_relay_s_public_configuration={the_public_configuration_at(
      '0000000000000000000000000000000000000000',
    )}
    plays={async (hand) => {
      await hand.until_it_says(words.the_first_face.make_it)
      hand.types('name', 'Anna')
      await hand.until(() => hand.shown().querySelector('button:not([disabled])') !== null)
      hand.taps(words.the_first_face.make_it)
      await hand.until(() => hand.node.activities_asked().length === 1)
      hand.node.comes_to_hold((now) => ({ ...now, faces: [{ face: 'F_a', name: 'Anna' }] }))
      hand.node.ends('G1', {
        ended: 'done',
        said: { event: 'your_face_is_being_made', payload: {} },
      })
      await hand.until_it_says(words.the_introduction.skip)
      hand.taps(words.the_introduction.skip)
      await hand.until_it_says(words.the_server.go_on)
    }}
  />
)

export const what_it_carries_and_does_not_see = { render: () => the_server_with([]) }

export const with_the_nostr_relays = { render: () => the_server_with(the_nostr_relays) }
