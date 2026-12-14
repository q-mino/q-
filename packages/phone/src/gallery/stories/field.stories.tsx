// Field (WEB-27): empty, written, with a hint, with what is wrong; with an
// example before she writes; of many lines; a text to copy; inert; and the
// keyboard on it.

import { Field } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'
import { InItsStates } from '../in_its_states.tsx'

const words = the_gallery.samples
const system = words.the_system
const nothing = () => undefined

export default { title: 'Design/Field', component: Field }

export const empty = {
  render: () => (
    <Field
      label={words.your_name}
      name="name"
      holds={{ holds: 'the_screens', value: '', types: nothing }}
    />
  ),
}

export const written = {
  render: () => (
    <Field
      label={words.your_name}
      name="name"
      holds={{ holds: 'the_screens', value: 'Anna', types: nothing }}
    />
  ),
}

export const with_a_hint = {
  render: () => (
    <Field
      label={words.your_name}
      name="name"
      holds={{ holds: 'the_screens', value: 'Anna', types: nothing }}
      tells={{ tells: 'a_hint', text: words.a_name_hint }}
    />
  ),
}

export const with_a_fault = {
  render: () => (
    <Field
      label={words.your_name}
      name="name"
      holds={{ holds: 'the_screens', value: '', types: nothing }}
      tells={{ tells: 'a_fault', text: words.a_name_fault }}
    />
  ),
}

export const with_an_example = {
  render: () => (
    <Field
      label={words.your_name}
      name="name"
      placeholder={system.for_example}
      holds={{ holds: 'the_screens', value: '', types: nothing }}
    />
  ),
}

export const of_many_lines = {
  render: () => (
    <Field
      label={system.a_reason}
      name="reason"
      lines="many"
      holds={{ holds: 'the_screens', value: system.said.mine_long, types: nothing }}
    />
  ),
}

export const a_text_to_copy = {
  render: () => (
    <Field
      label="Link"
      name="link"
      keyboard="url"
      holds={{ holds: 'a_text_to_copy', value: 'https://q-mino.github.io/q-/#ticket=…' }}
    />
  ),
}

export const a_field_in_its_states = {
  render: () => (
    <InItsStates states={['rest', 'focus', 'off']}>
      {(state) => (
        <Field
          label={words.your_name}
          name="name"
          inert={state === 'off'}
          holds={{ holds: 'the_screens', value: 'Anna', types: nothing }}
        />
      )}
    </InItsStates>
  ),
}
