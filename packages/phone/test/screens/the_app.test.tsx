// The app's frame (PWA-2) and the data of an older test release (WEB-8), in
// a DOM of test with fakes: met at the start or by the screens' first reads,
// the sentence told; on the test channel the gesture stops the node, deletes
// its database and opens the app again, in that order; on the release
// channel the sentence alone. The update's prompt is left out (no service
// worker in a DOM of test). Since U4 the frame has no footer: the release
// and the storage are told on the information's screen, which the screens
// are given; the storage is told once, in a notice she closes, and kept
// closed (UX-R11); while it opens, the app's name on the theme's paper.

import { render } from 'preact'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { App } from '../../src/App.tsx'
import type { TheStart } from '../../src/node/index.ts'
import { texts } from '../../src/texts/index.ts'
import type { TheInformationGiven } from '@q-mino/adapters-web/screens'
import {
  a_memory_of_a_story,
  a_node_of_test,
  has_a_button,
  the_button,
  until,
  type AMemoryOfAStory,
} from './harness.tsx'

vi.mock('../../src/UpdatePrompt.tsx', () => ({ UpdatePrompt: () => undefined }))

// The release of the test, its channel chosen by each test (the build writes it, `build_info.ts`).
const the_release = vi.hoisted(() => ({
  version: '0.0.0',
  commit: '0000000000000000000000000000000000000000',
  committed_at: 'unknown',
  channel: 'dev',
  relay: 'https://relay.cumino.test',
  base: '/q-/',
}))
vi.mock('../../src/build_info.ts', () => ({ the_build: the_release }))

const the_build = (channel: 'release' | 'test'): void => {
  the_release.channel = channel
}

let closes: (() => void) | undefined
afterEach(() => {
  closes?.()
  closes = undefined
})

/** The app opened over a start of test, recording, in order, what its wiring was asked. */
const opens = (start: TheStart, keeps: AMemoryOfAStory = a_memory_of_a_story()) => {
  const asked: string[] = []
  const given: {
    clears: (() => void) | undefined
    the_information: TheInformationGiven | undefined
  } = { clears: undefined, the_information: undefined }
  const root = document.createElement('div')
  document.body.append(root)
  render(
    <App
      starts={() => Promise.resolve(start)}
      screens={(_node, clears, the_information) => {
        given.clears = clears
        given.the_information = the_information
        return <p>the screens</p>
      }}
      keeps={() => keeps}
      reopens={() => {
        asked.push('reopens')
      }}
      clears_the_data={() => {
        asked.push('clears_the_data')
        return Promise.resolve()
      }}
    />,
    root,
  )
  closes = () => {
    render(null, root)
    root.remove()
  }
  return { root, asked, given }
}

const the_data = {
  why: 'the_data_of_an_older_test_release',
  message: 'a record of the node’s storage does not read',
} as const

/** A node running whose stop is recorded. */
const a_node_running = (
  asked: () => string[],
  the_storage: 'persistent' | 'best_effort' | 'not_told' = 'persistent',
): TheStart => ({
  start: 'running',
  node: {
    her: a_node_of_test().node,
    the_storage,
    stops: () => {
      asked().push('stops')
      return Promise.resolve()
    },
    stopped: new Promise(() => undefined),
  },
})

describe('the data of an older test release', () => {
  test('met at the start, on the test channel: the sentence and the gesture, which deletes the database and opens the app again', async () => {
    the_build('test')
    const app = opens({ start: 'it_does_not_start', why: the_data })
    await until(() => {
      expect(app.root.textContent).toContain(texts.start.the_data_of_an_older_test_release)
    })
    expect(app.root.querySelector('pre')?.textContent).toBe(the_data.message)
    the_button(app.root, texts.start.clear_the_data_and_start_again).click()
    await until(() => {
      expect(app.asked).toEqual(['clears_the_data', 'reopens'])
    })
  })

  test('met at the start, on the release channel: the sentence alone', async () => {
    the_build('release')
    const app = opens({ start: 'it_does_not_start', why: the_data })
    await until(() => {
      expect(app.root.textContent).toContain(texts.start.the_data_of_an_older_test_release)
    })
    expect(has_a_button(app.root, texts.start.clear_the_data_and_start_again)).toBe(false)
  })

  test('met by the screens, on the test channel: the node stopped, its database deleted, the app opened again', async () => {
    the_build('test')
    const recorded: { asked: string[] } = { asked: [] }
    const app = opens(a_node_running(() => recorded.asked))
    recorded.asked = app.asked
    await until(() => {
      expect(app.root.textContent).toContain('the screens')
    })
    const clears = app.given.clears
    if (clears === undefined) throw new Error('the screens were given no gesture')
    clears()
    await until(() => {
      expect(app.asked).toEqual(['stops', 'clears_the_data', 'reopens'])
    })
    expect(app.root.textContent).toContain(texts.start.opening)
  })

  test('on the release channel the screens are given no gesture', async () => {
    the_build('release')
    const app = opens(a_node_running(() => []))
    await until(() => {
      expect(app.root.textContent).toContain('the screens')
    })
    expect(app.given.clears).toBeUndefined()
  })
})

