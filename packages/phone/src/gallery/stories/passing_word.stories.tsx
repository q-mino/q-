// PassingWord (WEB-27, UX-R23): a word that passes, at the bottom over the screen.

import { PassingWord } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'

const system = the_gallery.samples.the_system

export default { title: 'Design/Passing word', component: PassingWord }

export const a_word_that_passes = {
  render: () => (
    <PassingWord glyph="check" lasts="until_it_is_told" ends={() => undefined}>
      {system.name_changed}
    </PassingWord>
  ),
}
