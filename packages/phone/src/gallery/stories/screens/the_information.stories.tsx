// The information (UX-R11, UI-5; WEB-29): the release she runs, the data on the phone and the
// server, read from the menu of her contacts (`phone/test/screens/the_information.test.tsx`).

import { TheScreens, type TheInformationGiven } from '@q-mino/adapters-web/screens'
import { texts } from '../../../texts/index.ts'
import type { WhatTheNodeHolds } from '../../../the_node_of_a_story/index.ts'
import { AScreenStory, type TheStorysHand } from '../../a_screen_story.tsx'

const words = texts.screens

/** Anna, her face F_a, the face she acts as. */
const anna: Partial<WhatTheNodeHolds> = {
  faces: [{ face: 'F_a', name: 'Anna' }],
  the_active_face: 'F_a',
}

/** A test release, as the composition root tells one: its storage as the story says. */
const a_test_release = (storage: TheInformationGiven['storage']): TheInformationGiven => ({
  release: {
    version: '0.1.0-test.4',
    commit: 'abcdef0123456789abcdef0123456789abcdef01',
    committed_at: '2026-12-14T09:00:00.000Z',
    the_code: 'https://github.com/q-mino/q-/commit/abcdef0123456789abcdef0123456789abcdef01',
    on_the_test_channel: true,
  },
  storage,
})

/** From her contacts, the menu, then the information, once its server is told. */
const opens_the_information = async (hand: TheStorysHand): Promise<void> => {
  await hand.until_it_says(words.my_contacts.none_yet.title)
  hand.taps(words.my_contacts.the_menu)
  await hand.until(() => hand.shown().querySelector('nav') !== null)
  hand.taps(words.my_contacts.the_entries.the_information)
  await hand.until(() => hand.shown().querySelector('[data-part="the-server"]') !== null)
}

export default { title: 'Screens/The information', component: TheScreens }

/** A test release, the browser keeps the data. */
export const a_test_release_with_the_data_kept = {
  render: () => (
    <AScreenStory
      holds={anna}
      the_information={a_test_release('persistent')}
      plays={opens_the_information}
    />
  ),
}

/** The browser may clear the data: told as a flaw, with what she can do. */
export const the_data_the_browser_may_clear = {
  render: () => (
    <AScreenStory
      holds={anna}
      the_information={a_test_release('best_effort')}
      plays={opens_the_information}
    />
  ),
}

export const the_data_the_browser_does_not_say = {
  render: () => (
    <AScreenStory
      holds={anna}
      the_information={a_test_release('not_told')}
      plays={opens_the_information}
    />
  ),
}

/** A frame that gives nothing: the server only. */
export const the_server_only = {
  render: () => <AScreenStory holds={anna} plays={opens_the_information} />,
}
