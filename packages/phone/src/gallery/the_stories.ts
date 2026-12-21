// The files of stories the gallery shows (WEB-28), in its order: the design
// system (WEB-34), its foundations and then each component of the design
// (WEB-27), the identity among them (PWA-7); then each screen (WEB-29).

import { the_file_of } from './a_story.ts'
import * as colour from './stories/colour.stories.tsx'
import * as type from './stories/type.stories.tsx'
import * as space_and_shape from './stories/space_and_shape.stories.tsx'
import * as elevation_and_movement from './stories/elevation_and_movement.stories.tsx'
import * as identity from './stories/identity.stories.tsx'
import * as icon from './stories/icon.stories.tsx'
import * as gesture from './stories/gesture.stories.tsx'
import * as bar from './stories/bar.stories.tsx'
import * as screen from './stories/screen.stories.tsx'
import * as face from './stories/face.stories.tsx'
import * as badge from './stories/badge.stories.tsx'
import * as list from './stories/list.stories.tsx'
import * as field from './stories/field.stories.tsx'
import * as switch_ from './stories/switch.stories.tsx'
import * as choices from './stories/choices.stories.tsx'
import * as conversation from './stories/conversation.stories.tsx'
import * as card from './stories/card.stories.tsx'
import * as section from './stories/section.stories.tsx'
import * as details from './stories/details.stories.tsx'
import * as empty_state from './stories/empty_state.stories.tsx'
import * as notice from './stories/notice.stories.tsx'
import * as passing_word from './stories/passing_word.stories.tsx'
import * as flaw from './stories/flaw.stories.tsx'
import * as strip from './stories/strip.stories.tsx'
import * as menu from './stories/menu.stories.tsx'
import * as question from './stories/question.stories.tsx'
import * as sheet from './stories/sheet.stories.tsx'
import * as qr from './stories/qr.stories.tsx'
import * as why from './stories/why.stories.tsx'
import * as mark from './stories/mark.stories.tsx'
import * as slot from './stories/slot.stories.tsx'
import * as the_app from './stories/screens/the_app.stories.tsx'
import * as the_first_face from './stories/screens/the_first_face.stories.tsx'
import * as the_server from './stories/screens/the_server.stories.tsx'
import * as the_theme from './stories/screens/the_theme.stories.tsx'
import * as the_introduction from './stories/screens/the_introduction.stories.tsx'
import * as the_information from './stories/screens/the_information.stories.tsx'
import * as my_contacts from './stories/screens/my_contacts.stories.tsx'
import * as a_contact from './stories/screens/a_contact.stories.tsx'
import * as the_chat from './stories/screens/the_chat.stories.tsx'
import * as the_handshake_in_person from './stories/screens/the_handshake_in_person.stories.tsx'
import * as the_handshake_at_a_distance from './stories/screens/the_handshake_at_a_distance.stories.tsx'
import * as an_invitation from './stories/screens/an_invitation.stories.tsx'
import * as the_extensions from './stories/screens/the_extensions.stories.tsx'
import * as an_extension from './stories/screens/an_extension.stories.tsx'
import * as a_page from './stories/screens/a_page.stories.tsx'
import * as what_happened from './stories/screens/what_happened.stories.tsx'
import * as the_strip from './stories/screens/the_strip.stories.tsx'

/** The screens (WEB-29), after the components. */
const the_screens = [
  the_app,
  the_first_face,
  the_introduction,
  the_server,
  my_contacts,
  a_contact,
  the_chat,
  the_handshake_in_person,
  the_handshake_at_a_distance,
  an_invitation,
  the_extensions,
  an_extension,
  a_page,
  what_happened,
  the_theme,
  the_information,
  the_strip,
]

export const the_files = [
  colour,
  type,
  space_and_shape,
  elevation_and_movement,
  identity,
  icon,
  gesture,
  bar,
  screen,
  face,
  badge,
  list,
  field,
  switch_,
  choices,
  conversation,
  card,
  section,
  details,
  empty_state,
  notice,
  passing_word,
  flaw,
  strip,
  menu,
  question,
  sheet,
  qr,
  why,
  mark,
  slot,
  ...the_screens,
].map(the_file_of)
