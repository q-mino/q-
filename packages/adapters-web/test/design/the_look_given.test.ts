import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'
import { the_look_given_to_a_part } from '../../src/design/index.ts'

// WEB-35: what the kernel's look gives a part of an extension's is in the
// look. A part imports nothing of the kernel (GR-10): it draws plain
// elements with the classes of `the_look_given_to_a_part`, so each of them
// must be a class of the layer `components` (never of `frame`, the
// kernel's own around an extension), and the design system's document must
// write its anatomy.

const here = import.meta.dirname
const the_look = readFileSync(
  join(here, '..', '..', 'src', 'design', 'styles', 'components.css'),
  'utf8',
)
const the_components = the_look.slice(0, the_look.indexOf('@layer frame'))
const the_document = readFileSync(
  join(here, '..', '..', '..', '..', 'docs', 'design-system.md'),
  'utf8',
)

describe('the look given to a part of an extension’s', () => {
  test('the look has its two layers, the components’ before the frame’s', () => {
    expect(the_look.indexOf('@layer components')).toBeGreaterThanOrEqual(0)
    expect(the_look.indexOf('@layer frame')).toBeGreaterThan(the_look.indexOf('@layer components'))
  })

  test.each(the_look_given_to_a_part.classes)(
    '.%s is a class of the components’ layer, written in the design system',
    (name) => {
      expect(the_components).toMatch(new RegExp(String.raw`\.${name}(?![a-z-])`))
      expect(the_document).toContain(`\`.${name}\``)
    },
  )
})
