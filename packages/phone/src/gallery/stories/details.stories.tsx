// Details (WEB-27): folded, open; the machine's words one level down.

import { Details } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'

const system = the_gallery.samples.the_system

export default { title: 'Design/Details', component: Details }

export const folded = {
  render: () => <Details title={system.details}>{system.the_details}</Details>,
}

export const open = {
  render: () => (
    <Details title={system.details} open>
      {system.the_details}
    </Details>
  ),
}
