// Switch (WEB-27): off, on, with a detail, inert; in its states.

import { Switch } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'
import { InItsStates } from '../in_its_states.tsx'

const system = the_gallery.samples.the_system
const nothing = () => undefined

export default { title: 'Design/Switch', component: Switch }

export const the_switches = {
  render: () => (
    <div class="gallery-column">
      <Switch label={system.ping_pong_with('Bruno')} on={false} turns={nothing} />
      <Switch
        label={system.messages_with('Bruno')}
        detail={system.you_can_write_to_each_other}
        on
        turns={nothing}
      />
      <Switch label={system.messages_with('Carla')} on inert turns={nothing} />
    </div>
  ),
}

export const a_switch_in_its_states = {
  render: () => (
    <InItsStates states={['rest', 'hover', 'pressed', 'focus']}>
      {() => <Switch label={system.messages_with('Bruno')} on turns={nothing} />}
    </InItsStates>
  ),
}
