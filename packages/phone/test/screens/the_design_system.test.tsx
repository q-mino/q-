// The components of the design system (WEB-27, WEB-34, WEB-35), in a DOM of
// test: what each does with her gesture, what it says to a screen reader,
// and the anatomy the kernel gives the extensions (its parts and its cases
// as the look reaches them).

import {
  Badge,
  Bar,
  Bubble,
  Choices,
  Composer,
  Face,
  Field,
  Gesture,
  Notice,
  PassingWord,
  PersonRow,
  Screen,
  Sheet,
  Switch,
  the_colour_of_a_face,
  the_colours_of_a_face,
  the_initial_of,
  the_look_given_to_a_part,
} from '@q-mino/adapters-web/design'
import { render, type VNode } from 'preact'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { until } from './harness.tsx'

const drawn = (node: VNode): HTMLElement => {
  const root = document.createElement('div')
  document.body.append(root)
  render(node, root)
  return root
}

afterEach(() => {
  document.body.replaceChildren()
  vi.useRealTimers()
})

describe('a face', () => {
  test('its colour is taken from the bond: the same for the same bond, spread over the eight', () => {
    expect(the_colour_of_a_face('L_bruno')).toBe(the_colour_of_a_face('L_bruno'))
    const drawn_for = (many: number) =>
      Array.from({ length: many }, (_, at) => the_colour_of_a_face(`L_${String(at)}`))
    const counts = new Map<string, number>()
    for (const colour of drawn_for(800)) counts.set(colour, (counts.get(colour) ?? 0) + 1)
    expect([...counts.keys()].sort()).toEqual([...the_colours_of_a_face].sort())
    // Evenly, within what chance gives: 100 each of 800, none under 60 or over 140.
    for (const count of counts.values()) {
      expect(count).toBeGreaterThan(60)
      expect(count).toBeLessThan(140)
    }
  })

  test('its initial is the first letter, as a capital; a whole character; none for no name', () => {
    expect(the_initial_of(' bruno')).toBe('B')
    expect(the_initial_of('Élodie')).toBe('É')
    expect(the_initial_of('🐶 Cumino')).toBe('🐶')
    expect(the_initial_of('  ')).toBe('')
  })

  test('beside her name it says nothing to a screen reader; tapped, it is a button with its words', () => {
    let opened = 0
    const page = drawn(
      <>
        <Face name="Bruno" of="L_b" />
        <Face name="" of="L_n" />
        <Face
          name="Carla"
          of="L_c"
          size="large"
          opens={{
            label: 'Apri la scheda di Carla',
            taps: () => {
              opened += 1
            },
          }}
        />
      </>,
    )
    const [bruno, nobody, carla] = [...page.querySelectorAll<HTMLElement>('.face')]
    expect(bruno?.textContent).toBe('B')
    expect(bruno?.getAttribute('aria-hidden')).toBe('true')
    expect(bruno?.dataset['colour']).toBe(the_colour_of_a_face('L_b'))
    expect(nobody?.querySelector('svg')).not.toBeNull()
    expect(carla?.tagName).toBe('BUTTON')
    expect(carla?.getAttribute('aria-label')).toBe('Apri la scheda di Carla')
    expect(carla?.dataset['size']).toBe('large')
    carla?.click()
    expect(opened).toBe(1)
  })
})

