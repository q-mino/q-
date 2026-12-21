import { describe, expect, test } from 'vitest'
import fc from 'fast-check'
import {
  the_link_of_a_ticket,
  the_mark_of_a_ticket,
  the_relays_with_a_short_name,
  the_ticket_in_a_link,
} from '../../src/index.ts'
import { base64url_of, bytes_of_base64url } from '../../src/base64url/index.ts'
import { a_ticket, lucas_ticket, lucas_ticket_on_nostr, the_page } from '../fixtures.ts'

// The ticket's link (WEB-1): the phone's page with the ticket after `#`, in
// the compact form, or its JSON when that form cannot tell it whole, in
// base64url; read back, the ticket in its form, none, or a ticket out of its
// form.

const link_of = the_link_of_a_ticket(the_page)

/** A link whose fragment carries these bytes after the mark. */
const a_link_carrying = (bytes: Uint8Array) =>
  `${the_page}#${the_mark_of_a_ticket}${base64url_of(bytes)}`
const json = (value: unknown) => new TextEncoder().encode(JSON.stringify(value))

describe("the ticket's link, relays of Nostr's (BND-4, WEB-1)", () => {
  test("a ticket on Cumino's relay alone comes back, with no deposit address on Nostr", () => {
    expect(the_ticket_in_a_link(link_of(lucas_ticket))).toEqual({
      carries: 'a_ticket',
      ticket: lucas_ticket,
    })
  })

  test("a ticket on relays of Nostr's carries them and its deposit address on Nostr, and comes back", () => {
    expect(the_ticket_in_a_link(link_of(lucas_ticket_on_nostr))).toEqual({
      carries: 'a_ticket',
      ticket: lucas_ticket_on_nostr,
    })
  })

  test("a mailbox whose relays of Nostr's and deposit address on Nostr do not go together is out of its form", () => {
    const { nostr_deposit_address, ...without } = lucas_ticket_on_nostr.mailbox
    for (const mailbox of [
      without,
      { ...lucas_ticket.mailbox, nostr_deposit_address },
      { ...lucas_ticket.mailbox, relays: ['wss://nos.lol'] },
      { ...lucas_ticket.mailbox, relays: ['https://relay.cumino.example'] },
      {
        ...without,
        relays: [{ a_nostr_relay: { address: 'wss://nos.lol' } }],
        nostr_deposit_address: 'AA',
      },
    ]) {
      expect(the_ticket_in_a_link(a_link_carrying(json({ ...lucas_ticket, mailbox })))).toEqual({
        carries: 'a_ticket_out_of_its_form',
      })
    }
  })
})

describe("the ticket's compact form (WEB-1)", () => {
  /** The bytes a link carries after the mark. */
  const the_bytes_in = (link: string): Uint8Array =>
    bytes_of_base64url(new URL(link).hash.slice(1 + the_mark_of_a_ticket.length)) ??
    new Uint8Array()
  /** Luca's ticket on the relays of the release, its bytes with some changed. */
  const changed = (change: (bytes: number[]) => number[]): string =>
    a_link_carrying(Uint8Array.from(change([...the_bytes_in(link_of(lucas_ticket_on_nostr))])))

  test('gives back any ticket on relays with a short name, in a third of the characters', () => {
    fc.assert(
      fc.property(
        a_ticket,
        fc.array(fc.constantFrom(...the_relays_with_a_short_name), { minLength: 1, maxLength: 4 }),
        (ticket, relays) => {
          const { deposit_address, nostr_deposit_address = ticket.key } = ticket.mailbox
          const mailbox = relays.some((relay) => 'a_nostr_relay' in relay)
            ? { deposit_address, relays, nostr_deposit_address }
            : { deposit_address, relays }
          const on_them = { ...ticket, mailbox }
          const link = link_of(on_them)
          expect(the_bytes_in(link)[0]).toBe(1)
          expect(the_ticket_in_a_link(link)).toEqual({ carries: 'a_ticket', ticket: on_them })
        },
      ),
    )
    const its_json = a_link_carrying(json(lucas_ticket_on_nostr))
    expect(link_of(lucas_ticket_on_nostr).length).toBeLessThan(its_json.length * 0.4)
  })

  test('is not taken for a ticket it cannot tell whole: its JSON is, and comes back', () => {
    const mailbox = { ...lucas_ticket_on_nostr.mailbox }
    for (const ticket of [
      lucas_ticket,
      { ...lucas_ticket_on_nostr, mailbox: { ...mailbox, deposit_address: 'a-short-one' } },
      { ...lucas_ticket_on_nostr, mailbox: { ...mailbox, deposit_address: 'A'.repeat(42) + 'B' } },
    ]) {
      const link = link_of(ticket)
      expect(the_bytes_in(link)).toEqual(json(ticket))
      expect(the_ticket_in_a_link(link)).toEqual({ carries: 'a_ticket', ticket })
    }
  })

  test("a ticket's JSON is read as well, whatever its relays", () => {
    expect(the_ticket_in_a_link(a_link_carrying(json(lucas_ticket_on_nostr)))).toEqual({
      carries: 'a_ticket',
      ticket: lucas_ticket_on_nostr,
    })
  })

  test('the numbers given to the relays never change: a new relay goes at the end', () => {
    expect(the_relays_with_a_short_name.flatMap((relay) => Object.values(relay))).toEqual([
      { address: 'https://relay.cumino.aleclofabbro.it' },
      { address: 'wss://auth.nostr1.com' },
      { address: 'wss://nip17.com' },
      { address: 'wss://nos.lol' },
      { address: 'wss://relay.primal.net' },
    ])
  })

  test('is out of its form with a relay unknown, cut short, with no relay, no name, or a name that is no UTF-8', () => {
    for (const link of [
      changed(([form = 1, how_many = 4, , ...others]) => [form, how_many, 200, ...others]),
      changed(([form = 1, how_many = 4, , ...others]) => [form, how_many, 0, ...others]),
      changed((bytes) => bytes.slice(0, 100)),
      changed((bytes) => bytes.slice(0, 1)),
      changed((bytes) => [1, 0, ...bytes.slice(6)]),
      changed((bytes) => bytes.slice(0, 2 + 4 + 32 + 32 + 64 + 32)),
      changed((bytes) => [...bytes, 0xff]),
    ]) {
      expect(the_ticket_in_a_link(link)).toEqual({ carries: 'a_ticket_out_of_its_form' })
    }
  })
})

