// Section (WEB-27, UX-R21): a part of a screen under its heading, flat on
// the page: a list, a group of settings, what belongs together without
// being one object (that is a `Card`). [Q, C, 13 Dec 2026]

import type { ComponentChildren } from 'preact'

export const Section = (props: { title: string; children: ComponentChildren }) => (
  <section class="section" aria-label={props.title}>
    <h2>{props.title}</h2>
    {props.children}
  </section>
)
