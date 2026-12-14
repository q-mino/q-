// The components of Cumino's look (WEB-26, WEB-27), the start of its design
// system: semantic HTML, one static class each, its parts by `data-part`,
// its variant by `data-kind`, its case by `data-state`; their look in
// `styles/`, which the pages link. Imported by the screens and the gallery
// (`@q-mino/adapters-web/design`). [Q, C, 24 Nov 2026]
export { Badge, type ABadgeKind } from './badge.tsx'
export { Bar } from './bar.tsx'
export { Card } from './card.tsx'
export { Choices, type AChoice } from './choices.tsx'
export {
  Bubble,
  Composer,
  Conversation,
  ConversationLine,
  type AKindOfLine,
  type TheStageOfABubble,
} from './conversation.tsx'
export { Corner } from './corner.tsx'
export { Credit } from './credit.tsx'
export { Details } from './details.tsx'
export { EmptyState } from './empty_state.tsx'
export {
  Face,
  the_colour_of_a_face,
  the_colours_of_a_face,
  the_initial_of,
  type AColourOfAFace,
  type ASizeOfAFace,
} from './face.tsx'
export { Field, type WhatAFieldHolds, type WhatAFieldTells } from './field.tsx'
export { Flaw } from './flaw.tsx'
export {
  Gesture,
  type AGestureKind,
  type TheShapeOfAGesture,
  type WhatAGestureDoes,
} from './gesture.tsx'
export { the_glyphs, type AGlyph } from './glyphs.ts'
export { Icon, type ASizeOfAGlyph } from './icon.tsx'
export { List, PersonRow, Row, type AListKind } from './list.tsx'
export { Logo, Logotype, Signature, type AKindOfLogo, type ASizeOfTheLogo } from './logo.tsx'
export { Mark } from './mark.tsx'
export { Menu } from './menu.tsx'
export { Notice, type ANoticeKind } from './notice.tsx'
export { how_long_a_passing_word_lasts, PassingWord } from './passing_word.tsx'
export { Qr } from './qr.tsx'
export { Question, QuestionsHoldThePage, type AQuestionKind } from './question.tsx'
export { Screen } from './screen.tsx'
export { Section } from './section.tsx'
export { Sheet } from './sheet.tsx'
export { Slot, SlotsTakeTheScreen, type TheWordsOfASlot, type WhereASlotIs } from './slot.tsx'
export { Strip } from './strip.tsx'
export { Switch } from './switch.tsx'
export { the_look_given_to_a_part } from './given.ts'
export { Viewfinder } from './viewfinder.tsx'
export { Why } from './why.tsx'