describe('what she taps', () => {
  test('a gesture of a glyph alone keeps its words; waiting, it is off and says it is busy', () => {
    let taps = 0
    const does = {
      does: 'taps',
      taps: () => {
        taps += 1
      },
    } as const
    const page = drawn(
      <>
        <Gesture
          kind="quiet"
          shape="its_glyph_alone"
          label="Indietro"
          glyph="arrow_left"
          does={does}
        />
        <Gesture kind="primary" label="Accendo Messaggi…" does={does} waiting />
        <Gesture kind="floating" label="Nuovo contatto" glyph="user_plus" does={does} />
      </>,
    )
    const [back, waiting, floating] = [...page.querySelectorAll('button')]
    expect(back?.dataset['shape']).toBe('glyph')
    expect(back?.textContent).toBe('Indietro')
    expect(waiting?.dataset['state']).toBe('waiting')
    expect(waiting?.disabled).toBe(true)
    expect(waiting?.getAttribute('aria-busy')).toBe('true')
    expect(floating?.dataset['kind']).toBe('floating')
    back?.click()
    waiting?.click()
    floating?.click()
    expect(taps).toBe(2)
  })

  test('a switch says whether it is on and tells her turn; inert, it does not', () => {
    const turned: boolean[] = []
    const page = drawn(
      <>
        <Switch label="Messaggi con Bruno" on={false} turns={(on) => turned.push(on)} />
        <Switch label="Ping pong con Bruno" on inert turns={(on) => turned.push(on)} />
      </>,
    )
    const [one, other] = [...page.querySelectorAll<HTMLInputElement>('input[role="switch"]')]
    expect(one?.checked).toBe(false)
    expect(page.querySelector('.switch')?.textContent).toBe('Messaggi con Bruno')
    one?.click()
    expect(turned).toEqual([true])
    expect(other?.checked).toBe(true)
    expect(other?.disabled).toBe(true)
  })

  test('choices show the one chosen and tell her choice', () => {
    const chosen: string[] = []
    const page = drawn(
      <Choices
        question="Come vuoi vedere Cumino?"
        name="theme"
        answers={[
          { answer: 'light', name: 'Chiaro', detail: 'Sempre chiaro' },
          { answer: 'dark', name: 'Scuro' },
        ]}
        chosen="light"
        chooses={(answer) => chosen.push(answer)}
      />,
    )
    expect(page.querySelector('legend')?.textContent).toBe('Come vuoi vedere Cumino?')
    const [light, dark] = [...page.querySelectorAll<HTMLInputElement>('input[type="radio"]')]
    expect(light?.checked).toBe(true)
    dark?.click()
    expect(chosen).toEqual(['dark'])
  })

  test('a field of many lines is a text area; inert, it takes nothing', () => {
    const page = drawn(
      <Field
        label="Perché"
        name="reason"
        lines="many"
        placeholder="Per esempio"
        inert
        holds={{ holds: 'the_screens', value: 'Non serve più', types: () => undefined }}
      />,
    )
    const area = page.querySelector('textarea')
    expect(area?.value).toBe('Non serve più')
    expect(area?.placeholder).toBe('Per esempio')
    expect(area?.disabled).toBe(true)
  })
})

describe('where she is', () => {
  test('a screen draws its bar from its title: the title its heading, what leads before it, its end after', () => {
    const page = drawn(
      <Screen
        title="Bruno"
        back={<span data-test="back" />}
        end={<span data-test="end" />}
        floating={<span data-test="floating" />}
      >
        <p />
      </Screen>,
    )
    const bar = page.querySelector('.screen > header.bar')
    expect(bar?.querySelector('h1')?.textContent).toBe('Bruno')
    expect(bar?.querySelector('h1')?.tabIndex).toBe(-1)
    expect(bar?.querySelector('[data-part="lead"] [data-test="back"]')).not.toBeNull()
    expect(bar?.querySelector('[data-part="end"] [data-test="end"]')).not.toBeNull()
    expect(
      page.querySelector('.screen > [data-part="floating"] [data-test="floating"]'),
    ).not.toBeNull()
  })

  test('a bar about a person: her face, her name she taps, a line under it; with nothing that leads, no lead', () => {
    let opened = 0
    const page = drawn(
      <Bar
        title="Bruno"
        face={<Face name="Bruno" of="L_b" />}
        detail="Vi siete aggiunti a vicenda"
        opens={() => {
          opened += 1
        }}
      />,
    )
    expect(page.querySelector('[data-part="lead"]')).toBeNull()
    expect(page.querySelector('[data-part="about"] > .face')).not.toBeNull()
    expect(page.querySelector('[data-part="detail"]')?.textContent).toBe(
      'Vi siete aggiunti a vicenda',
    )
    page.querySelector<HTMLButtonElement>('h1 > button[data-part="opens"]')?.click()
    expect(opened).toBe(1)
  })

  test('a sheet tells the screen when she closes it without a gesture of its own', async () => {
    let closed = 0
    const page = drawn(
      <Sheet
        title="Nuovo contatto"
        closes={() => {
          closed += 1
        }}
        gestures={<span data-test="gestures" />}
      >
        <p>Di persona</p>
      </Sheet>,
    )
    const sheet = page.querySelector<HTMLDialogElement>('dialog.sheet')
    await until(() => {
      expect(sheet?.open).toBe(true)
    })
    expect(sheet?.getAttribute('aria-label')).toBe('Nuovo contatto')
    // Escape, Android's back: the browser's cancel.
    sheet?.dispatchEvent(new Event('cancel', { cancelable: true }))
    // A tap on what is under it reaches the dialog itself; a tap inside does not close it.
    sheet?.click()
    sheet?.querySelector('p')?.click()
    expect(closed).toBe(2)
  })
})

