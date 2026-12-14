// The glyphs of the interface (WEB-27): icons of Lucide (https://lucide.dev),
// copied as data from lucide-react 0.517.0, not imported (no dependency at
// run time: the MVP's plan, § 3). Each glyph is its shapes on a grid of
// 24, drawn by `Icon` with the stroke of its text. [Q, C, 24 Nov 2026]
//
// Lucide's licence (ISC), whose notice goes with every copy:
//
// ISC License
//
// Copyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as
// part of Feather (MIT). All other copyright (c) for Lucide are held by
// Lucide Contributors 2022.
//
// Permission to use, copy, modify, and/or distribute this software for any
// purpose with or without fee is hereby granted, provided that the above
// copyright notice and this permission notice appear in all copies.
//
// THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
// WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
// MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
// ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
// WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
// ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
// OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

/** A shape of a glyph, by its SVG element and its attributes. */
export type AShape =
  | { readonly shape: 'path'; readonly d: string }
  | { readonly shape: 'circle'; readonly cx: string; readonly cy: string; readonly r: string }
  | {
      readonly shape: 'rect'
      readonly x: string
      readonly y: string
      readonly width: string
      readonly height: string
      readonly rx?: string
      readonly ry?: string
    }
  | {
      readonly shape: 'line'
      readonly x1: string
      readonly y1: string
      readonly x2: string
      readonly y2: string
    }
  | { readonly shape: 'polyline'; readonly points: string }

