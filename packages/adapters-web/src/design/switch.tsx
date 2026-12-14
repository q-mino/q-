// Switch (WEB-27, UX-R24): something that is on or off, turned at once and
// by one tap (an extension, an offer to a contact): its words at the
// start, a detail under them, the switch at the end; the whole line is her
// target. It says whether it is on (`role="switch"`), and tells her turn;
// what it turns is the screen's (UI-1). Inert, it is drawn and does
// nothing (what it asked is in progress). [Q, C, 13 Dec 2026]

export const Switch = (props: {
  label: string
  detail?: string | undefined
  on: boolean
  /** Her turn: on, or off. */
  turns: (on: boolean) => void
  inert?: boolean | undefined
}) => (
  <label class="switch" data-state={props.on ? 'on' : 'off'}>
    <span data-part="words">
      <span data-part="label">{props.label}</span>
      {props.detail !== undefined && <small data-part="detail">{props.detail}</small>}
    </span>
    <input
      type="checkbox"
      role="switch"
      checked={props.on}
      disabled={props.inert === true}
      onChange={(event) => {
        props.turns(event.currentTarget.checked)
      }}
    />
  </label>
)
