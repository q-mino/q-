// The spaces, the measures, the radii and the glyphs' sizes (WEB-34), each
// drawn as itself over its name.

import { Icon } from '@q-mino/adapters-web/design'

export default { title: 'Foundations/Space and shape', component: undefined }

const the_spaces = ['space-1', 'space-2', 'space-3', 'space-4', 'space-5', 'space-6', 'space-7']
const the_measures = ['tap', 'bar', 'row', 'gutter'] as const
const the_radii = ['radius-xs', 'radius-s', 'radius-m', 'radius-l', 'radius-xl', 'radius-round']
const the_sizes_of_a_glyph = [
  ['small', 'glyph-s'],
  ['medium', 'glyph-m'],
  ['large', 'glyph-l'],
  ['huge', 'glyph-xl'],
] as const

export const the_spaces_between = {
  render: () => (
    <ul class="gallery-shapes">
      {the_spaces.map((name) => (
        <li key={name}>
          <span data-part="space" style={{ inlineSize: `var(--${name})` }} />
          <code>--{name}</code>
        </li>
      ))}
    </ul>
  ),
}

export const the_measures_of_a_screen = {
  render: () => (
    <ul class="gallery-shapes">
      {the_measures.map((name) => (
        <li key={name}>
          <span
            data-part="shape"
            style={{ inlineSize: `var(--${name})`, blockSize: `var(--${name})` }}
          />
          <code>--{name}</code>
        </li>
      ))}
    </ul>
  ),
}

export const the_radii_of_a_corner = {
  render: () => (
    <ul class="gallery-shapes">
      {the_radii.map((name) => (
        <li key={name}>
          <span data-part="shape" style={{ borderRadius: `var(--${name})` }} />
          <code>--{name}</code>
        </li>
      ))}
    </ul>
  ),
}

export const the_sizes_of_a_glyph_drawn = {
  render: () => (
    <ul class="gallery-shapes">
      {the_sizes_of_a_glyph.map(([size, name]) => (
        <li key={size}>
          <Icon glyph="handshake" size={size} />
          <code>--{name}</code>
        </li>
      ))}
    </ul>
  ),
}
