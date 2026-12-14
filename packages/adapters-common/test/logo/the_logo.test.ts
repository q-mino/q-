import { describe, expect, test } from 'vitest'
import {
  the_colours_of_the_logo,
  the_grid_of_the_logo,
  the_ground_of_the_logo,
  the_head,
  the_logotype,
  the_shapes_at,
  the_svg_of_the_logo,
} from '../../src/index.ts'

// The logo as data (PWA-7): what the icons, the pages and the relay's page
// draw. [Q, C, 14 Dec 2026]

/** Every number of a path's data, in pairs as its points (the logo's paths have no arcs). */
const the_points_of = (d: string): readonly (readonly [number, number])[] => {
  const numbers = [...d.matchAll(/-?\d+(?:\.\d+)?/g)].map((match) => Number(match[0]))
  return numbers.flatMap((x, at) => (at % 2 === 0 ? [[x, numbers[at + 1] ?? 0] as const] : []))
}

describe('the logo as data (PWA-7)', () => {
  test('the head: a face, two ears, two eyes and a nose at every size; the smile, the glints and the speckle only when large', () => {
    const small = the_shapes_at(the_head, 'small')
    const large = the_shapes_at(the_head, 'large')
    expect(small.map((shape) => shape.part)).toEqual([
      'face',
      'ear',
      'ear',
      'feature',
      'feature',
      'feature',
    ])
    expect(large.length).toBeGreaterThan(small.length)
    expect(large.filter((shape) => shape.fine === true).map((shape) => shape.part)).toEqual([
      'feature',
      'glint',
      'glint',
      ...Array.from({ length: 6 }, () => 'speckle'),
    ])
  })

  test('the head stays on its grid, and its radius is its farthest point from the middle', () => {
    const middle = the_grid_of_the_logo / 2
    const points = the_head.shapes.flatMap((shape) =>
      shape.shape === 'dot' ? [[shape.cx, shape.cy] as const] : the_points_of(shape.d),
    )
    for (const [x, y] of points) {
      expect(x).toBeGreaterThanOrEqual(0)
      expect(x).toBeLessThanOrEqual(the_grid_of_the_logo)
      expect(y).toBeGreaterThanOrEqual(0)
      expect(y).toBeLessThanOrEqual(the_grid_of_the_logo)
    }
    // A curve stays inside its control points, so their farthest bounds the drawing's.
    const farthest = Math.max(...points.map(([x, y]) => Math.hypot(x - middle, y - middle)))
    expect(the_head.radius).toBeLessThanOrEqual(farthest)
    expect(the_head.radius).toBeGreaterThan(farthest - 6)
  })

  test('to the edges, the head is inside the safe circle of a maskable icon (40% of the side)', () => {
    const scale = the_ground_of_the_logo.to_the_edges.scale
    expect(the_head.radius * scale).toBeCloseTo(0.4 * the_grid_of_the_logo, 5)
    expect(scale).toBeLessThan(the_ground_of_the_logo.tile.scale)
  })

  test('as a file in its colours: the ground, then the head; small, without the fine shapes', () => {
    const large = the_svg_of_the_logo({ logo: 'in_its_colours', ground: 'tile', size: 'large' })
    const small = the_svg_of_the_logo({ logo: 'in_its_colours', ground: 'tile', size: 'small' })
    expect(large.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">')).toBe(
      true,
    )
    expect(large).toContain(`<rect width="96" height="96" rx="21.5" fill="#bf7f2e"/>`)
    expect(large).toContain(the_colours_of_the_logo.speckle)
    expect(small).not.toContain(the_colours_of_the_logo.speckle)
    expect(small.length).toBeLessThan(large.length)
    expect(
      the_svg_of_the_logo({ logo: 'in_its_colours', ground: 'to_the_edges', size: 'large' }, 512),
    ).toContain(' width="512" height="512">')
  })

  test('as a file in one colour: one colour only, the rest cut by a mask', () => {
    const drawn = the_svg_of_the_logo({ logo: 'in_one_colour', colour: '#123456', scale: 1 })
    expect(drawn).toContain('<mask id="m"')
    expect(drawn).toContain('fill="#123456" mask="url(#m)"')
    for (const colour of Object.values(the_colours_of_the_logo)) expect(drawn).not.toContain(colour)
  })

  test('the logotype: one line inside its box, the seed above the i', () => {
    expect(the_logotype.d.startsWith('M')).toBe(true)
    expect(the_logotype.seed.cx).toBeGreaterThan(0)
    expect(the_logotype.seed.cx).toBeLessThan(the_logotype.width)
    expect(the_logotype.seed.cy - the_logotype.seed.ry).toBeGreaterThanOrEqual(0)
  })
})
