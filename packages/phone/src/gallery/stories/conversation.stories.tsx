// Conversation, ConversationLine, Bubble, Composer (WEB-27, WEB-35): a
// conversation as the whole screen draws it, under the kernel's bar; every
// bubble (hers and theirs, with and without the tail, short and long, each
// stage, what did not leave); the lines that are nobody's; the composer
// empty, written, with a note, inert.

import {
  Bar,
  Bubble,
  Composer,
  Conversation,
  ConversationLine,
  Corner,
  Face,
  Gesture,
} from '@q-mino/adapters-web/design'
import { the_gallery } from '../../texts/index.ts'
import { the_bond_of } from '../the_people.ts'

const words = the_gallery.samples
const system = words.the_system
const said = system.said
const nothing = () => undefined

const waiting = { glyph: 'clock', named: system.the_stages.waiting } as const
const delivered = { glyph: 'check_check', named: system.the_stages.delivered } as const
const not_sent = {
  glyph: 'circle_alert',
  named: system.the_stages.not_sent,
  in_words: true,
  fault: true,
} as const

const TheComposer = (props: { value?: string }) => (
  <Composer
    label={system.a_message}
    placeholder={system.write_a_message}
    sending={system.send}
    holds={{ value: props.value ?? '', types: nothing }}
    sends={nothing}
  />
)

export default { title: 'Design/Conversation', component: Conversation }

/** The whole screen of a conversation: the kernel's bar, the part's messages and its composer. */
export const a_conversation = {
  render: () => (
    <div class="gallery-place" data-kind="a_conversation">
      <Bar
        title="Bruno"
        lead={
          <Gesture
            kind="quiet"
            shape="its_glyph_alone"
            label={words.back}
            glyph="arrow_left"
            does={{ does: 'taps', taps: nothing }}
          />
        }
        face={<Face name="Bruno" of={the_bond_of('Bruno')} />}
        opens={nothing}
        end={<Corner label={system.whose_screen} chain={['Messaggi']} />}
      />
      <Conversation label={system.the_conversation_with('Bruno')}>
        <ConversationLine kind="day">{system.yesterday}</ConversationLine>
        <Bubble whose="theirs" tail at={{ shown: '10:40' }}>
          {said.theirs_1}
        </Bubble>
        <Bubble whose="mine" tail at={{ shown: '10:45' }} stage={delivered}>
          {said.mine_1}
        </Bubble>
        <Bubble whose="theirs" tail at={{ shown: '10:52' }}>
          {said.theirs_2}
        </Bubble>
        <ConversationLine kind="day">{system.today}</ConversationLine>
        <Bubble whose="mine" tail at={{ shown: '09:48' }} stage={delivered}>
          {said.mine_2}
        </Bubble>
        <Bubble whose="theirs" at={{ shown: '09:54' }}>
          {said.theirs_3}
        </Bubble>
        <Bubble whose="theirs" tail at={{ shown: '09:57' }}>
          {said.theirs_4}
        </Bubble>
        <Bubble
          whose="mine"
          tail
          at={{ shown: '09:59' }}
          stage={{ ...waiting, in_words: true }}
          opens={{ label: system.the_details_of_a_message, taps: nothing }}
        >
          {said.mine_3}
        </Bubble>
      </Conversation>
      <TheComposer />
    </div>
  ),
}

export const every_bubble = {
  render: () => (
    <Conversation label={system.the_conversation_with('Bruno')}>
      <Bubble whose="theirs" at={{ shown: '09:54' }}>
        {said.theirs_3}
      </Bubble>
      <Bubble whose="theirs" tail at={{ shown: '09:57' }}>
        {said.theirs_4}
      </Bubble>
      <Bubble whose="mine" at={{ shown: '09:58' }} stage={delivered}>
        {said.mine_2}
      </Bubble>
      <Bubble whose="mine" at={{ shown: '09:58' }} stage={delivered}>
        {said.mine_long}
      </Bubble>
      <Bubble whose="mine" at={{ shown: '09:59' }} stage={waiting}>
        {said.mine_3}
      </Bubble>
      <Bubble whose="mine" tail at={{ shown: '10:02' }} stage={not_sent}>
        {said.mine_not_sent}
      </Bubble>
    </Conversation>
  ),
}

/** A day; where the unread begin; what Cumino tells where it happens: a message that waits is not a fault. */
export const the_lines_that_are_nobody_s = {
  render: () => (
    <Conversation label={system.the_conversation_with('Bruno')}>
      <ConversationLine kind="day">{system.today}</ConversationLine>
      <Bubble whose="mine" tail at={{ shown: '09:59' }} stage={{ ...waiting, in_words: true }}>
        {said.mine_3}
      </Bubble>
      <ConversationLine kind="told">{system.silence}</ConversationLine>
      <ConversationLine kind="to_read">{system.the_unread_begin}</ConversationLine>
      <Bubble whose="theirs" tail at={{ shown: '10:12' }}>
        {said.theirs_4}
      </Bubble>
    </Conversation>
  ),
}

export const the_composer_empty = { render: () => <TheComposer /> }

export const the_composer_written = { render: () => <TheComposer value={said.mine_long} /> }

export const the_composer_with_a_note = {
  render: () => (
    <Composer
      label={system.a_message}
      placeholder={system.write_a_message}
      sending={system.send}
      holds={{ value: said.mine_3, types: nothing }}
      sends={nothing}
      note={{ kind: 'information', text: system.no_network_note }}
    />
  ),
}

export const the_composer_inert = {
  render: () => (
    <Composer
      label={system.a_message}
      placeholder={system.write_a_message}
      sending={system.send}
      holds={{ value: '', types: nothing }}
      sends={nothing}
      inert
    />
  ),
}