/** The glyphs, by Lucide's names (snake case): a glyph serves every use that looks like it. */
export const the_glyphs = {
  arrow_left: [
    { shape: 'path', d: 'm12 19-7-7 7-7' },
    { shape: 'path', d: 'M19 12H5' },
  ],
  arrow_right: [
    { shape: 'path', d: 'M5 12h14' },
    { shape: 'path', d: 'm12 5 7 7-7 7' },
  ],
  book_open: [
    { shape: 'path', d: 'M12 7v14' },
    {
      shape: 'path',
      d: 'M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z',
    },
  ],
  mail: [
    { shape: 'path', d: 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7' },
    { shape: 'rect', x: '2', y: '4', width: '20', height: '16', rx: '2' },
  ],
  user: [
    { shape: 'path', d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' },
    { shape: 'circle', cx: '12', cy: '7', r: '4' },
  ],
  users: [
    { shape: 'path', d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' },
    { shape: 'path', d: 'M16 3.128a4 4 0 0 1 0 7.744' },
    { shape: 'path', d: 'M22 21v-2a4 4 0 0 0-3-3.87' },
    { shape: 'circle', cx: '9', cy: '7', r: '4' },
  ],
  qr_code: [
    { shape: 'rect', width: '5', height: '5', x: '3', y: '3', rx: '1' },
    { shape: 'rect', width: '5', height: '5', x: '16', y: '3', rx: '1' },
    { shape: 'rect', width: '5', height: '5', x: '3', y: '16', rx: '1' },
    { shape: 'path', d: 'M21 16h-3a2 2 0 0 0-2 2v3' },
    { shape: 'path', d: 'M21 21v.01' },
    { shape: 'path', d: 'M12 7v3a2 2 0 0 1-2 2H7' },
    { shape: 'path', d: 'M3 12h.01' },
    { shape: 'path', d: 'M12 3h.01' },
    { shape: 'path', d: 'M12 16v.01' },
    { shape: 'path', d: 'M16 12h1' },
    { shape: 'path', d: 'M21 12v.01' },
    { shape: 'path', d: 'M12 21v-1' },
  ],
  link: [
    { shape: 'path', d: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71' },
    { shape: 'path', d: 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' },
  ],
  scan_line: [
    { shape: 'path', d: 'M3 7V5a2 2 0 0 1 2-2h2' },
    { shape: 'path', d: 'M17 3h2a2 2 0 0 1 2 2v2' },
    { shape: 'path', d: 'M21 17v2a2 2 0 0 1-2 2h-2' },
    { shape: 'path', d: 'M7 21H5a2 2 0 0 1-2-2v-2' },
    { shape: 'path', d: 'M7 12h10' },
  ],
  puzzle: [
    {
      shape: 'path',
      d: 'M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z',
    },
  ],
  history: [
    { shape: 'path', d: 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8' },
    { shape: 'path', d: 'M3 3v5h5' },
    { shape: 'path', d: 'M12 7v5l4 2' },
  ],
  wifi_off: [
    { shape: 'path', d: 'M12 20h.01' },
    { shape: 'path', d: 'M8.5 16.429a5 5 0 0 1 7 0' },
    { shape: 'path', d: 'M5 12.859a10 10 0 0 1 5.17-2.69' },
    { shape: 'path', d: 'M19 12.859a10 10 0 0 0-2.007-1.523' },
    { shape: 'path', d: 'M2 8.82a15 15 0 0 1 4.177-2.643' },
    { shape: 'path', d: 'M22 8.82a15 15 0 0 0-11.288-3.764' },
    { shape: 'path', d: 'm2 2 20 20' },
  ],
  clock: [
    { shape: 'circle', cx: '12', cy: '12', r: '10' },
    { shape: 'polyline', points: '12 6 12 12 16 14' },
  ],
  circle_alert: [
    { shape: 'circle', cx: '12', cy: '12', r: '10' },
    { shape: 'line', x1: '12', x2: '12', y1: '8', y2: '12' },
    { shape: 'line', x1: '12', x2: '12.01', y1: '16', y2: '16' },
  ],
  info: [
    { shape: 'circle', cx: '12', cy: '12', r: '10' },
    { shape: 'path', d: 'M12 16v-4' },
    { shape: 'path', d: 'M12 8h.01' },
  ],
  eye: [
    {
      shape: 'path',
      d: 'M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0',
    },
    { shape: 'circle', cx: '12', cy: '12', r: '3' },
  ],
  trash_2: [
    { shape: 'path', d: 'M3 6h18' },
    { shape: 'path', d: 'M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6' },
    { shape: 'path', d: 'M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2' },
    { shape: 'line', x1: '10', x2: '10', y1: '11', y2: '17' },
    { shape: 'line', x1: '14', x2: '14', y1: '11', y2: '17' },
  ],
  check: [{ shape: 'path', d: 'M20 6 9 17l-5-5' }],
  sun_moon: [
    { shape: 'path', d: 'M12 8a2.83 2.83 0 0 0 4 4 4 4 0 1 1-4-4' },
    { shape: 'path', d: 'M12 2v2' },
    { shape: 'path', d: 'M12 20v2' },
    { shape: 'path', d: 'm4.9 4.9 1.4 1.4' },
    { shape: 'path', d: 'm17.7 17.7 1.4 1.4' },
    { shape: 'path', d: 'M2 12h2' },
    { shape: 'path', d: 'M20 12h2' },
    { shape: 'path', d: 'm6.3 17.7-1.4 1.4' },
    { shape: 'path', d: 'm19.1 4.9-1.4 1.4' },
  ],
  x: [
    { shape: 'path', d: 'M18 6 6 18' },
    { shape: 'path', d: 'm6 6 12 12' },
  ],
  pencil: [
    {
      shape: 'path',
      d: 'M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z',
    },
    { shape: 'path', d: 'm15 5 4 4' },
  ],
  share_2: [
    { shape: 'circle', cx: '18', cy: '5', r: '3' },
    { shape: 'circle', cx: '6', cy: '12', r: '3' },
    { shape: 'circle', cx: '18', cy: '19', r: '3' },
    { shape: 'line', x1: '8.59', x2: '15.42', y1: '13.51', y2: '17.49' },
    { shape: 'line', x1: '15.41', x2: '8.59', y1: '6.51', y2: '10.49' },
  ],
  copy: [
    { shape: 'rect', width: '14', height: '14', x: '8', y: '8', rx: '2', ry: '2' },
    { shape: 'path', d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' },
  ],
  chevron_right: [{ shape: 'path', d: 'm9 18 6-6-6-6' }],
  maximize_2: [
    { shape: 'path', d: 'M15 3h6v6' },
    { shape: 'path', d: 'm21 3-7 7' },
    { shape: 'path', d: 'm3 21 7-7' },
    { shape: 'path', d: 'M9 21H3v-6' },
  ],
  minimize_2: [
    { shape: 'path', d: 'm14 10 7-7' },
    { shape: 'path', d: 'M20 10h-6V4' },
    { shape: 'path', d: 'm3 21 7-7' },
    { shape: 'path', d: 'M4 14h6v6' },
  ],
  ellipsis_vertical: [
    { shape: 'circle', cx: '12', cy: '12', r: '1' },
    { shape: 'circle', cx: '12', cy: '5', r: '1' },
    { shape: 'circle', cx: '12', cy: '19', r: '1' },
  ],
  refresh_cw: [
    { shape: 'path', d: 'M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8' },
    { shape: 'path', d: 'M21 3v5h-5' },
    { shape: 'path', d: 'M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16' },
    { shape: 'path', d: 'M8 16H3v5' },
  ],
  plus: [
    { shape: 'path', d: 'M5 12h14' },
    { shape: 'path', d: 'M12 5v14' },
  ],
  /**
   * Lucide's `handshake`, for the handshake in person (until 14 Dec 2026
   * `hand_heart`, a hand that gives, not two that meet). Written from its
   * paths as remembered, not copied from the package: to compare when the
   * set is next copied. [Q, C, 14 Dec 2026]
   */
  handshake: [
    { shape: 'path', d: 'm11 17 2 2a1 1 0 1 0 3-3' },
    {
      shape: 'path',
      d: 'm14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4',
    },
    { shape: 'path', d: 'm21 3 1 11h-2' },
    { shape: 'path', d: 'M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3' },
    { shape: 'path', d: 'M3 4h8' },
  ],
  /**
   * Cumino's own, not Lucide's: a letter sealed, the back of an envelope
   * with its seal where the flap closes: what travels closed, which only
   * who it is for opens (`mail` is a letter as such). [Q, C, 14 Dec 2026]
   */
  sealed_letter: [
    { shape: 'rect', x: '2', y: '4', width: '20', height: '16', rx: '2' },
    { shape: 'path', d: 'm2.5 5.5 6.9 5.6' },
    { shape: 'path', d: 'm21.5 5.5-6.9 5.6' },
    { shape: 'circle', cx: '12', cy: '12.5', r: '2.8' },
  ],
  /**
   * Cumino's own, not Lucide's: the logo's head as a line, on the same grid
   * and stroke: the two ears, the top of the head and the chin between
   * them, the eyes, the nose; tilted as the logo is (PWA-7; the logo itself
   * is `Logo`, filled). [Q, C, 14 Dec 2026]
   */
  bell: [
    { shape: 'path', d: 'M10.268 21a2 2 0 0 0 3.464 0' },
    {
      shape: 'path',
      d: 'M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326',
    },
  ],
  check_check: [
    { shape: 'path', d: 'M18 6 7 17l-5-5' },
    { shape: 'path', d: 'm22 10-7.5 7.5L13 16' },
  ],
  chevron_down: [{ shape: 'path', d: 'm6 9 6 6 6-6' }],
  arrow_down: [
    { shape: 'path', d: 'M12 5v14' },
    { shape: 'path', d: 'm19 12-7 7-7-7' },
  ],
  circle_check: [
    { shape: 'circle', cx: '12', cy: '12', r: '10' },
    { shape: 'path', d: 'm9 12 2 2 4-4' },
  ],
  send: [
    {
      shape: 'path',
      d: 'M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z',
    },
    { shape: 'path', d: 'm21.854 2.147-10.94 10.939' },
  ],
  settings: [
    {
      shape: 'path',
      d: 'M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z',
    },
    { shape: 'circle', cx: '12', cy: '12', r: '3' },
  ],
  user_plus: [
    { shape: 'path', d: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' },
    { shape: 'circle', cx: '9', cy: '7', r: '4' },
    { shape: 'line', x1: '19', y1: '8', x2: '19', y2: '14' },
    { shape: 'line', x1: '22', y1: '11', x2: '16', y2: '11' },
  ],
  message_circle: [{ shape: 'path', d: 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z' }],
  search: [
    { shape: 'circle', cx: '11', cy: '11', r: '8' },
    { shape: 'path', d: 'm21 21-4.3-4.3' },
  ],
  cumino: [
    {
      shape: 'path',
      d: 'M8.3 5C6.4 3.8 4.1 5 3 7.8C2 10.4 1.5 13.5 1.7 16C1.8 17.7 2.7 18.8 3.8 18.7C4.3 19.8 5.8 20 6.5 19.1C7.3 18.1 7.6 16.6 7.7 15.2C7.8 13 7.8 11.2 8.3 9C8.7 7.5 9 6 8.3 5Z',
    },
    {
      shape: 'path',
      d: 'M17.7 6.9C19.4 6.1 21.3 7.3 21.8 9.7C22.3 12.2 22.4 15.1 22.1 17.6C21.8 19.3 20.8 20.2 19.8 20C19.2 21 17.8 21 17.2 20.1C16.5 19.1 16.4 17.6 16.6 16.3C16.8 14.8 17.3 13.5 17.3 12C17.3 10.8 17.2 10 17 9.1C16.8 8.1 16.9 7.3 17.7 6.9Z',
    },
    { shape: 'path', d: 'M9.3 4.2C10.4 3.2 11.9 2.8 13.4 3C15.2 3.3 16.6 4.3 17.4 5.8' },
    {
      shape: 'path',
      d: 'M8 16.2C8.3 17.3 8.9 18.2 9.8 18.7C10.7 19.2 11.8 19.2 12.8 18.7C13.9 18.1 14.9 17.2 15.9 15.8',
    },
    { shape: 'path', d: 'M10.8 9.7h.01' },
    { shape: 'path', d: 'M14.3 10.3h.01' },
    { shape: 'path', d: 'M11.3 14.2l1.5.25' },
  ],
} as const satisfies Readonly<Record<string, readonly AShape[]>>

/** A glyph's name. */
export type AGlyph = keyof typeof the_glyphs
