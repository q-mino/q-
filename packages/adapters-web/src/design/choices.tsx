// Choices (WEB-27, UX-R24): one question with one answer among a few (the
// theme, the size of the text): a group named by its question, each answer
// a line with its radio, its name and what it is under it; the whole line
// is her target. What is chosen is the screen's (UI-1): it shows it and
// tells her choice. [Q, C, 13 Dec 2026]

/** An answer of a question: what it is called, in her words, and what it is. */
export interface AChoice<Answer extends string> {
  readonly answer: Answer
  readonly name: string
  readonly detail?: string
}

export const Choices = <Answer extends string>(props: {
  /** The question, the group's name. */
  question: string
  /** The name its radios share in a form. */
  name: string
  answers: readonly AChoice<Answer>[]
  chosen: Answer | undefined
  chooses: (answer: Answer) => void
}) => (
  <fieldset class="choices">
    <legend>{props.question}</legend>
    {props.answers.map((one) => (
      <label key={one.answer} class="choice">
        <input
          type="radio"
          name={props.name}
          value={one.answer}
          checked={props.chosen === one.answer}
          onChange={() => {
            props.chooses(one.answer)
          }}
        />
        <span data-part="name">{one.name}</span>
        {one.detail !== undefined && <small data-part="detail">{one.detail}</small>}
      </label>
    ))}
  </fieldset>
)
