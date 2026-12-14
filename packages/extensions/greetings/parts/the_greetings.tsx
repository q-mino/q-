import { useSignal } from '@preact/signals'
import type * as boundary from '@q-mino/boundary'
import { the_words_of_the_part as words } from '../texts/the_part.it.ts'

// Greetings' part (EXT-16, K-3; part M4 of messaging; on the design system
// since U5): the test extension's slot, on a bond's screen and on its row in
// her contacts, the first part of an extension's package the kernel drew
// (GR-10: its `parts/` imports Preact and its signals, `boundary`'s types,
// its own words), and the gallery's example of a part that draws with the
// look given to it (WEB-35, `docs/design-system.md` § 6): in its place, a
// line (on a row, in the row's areas); on the whole screen, under the
// kernel's bar, «Saluta da qui», the look's `gesture`, which invokes its leaf
// `greet_a_bond` on `self` through its door, and how it went, the look's
// `notice`. A part acting at her tap here; the kernel cannot tell it from
// one acting by itself (EXT-16), and shows it as greetings' activity.

/**
 * Its look (K-3): a part draws its own `<style>`, in the layer of the
 * extensions, scoped by its class, with the look's tokens only; here just
 * its frame on the whole screen, whose gutters are the part's (the rest is
 * the classes the look gives). [Q, C, high impact: A to discuss]
 */
const its_look = `@layer extensions {
  .the-greetings { margin: 0; }
  .the-greetings[data-where='in_its_place']:not(.row-areas) { color: var(--ink-soft); }
  .the-greetings[data-where='on_the_whole_screen'] {
    display: grid;
    align-content: start;
    justify-items: start;
    gap: var(--space-4);
    padding: var(--space-4) var(--gutter);
  }
  .the-greetings[data-where='on_the_whole_screen'] > .notice { justify-self: stretch; }
  .the-greetings[data-where='on_the_whole_screen'] > .notice > [data-part='text'] { grid-column: 1 / -1; }
}`

/** How the greeting asked from here went: nothing yet, on its way, sent (its leaf's event), or not sent (another event, or the kernel did not serve it). */
type how_it_went = keyof typeof words.how_it_went

/** How each is told, by the look's notice: a wait, calm; done; a fault. */
const the_kind_of: Readonly<Record<how_it_went, 'information' | 'waiting' | 'done' | 'fault'>> = {
  nothing_yet: 'information',
  on_its_way: 'waiting',
  sent: 'done',
  not_sent: 'fault',
}

/** The bond the part is told, on a bond's screen or on its row; none on the extension's own. */
const the_bond_of = (placed: boundary.WhatAPartIsGiven['placed']): string | undefined =>
  placed.place === 'the_extension' ? undefined : placed.data.bond

/** Its leaf asked through the door, and how it went by what it was told: sent on `the_greeting_is_sent`, else not sent. */
const greets = async (door: boundary.APartsDoor, bond: string): Promise<how_it_went> => {
  for await (const told of door.invoke({
    use_case: 'usecase/greet_a_bond',
    version: '1.0.0',
    input: { bond },
  })) {
    if (told.told === 'an_event' && told.event.event === 'the_greeting_is_sent') return 'sent'
  }
  return 'not_sent'
}

export const part = (given: boundary.WhatAPartIsGiven) => {
  const went = useSignal<how_it_went>('nothing_yet')
  const bond = the_bond_of(given.placed)
  const how = went.value
  if (given.where === 'in_its_place') {
    const said = how === 'nothing_yet' ? words.in_its_place : words.how_it_went[how]
    return (
      <>
        <style>{its_look}</style>
        {given.placed.place === 'a_bond_in_my_contacts' ? (
          // On a row of her contacts: the row's second line (WEB-35).
          <p class="the-greetings row-areas" data-where="in_its_place" data-state={how}>
            <span data-area="line">
              <span data-part="words">{said}</span>
            </span>
          </p>
        ) : (
          <p class="the-greetings" data-where="in_its_place" data-state={how}>
            {said}
          </p>
        )}
      </>
    )
  }
  return (
    <div class="the-greetings" data-where="on_the_whole_screen" data-state={how}>
      <style>{its_look}</style>
      <button
        type="button"
        class="gesture"
        data-kind="primary"
        data-shape="words"
        data-state={how === 'on_its_way' ? 'waiting' : bond === undefined ? 'off' : 'ready'}
        disabled={bond === undefined || how === 'on_its_way'}
        onClick={() => {
          if (bond === undefined) return
          went.value = 'on_its_way'
          void greets(given.door, bond).then((it_went) => {
            went.value = it_went
          })
        }}
      >
        <span data-part="words">{words.greet}</span>
      </button>
      <div
        class="notice"
        data-kind={the_kind_of[how]}
        role={how === 'not_sent' ? 'alert' : 'status'}
      >
        <div data-part="text">
          <span>{words.how_it_went[how]}</span>
        </div>
      </div>
    </div>
  )
}
