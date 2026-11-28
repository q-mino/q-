import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'

// WEB-31: no column of the kernel's look is wider than its place because
// of what it holds. A grid's `1fr` column is `minmax(auto, 1fr)`: a line
// that does not wrap (a chat's last message, cut with «…») would widen it,
// its frame and the page past the screen. Every flexible column is written
// `minmax(0, 1fr)`; rows may grow with what they hold, so they are free.

const the_look = join(import.meta.dirname, '..', '..', 'src')
const the_files = [
  'design/styles/layout.css',
  'design/styles/components.css',
  'screens/screens.css',
]

const the_columns_of = (css: string): string[] =>
  [...css.matchAll(/grid-template-columns:\s*([^;]+);/g)].map((each) => each[1] ?? '')

describe('the widths of the look', () => {
  test.each(the_files)('in %s, every flexible column is at least 0, never its content', (file) => {
    const columns = the_columns_of(readFileSync(join(the_look, file), 'utf8'))
    expect(columns.length).toBeGreaterThan(0)
    const bare = columns.filter((each) =>
      /\d*\.?\d+fr\b/.test(each.replace(/minmax\(0, [^)]*\)/g, '')),
    )
    expect(bare).toEqual([])
  })
})
