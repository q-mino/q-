// The theme (USR-10, WEB-32): opened from the menu, the phone's chosen while
// she chose none; and Lavagna, chosen (`phone/test/screens/the_theme.test.tsx`).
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
  await hand.until_it_says(words.my_contacts.none_yet)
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
