// Badge (WEB-27, UX-R1): a count she has to attend to, round, at the end
// of a row's second line (the unread of a chat) or on a glyph (what
// happened): `to_attend`, in cumin; `quiet`, a count that only informs;
// `fault`, what is to fix. Over 99 it says «99+». A dot, when the number
// does not matter. A screen reader says what it counts (`named`: «2 da
// leggere»), not the bare number. [Q, C, 13 Dec 2026]

/** What a badge counts. */
export type ABadgeKind = 'to_attend' | 'quiet' | 'fault'

export const Badge = (props: {
  /** How many; none, a dot. */
  count?: number | undefined
  /** What it counts, in words, for a screen reader. */
  named: string
  kind?: ABadgeKind | undefined
}) => (
  <span
    class="badge"
    data-kind={props.kind ?? 'to_attend'}
    data-shape={props.count === undefined ? 'dot' : 'count'}
  >
    {props.count !== undefined && (
      <span aria-hidden="true">{props.count > 99 ? '99+' : String(props.count)}</span>
    )}
    <span class="for-a-screen-reader">{props.named}</span>
  </span>
)
