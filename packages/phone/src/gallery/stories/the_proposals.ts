// The proposals of Cumino's logo that were not chosen (PWA-7), kept for the
// gallery's story of the identity: the head from the front, in profile, and
// in chalk (the nearest to the child's drawing: the ears two loops of a
// line, the face long and filled). Drawn by hand on the logo's grid, as the
// chosen one, `adapters-common`'s `the_head`. [Q, C, 14 Dec 2026]

import type { AHeadDrawn } from '@q-mino/adapters-common'

/** The head from the front: the same drawing as the chosen one before it tilts, its two ears alike. */
export const from_the_front: AHeadDrawn = {
  radius: 48.8,
  shapes: [
    {
      shape: 'area',
      part: 'face',
      d: 'M48 10C63 10 73 20 73 34C73 43 69.5 49 66.5 55C63.5 62 62 68 58 72C55 75 51.5 76 48 76C44.5 76 41 75 38 72C34 68 32.5 62 29.5 55C26.5 49 23 43 23 34C23 20 33 10 48 10Z',
    },
    {
      shape: 'area',
      part: 'ear',
      d: 'M29.5 20C20.5 16.5 11.5 23 8.5 35C5.5 47 5 61 7.6 72C9 79.5 13.5 83.6 18 82.8C20.5 87 27 87.2 29.6 83C32.6 78.5 33 72 32.4 66C32 62 31.6 60 31 57C29.5 48 29 42 30.2 35.5C31.3 29 33 23.5 29.5 20Z',
    },
    {
      shape: 'area',
      part: 'ear',
      d: 'M66.5 20C75.5 16.5 84.5 23 87.5 35C90.5 47 91 61 88.4 72C87 79.5 82.5 83.6 78 82.8C75.5 87 69 87.2 66.4 83C63.4 78.5 63 72 63.6 66C64 62 64.4 60 65 57C66.5 48 67 42 65.8 35.5C64.7 29 63 23.5 66.5 20Z',
    },
    { shape: 'dot', part: 'feature', cx: 38.5, cy: 40.5, r: 4 },
    { shape: 'dot', part: 'feature', cx: 57.5, cy: 40.5, r: 4 },
    {
      shape: 'area',
      part: 'feature',
      d: 'M40.5 55.5C40.5 52 44 50.5 48 50.5C52 50.5 55.5 52 55.5 55.5C55.5 59.5 51.5 63 48 63C44.5 63 40.5 59.5 40.5 55.5Z',
    },
    {
      shape: 'line',
      part: 'feature',
      d: 'M48 62.5L48 66.5M41.5 67C43 70.8 47 70.3 48 66.5C49 70.3 53 70.8 54.5 67',
      width: 2.3,
      fine: true,
    },
    { shape: 'dot', part: 'glint', cx: 39.9, cy: 39.1, r: 1.2, fine: true },
    { shape: 'dot', part: 'glint', cx: 58.9, cy: 39.1, r: 1.2, fine: true },
    { shape: 'dot', part: 'speckle', cx: 35.5, cy: 57, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 37.5, cy: 61.5, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 33.8, cy: 52.5, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 60.5, cy: 57, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 58.5, cy: 61.5, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 62.2, cy: 52.5, r: 1.1, fine: true },
  ],
}

/** The head in profile, looking a little up: one ear, long over the cheek, the muzzle square. */
export const in_profile: AHeadDrawn = {
  radius: 45.5,
  shapes: [
    {
      shape: 'area',
      part: 'face',
      d: 'M30.7 8.7C43.5 6.1 54.7 11.8 59.6 22.8C61 26.1 63.8 27.8 67.4 28.4C72.5 29.3 79.6 29.4 83.5 32.4C86.3 35.1 86.8 39.1 85.7 42.3C86.3 47.2 84.4 52 78.6 54.2C72.4 57 65.9 57.8 60 58.5C57.8 65.3 50.4 70.8 42.5 71.7C26.6 73.7 14.9 61 12.7 43.1C10.6 25.3 18.9 11.2 30.7 8.7Z',
    },
    {
      shape: 'area',
      part: 'ear',
      d: 'M34.3 13.3C22 11.8 11.2 22.2 9.5 37.5C8.3 51.8 10.2 67.6 15.5 78.1C18.9 85.2 25.3 87.9 30.5 85.3C34.6 89.8 43.5 88.2 46.8 82.3C50.5 75.8 52 67.5 50.7 58.6C49.8 52.7 49.6 51.7 48.7 48.8C46 39.1 45.4 30.1 43.4 22.3C42.1 16.9 38.9 13.7 34.3 13.3Z',
    },
    { shape: 'dot', part: 'feature', cx: 56.3, cy: 28.7, r: 3.8 },
    {
      shape: 'area',
      part: 'feature',
      d: 'M76.2 30.6C80 29.1 85.7 31.7 86.7 36.1C87.5 39.5 84.1 41.9 81 41.3C77.4 40.7 74.8 35.3 76.2 30.6Z',
    },
    {
      shape: 'line',
      part: 'feature',
      d: 'M83.8 47C79.2 50.6 72.8 51.9 67.5 50',
      width: 2.3,
      fine: true,
    },
    { shape: 'dot', part: 'glint', cx: 57.4, cy: 27.3, r: 1.15, fine: true },
    { shape: 'dot', part: 'speckle', cx: 68.5, cy: 37.3, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 64.9, cy: 41.3, r: 1.1, fine: true },
    { shape: 'dot', part: 'speckle', cx: 70.6, cy: 42.1, r: 1.1, fine: true },
  ],
}

/** The head in chalk: the child's drawing made bold, the ears two loops of a thick line, the face long. */
export const in_chalk: AHeadDrawn = {
  radius: 47.8,
  shapes: [
    {
      shape: 'line',
      part: 'ear',
      d: 'M41.8 14.2C27.7 9.9 14.8 20.4 11.5 39.2C8.3 56.9 9.8 73.7 18.1 75.7C24.5 77.2 27.9 69.9 29 61',
      width: 7.5,
    },
    {
      shape: 'line',
      part: 'ear',
      d: 'M62.6 16.7C77.3 16 87.3 29.3 85.9 48.3C84.7 66.3 79.3 82.3 70.7 82.2C64.2 82.1 62.6 74.2 63.7 65.2',
      width: 7.5,
    },
    {
      shape: 'area',
      part: 'face',
      d: 'M52.7 11C62.2 12.1 66.8 19.8 65.5 30.2C64 42.6 60.5 54.3 58.8 64.1C57 75 53.9 87.7 43.5 86.4C33.1 85.1 33.2 72.1 34 61.1C34.7 51.1 34.2 38.9 35.7 26.5C37 16.1 43.3 9.8 52.7 11Z',
    },
    { shape: 'dot', part: 'feature', cx: 44.3, cy: 33.1, r: 3.1 },
    { shape: 'dot', part: 'feature', cx: 55.6, cy: 34.5, r: 3.1 },
    {
      shape: 'area',
      part: 'feature',
      d: 'M39.4 73.8C39.7 71.3 42.5 70 45.5 70.3C48.4 70.7 50.8 72.7 50.5 75.2C50.2 78 47.4 79.2 44.4 78.9C41.4 78.5 39 76.6 39.4 73.8Z',
    },
  ],
}
