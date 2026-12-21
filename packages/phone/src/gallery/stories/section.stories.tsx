// Section (WEB-27): a part of a screen under its heading, flat: a list, a
// group of switches; beside a card, which is one object.

import { Card, Face, List, Row, Section, Switch } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'
import { the_bond_of } from '../the_people.ts'

const words = the_gallery.samples
const system = words.the_system
const nothing = () => undefined

export default { title: 'Design/Section', component: Section }

export const a_section_with_a_list = {
  render: () => (
    <Section title={system.a_section}>
      <List>
        <Row title="Messaggi" glyph="message_circle" opens={nothing} />
        <Row title="Ping pong" glyph="puzzle" opens={nothing} />
      </List>
    </Section>
  ),
}

/** A card for one object (a person), a section for what is hers to turn. */
export const a_card_and_a_section = {
  render: () => (
    <div class="gallery-column">
      <Card>
        <p class="gallery-row">
          <Face name="Bruno" of={the_bond_of('Bruno')} size="large" />
        </p>
        <h2>Bruno</h2>
        <p>{system.a_line_of_the_bar}</p>
      </Card>
      <Section title={system.a_section}>
        <Switch label={system.messages_with('Bruno')} on turns={nothing} />
        <Switch label={system.ping_pong_with('Bruno')} on={false} turns={nothing} />
      </Section>
    </div>
  ),
}
