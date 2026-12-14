// What the kernel's look gives a part of an extension's (WEB-35, GR-10): a
// part imports nothing of the kernel, so what it is given is the look
// itself, by name: every token of `tokens.css` (the roles: it writes no
// value of its own), and the classes below, each with the anatomy
// `docs/design-system.md` writes (its parts by `data-part`, its kind by
// `data-kind`, its case by `data-state`), which a part draws with plain
// elements. Not given: what is the kernel's own voice or frame (the bar,
// the screen, the menu, the question, the strip, the flaw, the logo, and
// the layer `frame`: the mark, the slot, the corner, the credit). A test
// keeps each class given in the look (`test/design/the_look_given.test.ts`).
// [Q, C, 13 Dec 2026]

export const the_look_given_to_a_part = {
  classes: [
    // What only a screen reader says; a small glyph with a finger's target.
    'for-a-screen-reader',
    'tap',
    'icon',
    // What she taps and writes.
    'gesture',
    'field',
    'switch',
    'choices',
    'choice',
    // What it tells.
    'notice',
    'passing-word',
    'badge',
    'details',
    'empty-state',
    // People and lists.
    'face',
    'list',
    'row',
    'section',
    'card',
    // On a row of the kernel's: the row's areas, filled by subgrid.
    'row-areas',
    // A conversation.
    'conversation',
    'conversation-line',
    'bubble',
    'composer',
    // What rises over the screen for one thing of the part's.
    'sheet',
  ],
} as const
