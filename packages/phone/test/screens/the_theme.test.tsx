// The theme, rendered (USR-10, WEB-32; story 30 of `ui`'s README): from the
// menu, the three themes, the phone's chosen until she chooses another; her
// choice asked of her node, and the page wearing what her node holds, at the
// start and at each change; the page's theme worn as the adapter wears it,
// and as the page's script wears it before the first paint.

import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { the_key_of_the_theme, the_theme_on_the_page } from '@q-mino/adapters-web'
import type * as choices_value from '@q-mino/domains/user/choices/_value.ts'
import type { TheDevice } from '@q-mino/adapters-web/screens'
import { afterEach, describe, expect, test } from 'vitest'
import {
  a_device_of_test,
  a_node_of_test,
  a_size_of_the_text_of_test,
  chooses_in_the_menu,
  opens_the_app,
  texts,
  the_button,
  the_title,
  until,
  type TheAppOpened,
  type WhatTheNodeHolds,
} from './harness.tsx'

const words = texts.screens
let opened: TheAppOpened | undefined
afterEach(() => {
  opened?.closes()
  opened = undefined
  document.head.replaceChildren()
  document.documentElement.style.colorScheme = ''
  localStorage.clear()
})

/** Anna, her face F_a "Anna", the face she acts as. */
const anna: Partial<WhatTheNodeHolds> = {
  faces: [{ face: 'F_a', name: 'Anna' }],
  the_active_face: 'F_a',
}

/** The choices of a question of the screen shown (radios sharing a name): their names, and the one checked. */
const the_choices = (app: TheAppOpened, question: string) =>
  [
    ...app.shown().querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${question}"]`),
  ].map((radio) => ({
    name: radio.closest('label')?.querySelector('[data-part="name"]')?.textContent ?? '',
    checked: radio.checked,
  }))

/** The themes on the screen shown, by their names, and the one checked. */
const the_themes = (app: TheAppOpened) => the_choices(app, 'theme')

/** The sizes of the text on the screen shown, by their names, and the one checked. */
const the_sizes = (app: TheAppOpened) => the_choices(app, 'text-size')

/** The radio of a choice, by its name. */
const the_radio_of = (app: TheAppOpened, question: string, name: string): HTMLInputElement => {
  const found = [
    ...app.shown().querySelectorAll<HTMLInputElement>(`input[type="radio"][name="${question}"]`),
  ].find(
    (radio) => radio.closest('label')?.querySelector('[data-part="name"]')?.textContent === name,
  )
  if (found === undefined) throw new Error(`no choice "${name}"`)
  return found
}

/** The radio of a theme, by its name. */
const the_radio = (app: TheAppOpened, name: string): HTMLInputElement =>
  the_radio_of(app, 'theme', name)

/** The app opened on her contacts, the page's theme recorded as the screens wear it, and the settings opened from the menu. */
const opens_the_theme = async (
  held: Partial<WhatTheNodeHolds>,
  the_size_of_the_text?: TheDevice['the_size_of_the_text'],
) => {
  const anna_s = a_node_of_test({ ...anna, ...held })
  const worn: (choices_value.a_theme | undefined)[] = []
  opened = opens_the_app({
    node: anna_s.node,
    device: {
      ...a_device_of_test([]),
      ...(the_size_of_the_text === undefined ? {} : { the_size_of_the_text }),
    },
    wears_the_theme: (theme) => {
      worn.push(theme)
    },
  })
  const app = opened
  await chooses_in_the_menu(app, words.my_contacts.the_entries.the_theme)
  await until(() => {
    expect(the_title(app)).toBe(words.the_theme.title)
    expect(the_themes(app)).toHaveLength(3)
  })
  return { app, anna_s, worn }
}

/** The page's head as `index.html` writes it: the bar's colour of each theme, named by its scheme. */
const the_bar_s_colours = (): void => {
  for (const [scheme, colour] of [
    ['light', '#fbf8f3'],
    ['dark', '#1b2023'],
  ] as const) {
    const meta = document.createElement('meta')
    meta.name = 'theme-color'
    meta.dataset['scheme'] = scheme
    meta.media = `(prefers-color-scheme: ${scheme})`
    meta.content = colour
    document.head.append(meta)
  }
}

/** The media of the bar's colours, light's then dark's. */
const the_media = (): readonly string[] =>
  [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')].map(
    (meta) => meta.media,
  )

