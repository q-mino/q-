// The chat's look (K-3, WEB-26, WEB-35; part M5; drawn anew in U5): its own
// `<style>`, in the layer of the extensions, scoped by its class, with the
// look's tokens only. Most of what it draws is the look's own, given to
// every part by name (`docs/design-system.md` § 6): on a row the row's
// areas (`row-areas`, the badge); on the whole screen a conversation
// (`conversation`, `conversation-line`, `bubble`, `composer`), a message's
// details (`sheet`, `gesture`), a place with nothing yet (`empty-state`), a
// word that passes (`passing-word`). What is here is only what is the
// chat's: its line under a slot's head on a contact's screen; the frame of
// the conversation (the messages that scroll, hugging the field, and the
// gesture back to the newest over them); the fault's colour on the glyph of
// a message that did not go; the details' list. On the whole screen and on
// a row it uses the kernel's palette, cumin included (§ 6.3, rule 3): the
// bar says whose the screen is. Each case by its `data-*`, never a class
// chosen in code (CLAUDE.md, Preact). [Q, C, 27 Nov 2026; U5: Q, C, 14 Dec 2026]

export const its_look = `@layer extensions {
  .the-chat { margin: 0; color: var(--ink); }

  /* Where her last message stands, before its words: a glyph as tall as its line; what went wrong in the fault's colour. */
  .the-chat [data-part='stage'] { display: inline-flex; flex: none; align-items: center; }
  .the-chat [data-part='stage'] > .icon { inline-size: var(--glyph-s); block-size: var(--glyph-s); }
  .the-chat [data-part='stage'][data-state='fault'] { color: var(--fault); }

  /* In its place on a contact's screen, under the slot's head: the last message, then when and how many to read, in one line. */
  .the-chat[data-where='in_its_place'] {
    display: grid;
    grid-template-columns: [line-start] minmax(0, 1fr) [line-end meta-start] auto [meta-end end-start] auto [end-end];
    align-items: center;
    column-gap: var(--space-2);
    min-block-size: 1.75rem;
  }
  .the-chat[data-where='in_its_place'] > [data-area='line'] {
    grid-column: line;
    grid-row: 1;
    display: flex;
    align-items: center;
    gap: var(--space-1);
    min-inline-size: 0;
    color: var(--ink-soft);
    line-height: var(--line-snug);
    white-space: nowrap;
  }
  .the-chat[data-where='in_its_place'] > [data-area='line'] > [data-part='words'] {
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .the-chat[data-where='in_its_place'] > [data-area='line'][data-attend='yes'] { color: var(--ink); }
  .the-chat[data-where='in_its_place'] > [data-area='meta'] {
    grid-column: meta;
    grid-row: 1;
    color: var(--ink-soft);
    font-size: var(--text-caption);
    white-space: nowrap;
  }
  .the-chat[data-where='in_its_place'] > [data-area='end'] { grid-column: end; grid-row: 1; display: flex; }

  /* On the whole screen: the messages, then the field; the gesture back to the newest over the messages' end. */
  .the-chat[data-where='on_the_whole_screen'] {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) auto;
    block-size: 100%;
    min-block-size: 0;
  }
  /* The messages hug the field and stay there as new ones come (a reversed column, its one child the whole). */
  .the-chat [data-part='messages'] {
    grid-area: 1 / 1;
    display: flex;
    flex-direction: column-reverse;
    min-block-size: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .the-chat [data-part='all'] { display: grid; grid-template-columns: minmax(0, 1fr); }
  .the-chat [data-part='all'] > [data-part='reading'] {
    margin: var(--space-5) 0;
    color: var(--ink-soft);
    font-size: var(--text-detail);
    text-align: center;
  }
  .the-chat [data-part='all'] > [data-part='older'] { justify-self: center; margin-block-start: var(--space-2); }
  .the-chat [data-part='all'] > .empty-state { padding-inline: var(--gutter); }
  .the-chat > .composer { grid-area: 2 / 1; }
  /* The polite region of how a message went takes no room while it has nothing to tell. */
  .the-chat > .composer > [data-part='note']:empty { display: none; }

  /* Back to the newest: a round gesture on raised paper, at the end of the messages; a dot when one came. */
  .the-chat [data-part='to-the-newest'] {
    grid-area: 1 / 1;
    align-self: end;
    justify-self: end;
    position: relative;
    z-index: 1;
    margin: var(--space-3);
    background-color: var(--paper-floating);
    color: var(--ink-soft);
    box-shadow: var(--shadow-floating);
  }
  .the-chat [data-part='to-the-newest'] > .badge {
    position: absolute;
    inset-block-start: 0.125rem;
    inset-inline-end: 0.125rem;
  }

  /* The details of a message, in the sheet: its words quoted, a few lines; then what Cumino can tell of it. */
  .the-chat [data-part='details'] > [data-part='quoted'] {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    margin: 0;
    padding: var(--space-2) var(--space-3);
    overflow: hidden;
    border-radius: var(--radius-m);
    background-color: var(--bubble-theirs);
    color: var(--ink);
    font-size: var(--text-detail);
    overflow-wrap: anywhere;
  }
  .the-chat [data-part='details'] > [data-part='quoted'][data-whose='mine'] { background-color: var(--bubble-mine); }
  .the-chat [data-part='annotations'] {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: var(--space-2) var(--space-4);
    margin: 0;
    font-size: var(--text-detail);
    line-height: var(--line-snug);
  }
  .the-chat [data-part='annotations'] dt { color: var(--ink-soft); }
  .the-chat [data-part='annotations'] dd { margin: 0; }
}`
