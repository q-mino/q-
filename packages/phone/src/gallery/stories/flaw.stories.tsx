// Flaw (WEB-27): a flaw declared, whole; folded, its words at her tap.

import { Flaw } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'

const words = the_gallery.samples

export default { title: 'Design/Flaw', component: Flaw }

export const a_flaw_declared = {
  render: () => <Flaw title={words.a_flaw_title}>{words.the_storage}</Flaw>,
}

export const a_flaw_folded = {
  render: () => (
    <Flaw title={words.a_flaw_title} folded>
      {words.the_storage}
    </Flaw>
  ),
}
