// The settings (USR-10, WEB-32, WEB-34): opened from the menu, the phone's theme chosen while
// she chose none; Lavagna, chosen; the size of the text where the page offers it
// (`phone/test/screens/the_theme.test.tsx`).
// The gallery's frames keep their own theme (WEB-28): the story shows the
// screen, not the page wearing it.

import { TheScreens } from '@q-mino/adapters-web/screens'
import { texts } from '../../../texts/index.ts'
import { AScreenStory, type TheStorysHand } from '../../a_screen_story.tsx'
import type { WhatTheNodeHolds } from '../../../the_node_of_a_story/index.ts'

const words = texts.screens

/** Anna, her face F_a, the face she acts as. */
const anna: Partial<WhatTheNodeHolds> = {
  faces: [{ face: 'F_a', name: 'Anna' }],
  the_active_face: 'F_a',
}

/** From her contacts, the menu, then the theme. */
const opens_the_theme = async (hand: TheStorysHand): Promise<void> => {
  await hand.until_it_says(words.my_contacts.none_yet.title)
  hand.taps(words.my_contacts.the_menu)
  await hand.until(() => hand.shown().querySelector('nav') !== null)
  hand.taps(words.my_contacts.the_entries.the_theme)
  await hand.until_it_says(words.the_theme.which)
}

export default { title: 'Screens/The theme', component: TheScreens }

export const like_the_phone = {
  render: () => <AScreenStory holds={anna} plays={opens_the_theme} />,
}

export const lavagna_chosen = {
  render: () => <AScreenStory holds={{ ...anna, the_theme: 'lavagna' }} plays={opens_the_theme} />,
}

/** The settings, the size of the text offered: as it is. */
export const the_size_of_the_text_offered = {
  render: () => (
    <AScreenStory holds={anna} the_size_of_the_text="as_it_is" plays={opens_the_theme} />
  ),
}

/** The size of the text she chose last time: «Molto grande», its sample drawn at the page's size. */
export const the_text_at_the_larger_size = {
  render: () => <AScreenStory holds={anna} the_size_of_the_text="larger" plays={opens_the_theme} />,
}

/** She chooses «Grande»: the page is told, the choice checked. */
export const choosing_the_large_size = {
  render: () => (
    <AScreenStory
      holds={anna}
      the_size_of_the_text="as_it_is"
      plays={async (hand) => {
        await opens_the_theme(hand)
        hand.chooses(words.the_theme.the_sizes.large)
        await hand.until(
          () =>
            hand
              .shown()
              .querySelector('[data-part="the-size-of-the-text"]')
              ?.getAttribute('data-state') === 'large',
        )
      }}
    />
  ),
}
