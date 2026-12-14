// Screen (WEB-27): its areas, filled by the other components; with the
// strip over it; with a bar of its own and the floating gesture, as a
// screen that is a list (the home).

import {
  Bar,
  Face,
  Field,
  Flaw,
  Gesture,
  List,
  Logo,
  Notice,
  PersonRow,
  Row,
  Screen,
  Strip,
} from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'
import { the_bond_of } from '../the_people.ts'

const words = the_gallery.samples
const nothing = () => undefined
const taps = { does: 'taps', taps: nothing } as const

export default { title: 'Design/Screen', component: Screen }

export const a_screen_of_contacts = {
  render: () => (
    <Screen
      title={words.contacts}
      gestures={<Gesture kind="primary" label={words.make_it} glyph="plus" does={taps} />}
    >
      <List label={words.contacts}>
        {words.names.map((name) => (
          <Row key={name} title={name} glyph="user" detail={words.a_handshake} opens={nothing} />
        ))}
      </List>
      <Flaw title={words.a_flaw_title}>{words.the_storage}</Flaw>
    </Screen>
  ),
}

export const a_screen_with_the_strip = {
  render: () => (
    <Screen
      title={words.rename_it}
      strip={<Strip glyph="wifi_off">{words.no_network}</Strip>}
      back={
        <Gesture
          kind="quiet"
          shape="its_glyph_alone"
          label={words.back}
          glyph="arrow_left"
          does={taps}
        />
      }
      gestures={
        <>
          <Gesture kind="primary" label={words.give_the_name} does={{ does: 'submits' }} />
          <Gesture kind="secondary" label={words.stop_renaming} does={taps} />
        </>
      }
    >
      <Field
        label={words.the_name}
        name="name"
        holds={{ holds: 'the_screens', value: 'Bruno', types: nothing }}
      />
      <Notice kind="waiting">{words.waiting}</Notice>
    </Screen>
  ),
}

/** A screen that is a list of people: the home's bar, the rows to its edges, the first gesture floating. */
export const a_screen_with_the_floating_gesture = {
  render: () => (
    <Screen
      title={words.the_system.cumino}
      bar={
        <Bar
          title={words.the_system.cumino}
          lead={<Logo size="small" />}
          end={
            <Gesture
              kind="quiet"
              shape="its_glyph_alone"
              label={words.the_system.the_menu}
              glyph="ellipsis_vertical"
              does={taps}
            />
          }
        />
      }
      floating={
        <Gesture
          kind="floating"
          label={words.the_system.new_contact}
          glyph="user_plus"
          does={taps}
        />
      }
    >
      <List label={words.contacts} kind="to_the_edges">
        {words.the_system.people.map((name) => (
          <PersonRow
            key={name}
            name={name}
            face={<Face name={name} of={the_bond_of(name)} />}
            opens={nothing}
          />
        ))}
      </List>
    </Screen>
  ),
}
