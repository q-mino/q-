// EmptyState (WEB-27, UX-R35): the home with no contacts, Cumino's head and
// the one gesture; a place with nothing to fix, a glyph and no gesture.

import { EmptyState, Gesture } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'

const system = the_gallery.samples.the_system
const nothing = { does: 'taps', taps: () => undefined } as const

export default { title: 'Design/Empty state', component: EmptyState }

export const no_contacts_yet = {
  render: () => (
    <EmptyState
      title={system.no_contacts}
      gestures={
        <Gesture kind="primary" label={system.new_contact} glyph="user_plus" does={nothing} />
      }
    >
      {system.no_contacts_yet}
    </EmptyState>
  ),
}

export const nothing_to_fix = {
  render: () => (
    <EmptyState title={system.nothing_to_fix} picture="circle_check">
      {system.nothing_to_fix_yet}
    </EmptyState>
  ),
}