describe('what she is told', () => {
  test('a notice told once has its title and the gesture that closes it', () => {
    let closed = 0
    const page = drawn(
      <Notice
        kind="information"
        title="Tutto sta su questo telefono"
        closes={{
          label: 'Ho capito',
          taps: () => {
            closed += 1
          },
        }}
      >
        I tuoi contatti stanno solo qui.
      </Notice>,
    )
    expect(page.querySelector('.notice strong')?.textContent).toBe('Tutto sta su questo telefono')
    page.querySelector<HTMLButtonElement>('.notice [data-part="closes"] button')?.click()
    expect(closed).toBe(1)
  })

  test('a passing word is a status that ends by itself; gone before, its timer ends with it', () => {
    vi.useFakeTimers()
    let ended = 0
    const ends = () => {
      ended += 1
    }
    const page = drawn(<PassingWord ends={ends}>Nome cambiato.</PassingWord>)
    expect(page.querySelector('.passing-word')?.getAttribute('role')).toBe('status')
    // Once drawn (its effect run), it lasts four seconds.
    vi.advanceTimersByTime(100)
    vi.advanceTimersByTime(3_800)
    expect(ended).toBe(0)
    vi.advanceTimersByTime(300)
    expect(ended).toBe(1)
    const other = document.createElement('div')
    render(
      <PassingWord ends={ends} lasts={1_000}>
        Link copiato.
      </PassingWord>,
      other,
    )
    vi.advanceTimersByTime(100)
    render(null, other)
    vi.advanceTimersByTime(5_000)
    expect(ended).toBe(1)
  })

  test('a badge says what it counts to a screen reader, and «99+» over 99', () => {
    const page = drawn(
      <>
        <Badge count={2} named="2 da leggere" />
        <Badge count={120} named="120 da leggere" kind="quiet" />
        <Badge named="da leggere" />
      </>,
    )
    const [two, many, dot] = [...page.querySelectorAll<HTMLElement>('.badge')]
    expect(two?.querySelector('[aria-hidden="true"]')?.textContent).toBe('2')
    expect(two?.querySelector('.for-a-screen-reader')?.textContent).toBe('2 da leggere')
    expect(many?.querySelector('[aria-hidden="true"]')?.textContent).toBe('99+')
    expect(many?.dataset['kind']).toBe('quiet')
    expect(dot?.dataset['shape']).toBe('dot')
  })
})

