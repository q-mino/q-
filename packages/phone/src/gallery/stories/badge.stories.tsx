// Badge (WEB-27): a count to attend to, small and large; quiet; a fault's; a dot.

import { Badge } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'

const system = the_gallery.samples.the_system

export default { title: 'Design/Badge', component: Badge }

export const the_badges = {
  render: () => (
    <p class="gallery-row">
      <Badge count={2} named={system.to_read(2)} />
      <Badge count={12} named={system.to_read(12)} />
      <Badge count={120} named={system.to_read(120)} />
      <Badge count={3} named={system.to_read(3)} kind="quiet" />
      <Badge count={1} named={system.to_read(1)} kind="fault" />
      <Badge named={system.to_read(1)} />
    </p>
  ),
}