describe('the frame', () => {
  test('while the app opens, its name on the theme’s paper; no footer once it runs', async () => {
    the_build('release')
    const app = opens(a_node_running(() => []))
    expect(app.root.querySelector('[data-part="opening"]')?.textContent).toContain(
      texts.start.opening,
    )
    await until(() => {
      expect(app.root.textContent).toContain('the screens')
    })
    expect(app.root.querySelector('[data-part="opening"]')).toBeNull()
    expect(app.root.querySelector('footer.about')).toBeNull()
  })

  test('the screens are given the release and the storage, to tell them on the information’s screen', async () => {
    the_release.version = '1.2.3'
    the_release.commit = 'abcdef0123456789abcdef0123456789abcdef01'
    the_release.committed_at = '2026-12-14T09:00:00.000Z'
    the_build('test')
    const app = opens(a_node_running(() => [], 'best_effort'))
    await until(() => {
      expect(app.given.the_information).toBeDefined()
    })
    expect(app.given.the_information).toMatchObject({
      release: {
        version: '1.2.3',
        commit: 'abcdef0123456789abcdef0123456789abcdef01',
        committed_at: '2026-12-14T09:00:00.000Z',
        on_the_test_channel: true,
      },
      storage: 'best_effort',
    })
    // A release that does not know when it was committed gives none; the release channel is no test release.
    the_release.committed_at = 'unknown'
    the_build('release')
    closes?.()
    const again = opens(a_node_running(() => []))
    await until(() => {
      expect(again.given.the_information).toBeDefined()
    })
    expect(again.given.the_information?.release.committed_at).toBeUndefined()
    expect(again.given.the_information?.release.on_the_test_channel).toBe(false)
    expect(again.given.the_information?.storage).toBe('persistent')
  })

  test('the storage is told once, in a notice she closes; not drawn again, nor at a new start with the same memory', async () => {
    the_build('release')
    const keeps = a_memory_of_a_story()
    const app = opens(
      a_node_running(() => [], 'best_effort'),
      keeps,
    )
    await until(() => {
      expect(app.root.querySelector('[data-part="the-storage"]')).not.toBeNull()
    })
    const the_notice = app.root.querySelector<HTMLElement>('[data-part="the-storage"]')
    expect(the_notice?.getAttribute('data-state')).toBe('best_effort')
    expect(the_notice?.textContent).toContain(texts.the_storage.title)
    expect(the_notice?.textContent).toContain(texts.the_storage.best_effort)
    // Told, not pinned: the screens are drawn with it, and no flaw says it again.
    expect(app.root.textContent).toContain('the screens')
    the_button(app.root, texts.the_storage.understood).click()
    await until(() => {
      expect(app.root.querySelector('[data-part="the-storage"]')).toBeNull()
    })
    expect(Object.values(keeps.holds())).toEqual(['best_effort'])

    // A new start with the same memory: not told again.
    closes?.()
    const later = opens(
      a_node_running(() => [], 'best_effort'),
      keeps,
    )
    await until(() => {
      expect(later.root.textContent).toContain('the screens')
    })
    expect(later.root.querySelector('[data-part="the-storage"]')).toBeNull()

    // The browser's answer changed (it says nothing now): told again, in its own words.
    closes?.()
    const changed = opens(
      a_node_running(() => [], 'not_told'),
      keeps,
    )
    await until(() => {
      expect(changed.root.querySelector('[data-part="the-storage"]')?.textContent).toContain(
        texts.the_storage.not_told,
      )
    })
  })

  test('a storage kept: nothing to tell; a memory that refuses is no reason to stop the app', async () => {
    the_build('release')
    const app = opens(a_node_running(() => []))
    await until(() => {
      expect(app.root.textContent).toContain('the screens')
    })
    expect(app.root.querySelector('[data-part="the-storage"]')).toBeNull()

    closes?.()
    const refusing: AMemoryOfAStory = {
      getItem: () => {
        throw new Error('SecurityError')
      },
      setItem: () => {
        throw new Error('SecurityError')
      },
      holds: () => ({}),
    }
    const private_window = opens(
      a_node_running(() => [], 'best_effort'),
      refusing,
    )
    await until(() => {
      expect(private_window.root.querySelector('[data-part="the-storage"]')).not.toBeNull()
    })
    the_button(private_window.root, texts.the_storage.understood).click()
    // Closed for now, told again at the next start (nothing could be kept).
    await until(() => {
      expect(private_window.root.querySelector('[data-part="the-storage"]')).toBeNull()
    })
  })
})
