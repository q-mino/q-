// The colours (WEB-26, WEB-34): every colour by its role, in Roano and in
// Lavagna, each pair of an ink and its ground with the contrast measured
// where it is drawn (`APairMeasured`): 4.5:1 a text, 3:1 a graphic or an
// edge, as `pnpm contrast` proves them.

import { the_colours_of_a_face } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'
import { APairMeasured } from '../a_pair_measured.tsx'

const what = the_gallery.samples.the_system.what_it_is_for

export default { title: 'Foundations/Colour', component: undefined }

const the_papers = ['paper', 'paper-raised', 'paper-sunken', 'paper-floating'] as const

export const the_grounds_and_the_inks = {
  render: () => (
    <ul class="gallery-tokens">
      {the_papers.map((ground) => (
        <APairMeasured key={ground} ground={ground} />
      ))}
      {the_papers.flatMap((ground) =>
        (['ink', 'ink-soft', 'ink-faint'] as const).map((ink) => (
          <APairMeasured key={`${ink}-${ground}`} ink={ink} ground={ground} at_least={4.5} />
        )),
      )}
      {(['paper', 'paper-raised', 'paper-floating'] as const).map((ground) => (
        <APairMeasured key={ground} ink="roan-edge" ground={ground} at_least={3}>
          {what.an_edge}
        </APairMeasured>
      ))}
      <APairMeasured ink="roan-line" ground="paper">
        {what.a_line}
      </APairMeasured>
      <APairMeasured ink="focus" ground="paper" at_least={3}>
        {what.the_ring}
      </APairMeasured>
    </ul>
  ),
}

export const cumin_the_one_accent = {
  render: () => (
    <ul class="gallery-tokens">
      <APairMeasured ink="on-cumin" ground="cumin" at_least={4.5}>
        {what.on_cumin}
      </APairMeasured>
      <APairMeasured ink="cumin" ground="paper" at_least={3}>
        {what.cumin_on_the_page}
      </APairMeasured>
      <APairMeasured ink="cumin" ground="paper-raised" at_least={3}>
        {what.cumin_on_raised_paper}
      </APairMeasured>
      {the_papers.map((ground) => (
        <APairMeasured key={ground} ink="cumin-ink" ground={ground} at_least={4.5}>
          {what.cumin_as_ink}
        </APairMeasured>
      ))}
      <APairMeasured ink="ink" ground="cumin-tint" at_least={4.5}>
        {what.her_bubble}
      </APairMeasured>
      <APairMeasured ink="ink-soft" ground="cumin-tint" at_least={4.5}>
        {what.an_hour}
      </APairMeasured>
      <APairMeasured ink="logo-ear" ground="logo-ground" at_least={3}>
        {what.the_logo}
      </APairMeasured>
    </ul>
  ),
}

export const how_things_stand = {
  render: () => (
    <ul class="gallery-tokens">
      {(['done', 'waiting', 'fault', 'info'] as const).flatMap((state) => [
        <APairMeasured key={state} ink={state} ground="paper" at_least={4.5} />,
        <APairMeasured key={`${state}-tint`} ink={state} ground={`${state}-tint`} at_least={4.5} />,
        <APairMeasured key={`${state}-ink`} ink="ink" ground={`${state}-tint`} at_least={4.5} />,
      ])}
      <APairMeasured ink="danger" ground="paper" at_least={4.5}>
        {what.what_deletes}
      </APairMeasured>
    </ul>
  ),
}

export const the_hue_of_an_extension = {
  render: () => (
    <ul class="gallery-tokens">
      <APairMeasured ink="extension-ink" ground="paper" at_least={4.5}>
        {what.the_marks_words}
      </APairMeasured>
      <APairMeasured ink="extension-ink" ground="extension-raised" at_least={4.5}>
        {what.an_action}
      </APairMeasured>
      <APairMeasured ink="extension-edge" ground="paper" at_least={3}>
        {what.the_line_beside}
      </APairMeasured>
      <APairMeasured ink="ink" ground="extension-paper" at_least={4.5} />
    </ul>
  ),
}

export const the_colours_of_a_conversation = {
  render: () => (
    <ul class="gallery-tokens">
      {(['bubble-mine', 'bubble-theirs'] as const).flatMap((ground) => [
        <APairMeasured key={ground} ink="ink" ground={ground} at_least={4.5} />,
        <APairMeasured key={`${ground}-soft`} ink="ink-soft" ground={ground} at_least={4.5} />,
        <APairMeasured key={`${ground}-fault`} ink="fault" ground={ground} at_least={4.5} />,
      ])}
    </ul>
  ),
}

export const the_eight_colours_of_a_face = {
  render: () => (
    <ul class="gallery-tokens">
      {the_colours_of_a_face.map((colour) => (
        <APairMeasured key={colour} ink="on-face" ground={`face-${colour}`} at_least={4.5} />
      ))}
    </ul>
  ),
}
