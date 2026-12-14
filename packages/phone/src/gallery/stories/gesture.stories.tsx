// Gesture (WEB-27): each kind, each in every state; its glyph alone; the
// floating gesture; the gestures of a screen together; an action of an
// extension beside a gesture of the kernel's (WEB-30).

import { Gesture, type AGestureKind } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'
import { InItsStates } from '../in_its_states.tsx'

const words = the_gallery.samples
const system = words.the_system
const nothing = { does: 'taps', taps: () => undefined } as const

export default { title: 'Design/Gesture', component: Gesture }

export const a_primary_gesture = {
  render: () => <Gesture kind="primary" label={words.give_the_name} does={nothing} />,
}

export const a_secondary_gesture = {
  render: () => <Gesture kind="secondary" label={words.rename_it} glyph="pencil" does={nothing} />,
}

export const a_quiet_gesture = {
  render: () => <Gesture kind="quiet" label={words.stop_renaming} does={nothing} />,
}

export const a_dangerous_gesture = {
  render: () => <Gesture kind="dangerous" label={words.remove_it} glyph="trash_2" does={nothing} />,
}

const in_every_state = (kind: AGestureKind, label: string) => ({
  render: () => (
    <InItsStates>
      {(state) => (
        <Gesture
          kind={kind}
          label={state === 'waiting' ? system.turning_on : label}
          does={nothing}
          off={state === 'off'}
          waiting={state === 'waiting'}
        />
      )}
    </InItsStates>
  ),
})

export const a_primary_gesture_in_every_state = in_every_state('primary', words.give_the_name)
export const a_secondary_gesture_in_every_state = in_every_state('secondary', words.rename_it)
export const a_quiet_gesture_in_every_state = in_every_state('quiet', words.stop_renaming)
export const a_dangerous_gesture_in_every_state = in_every_state('dangerous', words.remove_it)

/** The gestures of a bar: a glyph alone, its words for a screen reader. */
export const a_glyph_alone = {
  render: () => (
    <InItsStates states={['rest', 'hover', 'pressed', 'focus', 'off']}>
      {(state) => (
        <Gesture
          kind="quiet"
          shape="its_glyph_alone"
          label={words.back}
          glyph="arrow_left"
          does={nothing}
          off={state === 'off'}
        />
      )}
    </InItsStates>
  ),
}

/** The first gesture of a list, over it at the bottom end: with its words, or its glyph alone. */
export const the_floating_gesture = {
  render: () => (
    <InItsStates states={['rest', 'hover', 'pressed', 'focus']}>
      {(state) => (
        <Gesture
          kind="floating"
          shape={state === 'rest' ? 'its_words' : 'its_glyph_alone'}
          label={system.new_contact}
          glyph="user_plus"
          does={nothing}
        />
      )}
    </InItsStates>
  ),
}

export const an_action_of_an_extension = {
  render: () => (
    <InItsStates states={['rest', 'hover', 'pressed', 'focus', 'off']}>
      {(state) => <Gesture kind="extension" label="Ping" does={nothing} off={state === 'off'} />}
    </InItsStates>
  ),
}

/** «Ping», an extension's, never read as «Cambia nome», the kernel's (the MVP's part 3). */
export const an_action_beside_a_gesture_of_the_kernel = {
  render: () => (
    <p class="gallery-row">
      <Gesture kind="secondary" label={words.rename_it} glyph="pencil" does={nothing} />
      <Gesture kind="extension" label="Ping" does={nothing} />
    </p>
  ),
}

export const a_gesture_off = {
  render: () => <Gesture kind="primary" label={words.give_the_name} does={nothing} off />,
}

/** One filled gesture per screen; what deletes is never beside it. */
export const the_gestures_of_a_screen = {
  render: () => (
    <p class="gallery-row">
      <Gesture kind="primary" label={words.give_the_name} does={nothing} />
      <Gesture kind="secondary" label={words.rename_it} glyph="pencil" does={nothing} />
      <Gesture kind="quiet" label={words.stop_renaming} does={nothing} />
    </p>
  ),
}
