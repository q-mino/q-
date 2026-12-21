// List and Row (WEB-27): rows plain, with a detail, opened, with gestures
// after, a long title. PersonRow: a list of chats, the kernel's face and
// name, and the line of a part in the row's areas; the rows the kernel
// draws alone; a row in its states; a long name and a long line, cut.

import {
  Badge,
  Credit,
  Face,
  Gesture,
  Icon,
  List,
  Mark,
  PersonRow,
  Row,
  Slot,
  type AGlyph,
} from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'
import { the_bond_of } from '../the_people.ts'
import { InItsStates } from '../in_its_states.tsx'

const words = the_gallery.samples
const system = words.the_system
const rows = system.the_rows
const nothing = () => undefined

export default { title: 'Design/List', component: List }

export const rows_she_opens = {
  render: () => (
    <List label={words.contacts}>
      {words.names.map((name) => (
        <Row key={name} title={name} glyph="user" detail={words.a_handshake} opens={nothing} />
      ))}
    </List>
  ),
}

export const rows_with_gestures = {
  render: () => (
    <List label={words.contacts}>
      {words.names.map((name) => (
        <Row
          key={name}
          title={name}
          glyph="user"
          trail={
            <Gesture
              kind="quiet"
              shape="its_glyph_alone"
              label={words.rename_it}
              glyph="pencil"
              does={{ does: 'taps', taps: nothing }}
            />
          }
        />
      ))}
    </List>
  ),
}

export const plain_rows = {
  render: () => (
    <List>
      {words.names.map((name) => (
        <Row key={name} title={name} />
      ))}
    </List>
  ),
}

export const a_long_title = {
  render: () => (
    <List>
      <Row title={words.a_long_name} glyph="user" detail={words.a_handshake} opens={nothing} />
    </List>
  ),
}

/**
 * What a part of an extension's draws on a row (WEB-35): plain elements in
 * the row's areas (`.row-areas`: `meta`, `line`, `end`), with the kernel's
 * classes; no import of the kernel's components.
 */
const TheLineOfAPart = (props: {
  line: string
  at: string
  to_read?: number
  stage?: { glyph: AGlyph; named: string }
}) => {
  const attend = props.to_read === undefined ? 'no' : 'yes'
  return (
    <p class="row-areas">
      <time data-area="meta" data-attend={attend}>
        {props.at}
      </time>
      <span data-area="line" data-attend={attend}>
        {props.stage !== undefined && (
          <Icon glyph={props.stage.glyph} named={props.stage.named} size="small" />
        )}
        <span data-part="words">{props.line}</span>
      </span>
      {props.to_read !== undefined && (
        <span data-area="end">
          <Badge count={props.to_read} named={system.to_read(props.to_read)} />
        </span>
      )}
    </p>
  )
}

/** A row of the home with its chat: the kernel's mark and slot around the part, drawing nothing on the row. */
const AChatRow = (props: {
  name: string
  line: string
  at: string
  to_read?: number
  stage?: { glyph: AGlyph; named: string }
}) => (
  <PersonRow
    name={props.name}
    face={
      <Face
        name={props.name}
        of={the_bond_of(props.name)}
        opens={{ label: system.open_the_card_of(props.name), taps: nothing }}
      />
    }
  >
    <Mark name="Messaggi" title={words.the_mark_of('Messaggi')}>
      <Slot
        place="a_bond_in_my_contacts"
        subject={props.name}
        label="Chat"
        about={props.name}
        face_of={the_bond_of(props.name)}
        words={words.the_slot}
      >
        {() => (
          <TheLineOfAPart
            line={props.line}
            at={props.at}
            {...(props.to_read === undefined ? {} : { to_read: props.to_read })}
            {...(props.stage === undefined ? {} : { stage: props.stage })}
          />
        )}
      </Slot>
    </Mark>
  </PersonRow>
)

const delivered = { glyph: 'check_check', named: system.the_stages.delivered } as const
const waiting = { glyph: 'clock', named: system.the_stages.waiting } as const

/** The home as a list of chats: a face, a name, the last message, its hour, the unread; the credit under it. */
export const a_list_of_chats = {
  render: () => (
    <div class="gallery-place">
      <List label={words.contacts}>
        <AChatRow {...rows.to_read} to_read={2} />
        <AChatRow {...rows.mine} stage={delivered} />
        <AChatRow {...rows.waiting} stage={waiting} />
        <PersonRow
          name={rows.not_yet.name}
          face={<Face name={rows.not_yet.name} of={the_bond_of('Elena')} />}
          line={rows.not_yet.line}
          opens={nothing}
        />
        <PersonRow
          name={rows.no_chat.name}
          face={<Face name={rows.no_chat.name} of={the_bond_of('Franco')} />}
          line={rows.no_chat.line}
          opens={nothing}
        />
        <AChatRow {...rows.long} to_read={120} />
      </List>
      <Credit>{system.the_credit}</Credit>
    </div>
  ),
}

/** The rows the kernel draws alone: a name; a name and a line; with an hour and a badge of its own. */
export const the_rows_of_people = {
  render: () => (
    <div class="gallery-place">
      <List label={words.contacts}>
        <PersonRow
          name="Anna"
          face={<Face name="Anna" of={the_bond_of('Anna')} />}
          opens={nothing}
        />
        <PersonRow
          name="Bruno"
          face={<Face name="Bruno" of={the_bond_of('Bruno')} />}
          line={rows.not_yet.line}
          opens={nothing}
        />
        <PersonRow
          name="Carla"
          face={<Face name="Carla" of={the_bond_of('Carla')} />}
          meta={rows.to_read.at}
          line={rows.to_read.line}
          end={<Badge count={2} named={system.to_read(2)} />}
          attend
          opens={nothing}
        />
      </List>
    </div>
  ),
}

export const a_person_s_row_in_its_states = {
  render: () => (
    <InItsStates states={['rest', 'hover', 'pressed', 'focus']}>
      {() => (
        <List>
          <PersonRow
            name="Bruno"
            face={<Face name="Bruno" of={the_bond_of('Bruno')} />}
            line={rows.not_yet.line}
            opens={nothing}
          />
        </List>
      )}
    </InItsStates>
  ),
}