describe('the theme (WEB-32)', () => {
  test('the phone’s until she chooses one; her choice asked of her node, checked, and worn by the page', async () => {
    const { app, anna_s, worn } = await opens_the_theme({})
    const { like_the_phone, roano, lavagna } = words.the_theme.the_themes
    expect(the_themes(app)).toEqual([
      { name: like_the_phone.name, checked: true },
      { name: roano.name, checked: false },
      { name: lavagna.name, checked: false },
    ])
    expect(app.shown().dataset['state']).toBe('like_the_phone')
    expect(worn.at(-1)).toBeUndefined()
    the_radio(app, lavagna.name).click()
    await until(() => {
      expect(anna_s.handed()).toContainEqual({ asks: 'to_choose_a_theme', theme: 'lavagna' })
      expect(the_themes(app).map((one) => one.checked)).toEqual([false, false, true])
      expect(worn.at(-1)).toBe('lavagna')
    })
    expect(app.shown().dataset['state']).toBe('lavagna')
    // Back to the phone's: asked, and worn.
    the_radio(app, like_the_phone.name).click()
    await until(() => {
      expect(anna_s.handed().at(-1)).toEqual({ asks: 'to_choose_a_theme', theme: 'like_the_phone' })
      expect(worn.at(-1)).toBe('like_the_phone')
    })
    // Back, to her contacts.
    the_button(app.shown(), words.common.back).click()
    await until(() => {
      expect(the_title(app)).toBe(words.my_contacts.title)
    })
  })

  test('the settings offer the size of the text only where the device gives it', async () => {
    const { app } = await opens_the_theme({})
    expect(app.shown().querySelector('[data-part="the-size-of-the-text"]')).toBeNull()
    expect(the_sizes(app)).toEqual([])
  })

  test('the size of the text: the three sizes, the one the page holds checked; her choice told to the page, and the part follows it', async () => {
    const the_page_s_size = a_size_of_the_text_of_test('larger')
    const { app } = await opens_the_theme({}, the_page_s_size)
    const { as_it_is, large, larger } = words.the_theme.the_sizes
    const the_part = () => app.shown().querySelector('[data-part="the-size-of-the-text"]')
    expect(the_sizes(app)).toEqual([
      { name: as_it_is, checked: false },
      { name: large, checked: false },
      { name: larger, checked: true },
    ])
    expect(the_part()?.getAttribute('data-state')).toBe('larger')
    expect(the_part()?.textContent).toContain(words.the_theme.which_size)
    expect(the_part()?.textContent).toContain(words.the_theme.a_sample)
    // «Grande»: the page is told, nothing else is.
    the_radio_of(app, 'text-size', large).click()
    await until(() => {
      expect(the_page_s_size.chosen()).toEqual(['large'])
      expect(the_part()?.getAttribute('data-state')).toBe('large')
      expect(the_sizes(app).map((one) => one.checked)).toEqual([false, true, false])
    })
    the_radio_of(app, 'text-size', as_it_is).click()
    await until(() => {
      expect(the_page_s_size.chosen()).toEqual(['large', 'as_it_is'])
      expect(the_part()?.getAttribute('data-state')).toBe('as_it_is')
    })
    // Her node knows nothing of it: the size is the page's, the theme's asks are the node's.
    expect(the_themes(app).map((one) => one.checked)).toEqual([true, false, false])
  })

  test('the theme her node holds is worn at the start and checked on its screen', async () => {
    const { app, worn } = await opens_the_theme({ the_theme: 'roano' })
    expect(worn[0]).toBe('roano')
    expect(the_themes(app).map((one) => one.checked)).toEqual([false, true, false])
  })

  test('the page wears a theme: the root’s scheme, the bar’s colour of the theme, the theme kept for the start', () => {
    the_bar_s_colours()
    const wears = the_theme_on_the_page({ document, storage: () => localStorage })
    wears('lavagna')
    expect(document.documentElement.style.colorScheme).toBe('dark')
    expect(the_media()).toEqual(['not all', 'all'])
    expect(localStorage.getItem(the_key_of_the_theme)).toBe('lavagna')
    wears('roano')
    expect(document.documentElement.style.colorScheme).toBe('light')
    expect(the_media()).toEqual(['all', 'not all'])
    expect(localStorage.getItem(the_key_of_the_theme)).toBe('roano')
    // The phone's, or none chosen: both schemes, each colour by the phone's, nothing kept.
    for (const theme of ['like_the_phone', undefined] as const) {
      wears('lavagna')
      wears(theme)
      expect(document.documentElement.style.colorScheme).toBe('light dark')
      expect(the_media()).toEqual(['(prefers-color-scheme: light)', '(prefers-color-scheme: dark)'])
      expect(localStorage.getItem(the_key_of_the_theme)).toBeNull()
    }
    // A storage refused (a private window): the page wears it, nothing kept, nothing thrown.
    the_theme_on_the_page({
      document,
      storage: () => {
        throw new Error('SecurityError')
      },
    })('lavagna')
    expect(document.documentElement.style.colorScheme).toBe('dark')
  })

  test('the page’s script wears what was kept before the first paint, as the adapter wears it', () => {
    const script = readFileSync(
      join(import.meta.dirname, '..', '..', 'public', 'the_theme.js'),
      'utf8',
    )
    // The same key as the adapter's.
    expect(script).toContain(`'${the_key_of_the_theme}'`)
    const runs = () => {
      // The page's own script, as the browser runs a classic script: in the global scope (the
      // DOM of test runs no script of its own).
      globalThis.eval(script)
    }
    for (const theme of ['roano', 'lavagna'] as const) {
      document.head.replaceChildren()
      document.documentElement.style.colorScheme = ''
      the_bar_s_colours()
      localStorage.setItem(the_key_of_the_theme, theme)
      runs()
      const by_the_script = {
        scheme: document.documentElement.style.colorScheme,
        media: the_media(),
      }
      expect(by_the_script.scheme).toBe(theme === 'roano' ? 'light' : 'dark')
      the_theme_on_the_page({ document, storage: () => localStorage })(theme)
      expect(by_the_script).toEqual({
        scheme: document.documentElement.style.colorScheme,
        media: the_media(),
      })
    }
    // Nothing kept: the page as it declares itself.
    document.head.replaceChildren()
    document.documentElement.style.colorScheme = ''
    the_bar_s_colours()
    localStorage.clear()
    runs()
    expect(document.documentElement.style.colorScheme).toBe('')
    expect(the_media()).toEqual(['(prefers-color-scheme: light)', '(prefers-color-scheme: dark)'])
  })
})
