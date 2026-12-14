// Sheet (WEB-27, UX-R3): a choice among a few ways (a new contact: the two
// handshakes); the details of one thing (a message), with its gestures.

import { Gesture, List, Row, Sheet } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'

const system = the_gallery.samples.the_system
const nothing = () => undefined
const taps = { does: 'taps', taps: nothing } as const

export default { title: 'Design/Sheet', component: Sheet }

export const a_choice_among_a_few_ways = {
  render: () => (
    <Sheet title={system.new_contact} closes={nothing}>
      <List>
        <Row
          title={system.the_ways[0].title}
          detail={system.the_ways[0].detail}
          glyph="handshake"
          opens={nothing}
        />
        <Row
          title={system.the_ways[1].title}
          detail={system.the_ways[1].detail}
          glyph="link"
          opens={nothing}
        />
      </List>
    </Sheet>
  ),
}

export const the_details_of_one_thing = {
  render: () => (
    <Sheet
      title={system.the_details_of_a_message}
      closes={nothing}
      gestures={
        <>
          <Gesture kind="primary" label={system.send_again} glyph="refresh_cw" does={taps} />
          <Gesture kind="secondary" label={system.copy} glyph="copy" does={taps} />
        </>
      }
    >
      <List>
        {system.the_annotations.map(([what, how]) => (
          <Row key={what} title={what} detail={how} />
        ))}
      </List>
    </Sheet>
  ),
}
