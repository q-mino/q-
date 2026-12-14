# Identity (U2)

Cumino's logo, its logotype, the colour that comes from them, and how they are used. It answers UX-R33 of [`review.md`](review.md) (the logo read as a ghost, had no colour and no logotype) on the brief of [`direction.md`](direction.md) § 5; the rule is PWA-7 of [`architecture.md`](../architecture.md), the words are in the [glossary](../glossary.md). The colour of § 4 is a proposal for U3, which decides the tokens. [Q, C, 14 Dec 2026]

## 1. The logo: Cumino, listening

![The logo at every size, in its colours and in one, and the signature, on Roano's paper and Lavagna's slate](identity/logo.png)

The head of Cumino, the cocker of the house, **tilted as he listens**: the ear on the high side lies on the head, the other hangs by its weight. Filled shapes on a grid of 96, drawn by hand. From the child's drawing on the blackboard (`packages/phone/assets/cumino-drawing.jpg`) it keeps what makes that drawing Cumino: the two long ears, the long muzzle, the two dots of the eyes. It does not trace its outline.

- **Why this one.** It is the only proposal that _does_ something: a dog tilts its head when someone speaks to it, and Cumino is where someone writes to you. At 16 px it is known by the two dark ears around a light face; at 512 it is a face one wants to answer. The tilt makes it this dog, not the sign of a dog.
- **In its colours**, always on its **ground** of cumin: ears in ink, face in paper, and on the muzzle the speckle of the roan coat, the motif of the themes. They are Roano's colours on cumin, and they do not change with the theme: an installed icon has one face.
- **In one colour**, that of the text around it: the ears and the face are filled, the eyes, the nose and a gap around each ear are what is behind. For a bar, an empty state, a launcher's tinted icon.
- **Two levels of detail.** The smile, the glints of the eyes and the speckle are **fine** shapes: drawn from 48 px up, left out below, where they would be noise.

## 2. The proposals

![The four proposals: listening, from the front, in profile, in chalk; each large, small, in one colour, on light and on dark](identity/proposals.png)

Four heads were drawn, in the same colours, and looked at from 16 to 512 px, on light and dark, in one colour, among other apps' icons. They stay in the gallery (`Design/Identity`, the story «The proposals of the logo») for Alessandro's review.

| Proposal                             | What it is                                                               | Why (not)                                                                                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **In ascolto** (listening), _chosen_ | The head from the front, tilted; one ear on it, one hanging              | Alive, and about what the app does; holds at 16 px; asymmetric, so it is recognised as itself                                              |
| **Di fronte** (from the front)       | The same head, straight, the two ears alike                              | The steadiest at 16 px, and the most like every other dog's face: correct, and still                                                       |
| **Di profilo** (in profile)          | The head in profile, looking up, one long ear over the cheek             | The most elegant large; at 24 px and below the muzzle becomes a spike and the eye is lost, and a profile looks away from who opens the app |
| **Col gesso** (in chalk)             | The child's drawing made bold: the ears two loops of a line, a long face | The nearest to the drawing, and it keeps the weakness UX-R33 found in the outline: at small sizes the loops read as handles, not as ears   |

## 3. The logotype and the signature

The **logotype** is the word «Cumino» drawn as one line of a constant width with round ends: a capital and five letters of the same height, built from the same arcs. It is a drawing, so the brand asks for no font file (the first visit already costs 807 requests). The dot of the i is the **seed**: a seed of cumin, the one place of the word that takes the colour. It is turned only a little: turned more, it reads as an accent («Cumíno»).

The **signature** is the logo beside the logotype, the space between them a third of the logo's side, the logotype as tall as 58% of the logo. The logotype is in the ink of the page (ink on Roano, chalk on Lavagna); the logo keeps its colours.

## 4. The colour: cumin

The ground of the logo is **`#bf7f2e`**: the colour of ground cumin, toasted, more gold than the brown of today's `--cumin` (`#8a5a2b`). It was chosen as the tone that carries both the ears and the face: ink on it is 4.7:1, paper on it 3.2:1, and it stands on Roano's paper (3.2:1) and on Lavagna's slate (4.9:1) alike, so the icon needs no dark variant. Among other apps' icons it is a colour nobody else has: the greens and blues of messengers are cold, this is the one warm tile.

**Proposed to U3** (values measured as `pnpm contrast` measures; U3 decides the names and the roles):

