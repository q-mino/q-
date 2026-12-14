// Flaw (WEB-27): a flaw declared, what Cumino tells and does not guarantee
// (the project's principle: every flaw is a feature, told), always with the
// same sign, the roan's speckle and an eye, so that she knows it at a
// glance wherever it is. [Q, C, 24 Nov 2026] Told once, in plain words,
// where it matters (UX-R11): whole where she meets it the first time;
// folded, its title alone and its words at her tap, where she may read it
// again (a screen of details). Never pinned over every screen: what is
// repeated is not read. [Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'
import { Icon } from './icon.tsx'

export const Flaw = (props: {
  title: string
  /** Folded: its title alone, its words at her tap. */
  folded?: boolean | undefined
  children: ComponentChildren
}) =>
  props.folded === true ? (
    <details class="flaw">
      <summary>
        <Icon glyph="eye" />
        <strong>{props.title}</strong>
        <Icon glyph="chevron_down" />
      </summary>
      <div data-part="text">{props.children}</div>
    </details>
  ) : (
    <aside class="flaw" aria-label={props.title}>
      <Icon glyph="eye" />
      <div data-part="text">
        <strong>{props.title}</strong>
        <div>{props.children}</div>
      </div>
    </aside>
  )