describe("the ticket's link", () => {
  test('gives back the ticket it carries, whatever its name', () => {
    fc.assert(
      fc.property(a_ticket, (ticket) => {
        expect(the_ticket_in_a_link(link_of(ticket))).toEqual({ carries: 'a_ticket', ticket })
      }),
    )
  })

  test("is the page's address, the ticket after `#`: nothing of it in what goes to the server", () => {
    const link = new URL(link_of(lucas_ticket))
    expect(link.origin + link.pathname).toBe(the_page)
    expect(link.search).toBe('')
    expect(link.hash.startsWith(`#${the_mark_of_a_ticket}`)).toBe(true)
    expect(link.hash).toMatch(/^#ticket=[A-Za-z0-9_-]+$/)
  })

  test('is written as a browser keeps it: nothing in it to escape', () => {
    fc.assert(
      fc.property(a_ticket, (ticket) => {
        const link = link_of(ticket)
        expect(new URL(link).href).toBe(link)
      }),
    )
  })

  test("replaces the page's fragment, and keeps its path", () => {
    const link = the_link_of_a_ticket('https://q.example.org/cumino/?lang=it#bonds')(lucas_ticket)
    expect(link.startsWith('https://q.example.org/cumino/?lang=it#ticket=')).toBe(true)
    expect(the_ticket_in_a_link(link)).toEqual({ carries: 'a_ticket', ticket: lucas_ticket })
  })

  test('carries a ticket from another copy of the page: who wrote the link is a claim (F2)', () => {
    const elsewhere = the_link_of_a_ticket('https://another.example/q/')(lucas_ticket)
    expect(the_ticket_in_a_link(elsewhere)).toEqual({ carries: 'a_ticket', ticket: lucas_ticket })
  })

  test('carries no ticket when it is no link, or has no ticket after `#`', () => {
    for (const text of [
      '',
      'Luca',
      'cumino.example/#ticket=e30',
      the_page,
      `${the_page}#`,
      `${the_page}#bonds`,
      `${the_page}?ticket=e30`,
      `${the_page}#tickets=e30`,
      'WIFI:S:home;T:WPA;P:secret;;',
    ]) {
      expect(the_ticket_in_a_link(text)).toEqual({ carries: 'no_ticket' })
    }
  })

  test('carries a ticket out of its form when its text is no base64url, UTF-8 or JSON, or no ticket', () => {
    const without_secret = {
      key: lucas_ticket.key,
      introduced_as: lucas_ticket.introduced_as,
      mailbox: lucas_ticket.mailbox,
    }
    for (const link of [
      `${the_page}#ticket=`,
      `${the_page}#ticket=Zm9v=`,
      `${the_page}#ticket=Z`,
      `${the_page}#ticket=%7B%7D`,
      a_link_carrying(Uint8Array.of(0xff, 0xfe, 0x7b, 0x7d)),
      a_link_carrying(new TextEncoder().encode('not json')),
      a_link_carrying(json({})),
      a_link_carrying(json([lucas_ticket])),
      a_link_carrying(json(without_secret)),
      a_link_carrying(json({ ...lucas_ticket, expires_at: '2026-11-22T09:00:00.000Z' })),
      a_link_carrying(
        json({
          ...lucas_ticket,
          mailbox: { ...lucas_ticket.mailbox, relays: ['http://relay.example'] },
        }),
      ),
      a_link_carrying(json({ ...lucas_ticket, introduced_as: '' })),
    ]) {
      expect(the_ticket_in_a_link(link)).toEqual({ carries: 'a_ticket_out_of_its_form' })
    }
  })
})
