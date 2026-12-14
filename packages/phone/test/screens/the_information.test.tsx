// The information, rendered (UX-R11, UI-5): read from the home's menu, what
// the app's frame told over and under every screen before: the release she
// runs (its name, its code, the mark of a test release), what the browser does
// with the data on the phone (WEB-11) and what she can do about it, and the
// server her letters go through, as its own screen tells it. Informative, no
// choice; the release and the storage are given to the screens by the
// composition root, and without them the screen tells the server only.

import type { TheInformationGiven } from '@q-mino/adapters-web/screens'
import { afterEach, describe, expect, test } from 'vitest'
import {
  a_device_of_test,
  a_node_of_test,
  chooses_in_the_menu,
  opens_the_app,
  texts,
  the_button,
  the_title,
  the_words,
  until,
  type TheAppOpened,
} from './harness.tsx'

const words = texts.screens
const its = words.the_information
let opened: TheAppOpened | undefined
afterEach(() => {
  opened?.closes()
  opened = undefined
})

/** A test release, told as the composition root tells one. */
const a_test_release = (
  storage: TheInformationGiven['storage'],
  committed_at = '2026-12-14T09:00:00.000Z',
): TheInformationGiven => ({
  release: {
    version: '0.1.0-test.4',
    commit: 'abcdef0123456789abcdef0123456789abcdef01',
    committed_at: committed_at === 'unknown' ? undefined : committed_at,
    the_code: 'https://github.com/q-mino/q-/commit/abcdef0123456789abcdef0123456789abcdef01',
    on_the_test_channel: true,
  },
  storage,
})

/** The app opened on her contacts, and the information opened from the menu. */
const opens_the_information = async (the_information?: TheInformationGiven) => {
  const anna = a_node_of_test({
    faces: [{ face: 'F_a', name: 'Anna' }],
    the_active_face: 'F_a',
  })
  opened = opens_the_app({
    node: anna.node,
    device: a_device_of_test([]),
    ...(the_information === undefined ? {} : { the_information }),
  })
  const app = opened
  await chooses_in_the_menu(app, words.my_contacts.the_entries.the_information)
  await until(() => {
    expect(the_title(app)).toBe(its.title)
    // The server is read from her node last: the screen is drawn whole.
    expect(app.shown().querySelector('[data-part="the-server"]')).not.toBeNull()
  })
  return app
}

describe('the information', () => {
  test('a test release: its signature and the mark, its version, its code by the commit and when it was committed', async () => {
    const app = await opens_the_information(a_test_release('persistent'))
    // The signature, named for a screen reader: the logo and the word are one picture.
    expect(
      app
        .shown()
        .querySelector('[data-part="the-signature"] [role="img"]')
        ?.getAttribute('aria-label'),
    ).toBe(its.cumino)
    expect(app.shown().querySelector('[data-part="channel"]')?.textContent).toBe(its.a_test_release)
    expect(app.shown().querySelector('[data-part="the-version"]')?.textContent).toBe(
      its.the_version('0.1.0-test.4'),
    )
    const the_code = app.shown().querySelector('[data-part="the-code"]')
    expect(the_code?.querySelector('a')?.textContent).toBe('abcdef0')
    expect(the_code?.querySelector('a')?.getAttribute('href')).toBe(
      'https://github.com/q-mino/q-/commit/abcdef0123456789abcdef0123456789abcdef01',
    )
    expect(the_code?.textContent).toContain(its.the_code)
    expect(the_code?.textContent).toContain(
      its.committed_on('2026-12-14T09:00:00.000Z', 'Europe/Rome'),
    )
    expect(the_words(app)).toContain(its.the_release)
  })

  test('a release that does not know when it was committed tells no date; one of the release channel carries no mark of a test', async () => {
    const given = a_test_release('persistent', 'unknown')
    const app = await opens_the_information({
      ...given,
      release: { ...given.release, on_the_test_channel: false },
    })
    expect(app.shown().querySelector('[data-part="channel"]')).toBeNull()
    expect(app.shown().querySelector('[data-part="the-code"]')?.textContent.trim()).toBe(
      `${its.the_code} abcdef0`,
    )
  })

  test('the data on the phone: told by what the browser said, with what she can do where it keeps nothing for sure', async () => {
    for (const storage of ['persistent', 'best_effort', 'not_told'] as const) {
      opened?.closes()
      const app = await opens_the_information(a_test_release(storage))
      const the_data = app.shown().querySelector('[data-part="the-storage"]')
      expect(the_data?.getAttribute('data-state')).toBe(storage)
      expect(the_data?.textContent).toContain(its.the_storage[storage])
      if (storage === 'persistent') {
        // Kept: nothing to put right, no flaw.
        expect(the_data?.textContent).not.toContain(its.what_she_can_do)
        expect(the_data?.querySelector('.flaw')).toBeNull()
      } else {
        // Not for sure: told as what Cumino does not guarantee, and what she can do.
        expect(the_data?.querySelector('.flaw')).not.toBeNull()
        expect(the_data?.textContent).toContain(words.common.what_it_does_not_guarantee)
        expect(the_data?.textContent).toContain(its.what_she_can_do)
      }
      expect(the_words(app)).toContain(its.the_data)
    }
  })

  test('the server, as its own screen tells it: three sentences, the flaw, and its address one level down', async () => {
    const app = await opens_the_information(a_test_release('persistent'))
    expect(the_words(app)).toContain(its.the_server)
    const the_server = app.shown().querySelector('[data-part="the-server"]')
    expect(the_server?.textContent).toContain(words.the_server.it_carries_your_letters)
    expect(the_server?.textContent).toContain(words.the_server.it_sees)
    expect(the_server?.textContent).toContain(words.the_server.it_does_not_see)
    expect(the_server?.textContent).toContain(words.the_server.it_is_told_not_guaranteed)
    const its_details = the_server?.querySelector('details')
    expect(its_details?.open).toBe(false)
    expect(its_details?.textContent).toContain(
      words.the_server.its_address('https://relay.cumino.test'),
    )
    // It is told, not asked: no «Continua» of the server's screen.
    expect(
      [...app.shown().querySelectorAll('button')].map((button) => button.textContent.trim()),
    ).not.toContain(words.the_server.go_on)
  })

  test('given nothing by the frame, it tells the server only; back goes to her contacts', async () => {
    const app = await opens_the_information()
    expect(app.shown().querySelector('[data-part="the-version"]')).toBeNull()
    expect(app.shown().querySelector('[data-part="the-code"]')).toBeNull()
    expect(app.shown().querySelector('[data-part="the-storage"]')).toBeNull()
    expect(app.shown().querySelector('[data-part="channel"]')).toBeNull()
    expect(the_words(app)).not.toContain(its.the_release)
    expect(the_words(app)).not.toContain(its.the_data)
    expect(the_words(app)).toContain(its.the_server)
    the_button(app.shown(), words.common.back).click()
    await until(() => {
      expect(the_title(app)).toBe(words.my_contacts.title)
    })
  })
})
