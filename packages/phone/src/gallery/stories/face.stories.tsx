// Face (WEB-27): the eight colours, each person her own; the sizes; a face
// she taps, in its states; a name not given.

import { Face } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'
import { the_bond_of } from '../the_people.ts'
import { InItsStates } from '../in_its_states.tsx'

const system = the_gallery.samples.the_system

export default { title: 'Design/Face', component: Face }

export const each_person_her_colour = {
  render: () => (
    <p class="gallery-row">
      {system.people.map((name) => (
        <Face key={name} name={name} of={the_bond_of(name)} />
      ))}
    </p>
  ),
}

export const the_sizes_of_a_face = {
  render: () => (
    <p class="gallery-row">
      <Face name="Bruno" of={the_bond_of('Bruno')} size="small" />
      <Face name="Bruno" of={the_bond_of('Bruno')} />
      <Face name="Bruno" of={the_bond_of('Bruno')} size="large" />
    </p>
  ),
}

export const a_face_she_taps = {
  render: () => (
    <InItsStates states={['rest', 'hover', 'pressed', 'focus']}>
      {() => (
        <Face
          name="Carla"
          of={the_bond_of('Carla')}
          opens={{ label: system.open_the_card_of('Carla'), taps: () => undefined }}
        />
      )}
    </InItsStates>
  ),
}

export const a_face_with_no_name = {
  render: () => <Face name="" of="nobody" />,
}
