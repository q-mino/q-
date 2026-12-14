// Choices (WEB-27): one question, one answer among three; with no details.

import { Choices } from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'

const system = the_gallery.samples.the_system
const nothing = () => undefined

export default { title: 'Design/Choices', component: Choices }

export const one_question_three_answers = {
  render: () => (
    <Choices
      question={system.the_question}
      name="theme"
      answers={system.the_answers}
      chosen="light"
      chooses={nothing}
    />
  ),
}

export const answers_with_no_detail = {
  render: () => (
    <Choices
      question={system.the_size_of_the_text}
      name="text-size"
      answers={[
        { answer: 'as_usual', name: system.the_sizes.as_usual },
        { answer: 'large', name: system.the_sizes.large },
        { answer: 'larger', name: system.the_sizes.larger },
      ]}
      chosen="as_usual"
      chooses={nothing}
    />
  ),
}
