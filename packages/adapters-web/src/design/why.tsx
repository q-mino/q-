// Why (WEB-27): the reason of a fault, whole, as the machine wrote it,
// folded under its title («Perché»): sober, there for whom asks, never in
// her way. A `Details` whose content is of the fixed pitch.
// [Q, C, 24 Nov 2026]

import { Details } from './details.tsx'

export const Why = (props: { title: string; message: string }) => (
  <Details title={props.title}>
    <pre class="why">{props.message}</pre>
  </Details>
)
