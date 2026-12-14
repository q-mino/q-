// Bar (WEB-27, UX-R22): the head of a screen: of a screen she went into
// (the arrow, its subject); of the home (the logo, what happened with its
// count, the menu); of a conversation (the arrow, her face, her name, and
// the mark of who has the screen); a title too long, cut.

import { Badge, Bar, Corner, Face, Gesture, Logo, Logotype } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'
import { the_bond_of } from '../the_people.ts'

const words = the_gallery.samples
const system = words.the_system
const nothing = { does: 'taps', taps: () => undefined } as const

const Back = () => (
  <Gesture
    kind="quiet"
    shape="its_glyph_alone"
    label={words.back}
    glyph="arrow_left"
    does={nothing}
  />
)

export default { title: 'Design/Bar', component: Bar }

export const the_bar_of_a_screen = {
  render: () => (
    <div class="gallery-place">
      <Bar title={words.names[1]} lead={<Back />} />
    </div>
  ),
}

export const the_bar_of_the_home = {
  render: () => (
    <div class="gallery-place">
      <Bar
        title={system.cumino}
        lead={<Logo size="small" />}
        end={
          <>
            <Gesture
              kind="quiet"
              shape="its_glyph_alone"
              label={system.what_happened}
              glyph="bell"
              does={nothing}
              badge={<Badge count={2} named={system.to_read(2)} />}
            />
            <Gesture
              kind="quiet"
              shape="its_glyph_alone"
              label={system.the_menu}
              glyph="ellipsis_vertical"
              does={nothing}
            />
          </>
        }
      />
    </div>
  ),
}

export const the_bar_of_a_conversation = {
  render: () => (
    <div class="gallery-place">
      <Bar
        title={words.names[1]}
        lead={<Back />}
        face={<Face name={words.names[1]} of={the_bond_of('Bruno')} />}
        detail={system.a_line_of_the_bar}
        opens={() => undefined}
        end={<Corner label={system.whose_screen} chain={['Messaggi']} />}
      />
    </div>
  ),
}

export const a_title_too_long = {
  render: () => (
    <div class="gallery-place">
      <Bar
        title={words.a_long_name}
        lead={<Back />}
        end={
          <Gesture
            kind="quiet"
            shape="its_glyph_alone"
            label={system.the_menu}
            glyph="ellipsis_vertical"
            does={nothing}
          />
        }
      />
    </div>
  ),
}

/** The signature in place of a title: the welcome, the first screen. */
export const the_logotype_in_a_bar = {
  render: () => (
    <div class="gallery-place">
      <Bar title={system.cumino} lead={<Logo size="small" />} end={<Logotype size="small" />} />
    </div>
  ),
}