describe('the anatomy the kernel gives the extensions (WEB-35)', () => {
  test('a person’s row: her name its title, her tap the row’s; its areas, and what fills them from outside', () => {
    let opened = 0
    const page = drawn(
      <ul>
        <PersonRow
          name="Bruno"
          face={<Face name="Bruno" of="L_b" />}
          meta="09:57"
          line="In attesa che ti aggiunga"
          end={<Badge count={2} named="2 da leggere" />}
          attend
          opens={() => {
            opened += 1
          }}
        />
        <PersonRow name="Carla" face={<Face name="Carla" of="L_c" />}>
          <p class="row-areas">
            <time data-area="meta">ieri</time>
          </p>
        </PersonRow>
      </ul>,
    )
    const [bruno, carla] = [...page.querySelectorAll('.person-row')]
    bruno?.querySelector<HTMLButtonElement>('button[data-part="title"]')?.click()
    expect(opened).toBe(1)
    expect(bruno?.querySelector('[data-part="meta"]')?.getAttribute('data-attend')).toBe('yes')
    expect(bruno?.querySelector('[data-part="line"]')?.textContent).toBe(
      'In attesa che ti aggiunga',
    )
    expect(bruno?.querySelector('[data-part="end"] .badge')).not.toBeNull()
    // With a part, the kernel draws the face and the name; the rest is the part's.
    expect(carla?.querySelector(':scope > span[data-part="title"]')?.textContent).toBe('Carla')
    expect(carla?.querySelector(':scope > .row-areas > [data-area="meta"]')).not.toBeNull()
  })

  test('a bubble: whose it is, its tail, its hour, its stage as a glyph named or in words, its details', () => {
    let opened = 0
    const page = drawn(
      <ol>
        <Bubble whose="theirs" at={{ shown: '09:57', iso: '2026-12-13T09:57:00Z' }}>
          Sono al cancello
        </Bubble>
        <Bubble
          whose="mine"
          tail
          at={{ shown: '09:59' }}
          stage={{ glyph: 'check_check', named: 'consegnato' }}
        >
          Ti vedo!
        </Bubble>
        <Bubble
          whose="mine"
          at={{ shown: '10:02' }}
          stage={{ glyph: 'circle_alert', named: 'non partito', in_words: true, fault: true }}
          opens={{
            label: 'Dettagli del messaggio',
            taps: () => {
              opened += 1
            },
          }}
        >
          Porti tu l’acqua?
        </Bubble>
      </ol>,
    )
    const [theirs, mine, not_sent] = [...page.querySelectorAll<HTMLElement>('.bubble')]
    expect(theirs?.dataset['whose']).toBe('theirs')
    expect(theirs?.dataset['tail']).toBe('no')
    expect(theirs?.querySelector('time')?.getAttribute('datetime')).toBe('2026-12-13T09:57:00Z')
    expect(theirs?.querySelector('svg')).toBeNull()
    expect(mine?.dataset['tail']).toBe('yes')
    // The stage is a glyph, and its name is what a screen reader says.
    expect(mine?.querySelector('svg')?.getAttribute('aria-label')).toBe('consegnato')
    expect(mine?.querySelector('[data-part="stage"]')).toBeNull()
    // In words where it tells: the glyph then is decoration.
    expect(not_sent?.dataset['state']).toBe('fault')
    expect(not_sent?.querySelector('[data-part="stage"]')?.textContent).toBe('non partito')
    expect(not_sent?.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')
    not_sent?.querySelector<HTMLButtonElement>('button[data-part="opens"]')?.click()
    expect(opened).toBe(1)
  })

  test('a composer tells each key and sends; with nothing written, or inert, it does not', () => {
    const typed: string[] = []
    let sent = 0
    const a_composer = (value: string, inert = false) =>
      drawn(
        <Composer
          label="Messaggio"
          placeholder="Scrivi un messaggio"
          sending="Invia"
          holds={{ value, types: (text) => typed.push(text) }}
          sends={() => {
            sent += 1
          }}
          inert={inert}
        />,
      )
    const empty = a_composer('  ')
    expect(empty.querySelector<HTMLButtonElement>('[data-part="send"]')?.disabled).toBe(true)
    const written = a_composer('Ciao')
    const area = written.querySelector('textarea')
    if (area === null) throw new Error('no text area')
    area.value = 'Ciao!'
    area.dispatchEvent(new Event('input', { bubbles: true }))
    expect(typed).toEqual(['Ciao!'])
    const send = written.querySelector<HTMLButtonElement>('[data-part="send"]')
    expect(send?.getAttribute('aria-label')).toBe('Invia')
    written.querySelector('form')?.dispatchEvent(new Event('submit', { cancelable: true }))
    expect(sent).toBe(1)
    expect(a_composer('Ciao', true).querySelector('textarea')?.disabled).toBe(true)
  })

  test('the classes given are named once each', () => {
    const classes = the_look_given_to_a_part.classes
    expect(new Set(classes).size).toBe(classes.length)
    expect(classes).toContain('row-areas')
    expect(classes).not.toContain('mark')
  })
})