| Role                                                                                        | Roano                      | Lavagna   | Measured                                                                                                                      |
| ------------------------------------------------------------------------------------------- | -------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Cumin as a fill**: the first gesture, the send, the badge of the unread, what is selected | `#bf7f2e`                  | `#bf7f2e` | On paper 3.2, on raised paper 3.3; on slate 4.9, on raised slate 4.4 (a graphic: 3:1). Not on `--paper-sunken` in Roano (2.8) |
| **What is written on that fill**                                                            | `#27221e` (the logo's ink) | `#27221e` | 4.7:1 in both themes: a dark label on cumin, as the ears on the tile. Paper on it is 3.2: not for text                        |
| **Cumin as ink**: a link, a quiet gesture's word, an outline                                | `#905d1d`                  | `#dfa862` | Roano: 5.3 on paper, 5.6 raised, 4.7 sunken. Lavagna: 7.8 on slate, 6.9 raised, 8.3 sunken                                    |
| **A tint of cumin**: her bubble, a row selected                                             | `#f1e5d3`                  | `#423726` | Ink on it 12.7 and 9.6; soft ink 5.7 and 5.8                                                                                  |

The idea that comes from the logo: **what is filled with cumin looks like the tile**, the same gold in both themes with dark ink on it, instead of a brown with a light label in Roano and a sand with a dark one in Lavagna. One colour to recognise, on the icon, on the send and on the badge. The three other values are the same hue (33°), darker or lighter for what must be read.

The logo's own colours are tokens already (`--logo-ground`, `--logo-face`, `--logo-ear`, `--logo-speckle`), the same in both themes; a test keeps them equal to the data's.

## 5. Rules of use

- **Space around.** A quarter of the logo's side stays free on every side, of the logo alone and of the signature (the gallery's story «The space around» draws it).
- **Smallest sizes.** In its colours: 16 px (a tab's icon), without the fine shapes below 48 px. In one colour: 20 px (below, the gap around the ears closes). The logotype: 14 px tall. The signature: the logo at 24 px.
- **On what.** In its colours it carries its ground with it, so it stands on any paper of the two themes except Roano's sunken paper; never on a photograph or on cumin itself (use it in one colour there, in ink). In one colour, the place tells it what is behind it (`--logo-behind`) when that is not the paper.
- **The tile's corners** are 22.4% of its side. Where something else rounds or cuts it (a launcher, iOS), the file has a ground square or to the edges, and the head stays inside the safe circle.
- **Do not**: redraw or straighten the head (the tilt is the logo); change the colours of its parts, or put it in its colours without its ground; stretch, turn, outline or shadow it; set «Cumino» in a font beside the logo in place of the logotype; use the seed alone as a sign; put the logo where a contact's face goes (a face is a person's, and one of the eight colours of a face is near cumin).
- **The name.** The names and the logo are Alessandro's trademarks ([`TRADEMARK.md`](../../TRADEMARK.md)): a fork takes another name and another logo.

## 6. Where it is, and what is left

![The icons as a launcher shows them: the tile, the maskable one whole and cut to a circle and a squircle, the one in one colour tinted, iOS's, the favicon](identity/icons.png)

| Where             | What                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| The data          | `packages/adapters-common/src/logo/`: the head, the logotype, the colours, the grounds; `the_svg_of_the_logo` for files                     |
| The design        | `Logo`, `Logotype`, `Signature` (`adapters-web/src/design/logo.tsx`), the glyph `cumino` (the head as a line), `handshake`, `sealed_letter` |
| The installed app | `favicon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `icon-monochrome-512.png`, `apple-touch-icon.png`; the manifest     |
| The app           | The first card of the introduction shows the logo; the handshake in person has its glyph                                                    |
| The relay's page  | The signature at the top of `/assistente`, the logo as the page's icon (it needs a deploy of the relay: U5)                                 |
| The repository    | The signature at the top of the README (`packages/phone/assets/signature.svg`, and `-on-dark`)                                              |
| The gallery       | `Design/Identity`: the proposals, every size, one colour, the logotype and the signature, the icons, the space around                       |

**Left to the parts that follow**: the splash written in `index.html` and the welcome (U4: `Signature`, large, on the theme's paper); the mark in the home's bar and in the empty states (U3's `Bar` and empty state, U4: `Logo` in one colour); the tokens of § 4 (U3); the relay's page on the tokens and its deploy (U5); the installed icon looked at on a real phone, with a themed launcher (U6).
