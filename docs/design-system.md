# The design system (U3)

How Cumino is drawn: the foundations (colour, type, space, shape, elevation, movement, glyphs), the components with their states, how they are used, and what the kernel gives an extension to draw with. It answers the findings of [`ux/review.md`](ux/review.md) given to U3, on the direction of [`ux/direction.md`](ux/direction.md) and with the identity of [`ux/identity.md`](ux/identity.md). The rules are WEB-26, WEB-27, WEB-30, WEB-34 and WEB-35 of [`architecture.md`](architecture.md); the words are in the [glossary](glossary.md). [Q, C, 13 Dec 2026]

- **Where it is**: `packages/adapters-web/src/design/` (the components, `@q-mino/adapters-web/design`) and `design/styles/` (`reset.css`, `tokens.css`, `layout.css`, `components.css`).
- **How to look at it**: the gallery (`pnpm gallery`, `galleria.html` on the test site): the groups `Foundations` and `Design`, every story in Roano and in Lavagna side by side. `pnpm screens` photographs it as an Android phone; `pnpm screens --targets` measures what she can tap; `pnpm contrast` measures the colours.
- **What it is not**: a kit to import. The kernel's screens use the components; an extension's part draws with plain elements and the look's tokens and classes (§ 6).

## 1. Principles

The eight of the direction (`ux/direction.md` § 2) are the system's. Those that decide a form here:

1. **Familiar first, Cumino inside.** A bar with an arrow, a list of faces, bubbles, a round send: the shapes of a messenger, in Roano and Lavagna. No colour, glyph or ground of anyone else's.
2. **One cumin.** The accent is the logo's ground, the same in both themes. It is scarce: one filled gesture per screen, the send, the badge of the unread, what is hers (a tint). Everything else is ink.
3. **Role, not value.** A component names a role (`--ink-soft`, `--paper-raised`), never a colour or a size. A value outside the tokens is a fault of the look.
4. **Every state is designed, by one mechanism.** At rest, under her pointer, under her finger, with the keyboard, off, waiting, faulty: every component has them, and they are drawn the same way everywhere (§ 2.9).
5. **Silence is a state, not an error.** A wait is ochre and calm; the fault's red is for what broke or deletes.
6. **One mark for an extension, as quiet as its place.** Three weights (§ 5.3); never a ground of a whole screen.
7. **For everyone, measured.** AA by a test, 48 px by a measure, a ring for the keyboard, text that grows, no movement for whom asks none.

## 2. Foundations

Every value is a token of `tokens.css`, by the name of its role. Colours are `light-dark(Roano, Lavagna)`: they follow the element's `color-scheme` (the phone's, the theme she chose, a frame of the gallery).

### 2.1 Colour

![The colours by role in the gallery, each pair of an ink and its ground with its contrast measured where it is drawn, in Roano and in Lavagna](design-system/colour.webp)

Ratios are WCAG's, Roano / Lavagna, as `pnpm contrast` measures them (360 pairs: a text 4.5:1, a graphic or a control's edge 3:1, and the texts again under the veils of § 2.9).

**The grounds**, by level.

| Token              | Roano     | Lavagna   | For                                                                        |
| ------------------ | --------- | --------- | -------------------------------------------------------------------------- |
| `--paper`          | `#fbf8f3` | `#1b2023` | The page, the bar, a conversation                                          |
| `--paper-raised`   | `#ffffff` | `#242a2e` | What is raised over it: a card, a field, their bubble                      |
| `--paper-sunken`   | `#f0ebe3` | `#151a1c` | What is sunk into it: a day's heading, a code, a notice                    |
| `--paper-floating` | `#ffffff` | `#2a3035` | What floats over everything: a menu, a sheet, a question (with its shadow) |

**The inks.**

| Token         | Roano     | Lavagna   | On `--paper` | For                                                                                         |
| ------------- | --------- | --------- | ------------ | ------------------------------------------------------------------------------------------- |
| `--ink`       | `#27221e` | `#ebe9e3` | 14.9 / 13.5  | What is read first                                                                          |
| `--ink-soft`  | `#5f5751` | `#b3b7b8` | 6.7 / 8.1    | What is read second: a detail, an hour, a glyph beside words                                |
| `--ink-faint` | `#6f665e` | `#9aa0a2` | 5.3 / 6.2    | What is read last: a placeholder, a caption. AA on the four papers (≥ 4.7); never on a tint |
| `--roan-edge` | `#8e857c` | `#808e95` | 3.4 / 4.9    | The edge of a control (a field, a switch's track): 3:1 on the four papers                   |
| `--roan-line` | `#d6cec4` | `#384147` | decorative   | A hairline between rows; never what tells a component                                       |
| `--focus`     | `#1f5fbf` | `#8cb4ff` | 5.8 / 7.9    | The ring of the keyboard                                                                    |

**Cumin, the one accent.** The two cumins of U2 are one: `--cumin` is `--logo-ground` (a test keeps them equal), so what is filled with cumin looks like the installed icon.

| Token          | Roano     | Lavagna   | Measured                                                 | For                                                                                               |
| -------------- | --------- | --------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `--cumin`      | `#bf7f2e` | `#bf7f2e` | on paper 3.2 / 4.9, raised 3.3 / 4.4, floating 3.3 / 4.0 | A fill: the first gesture, the send, the badge, a switch on. Never on sunken paper (2.8 in Roano) |
| `--on-cumin`   | `#27221e` | `#27221e` | 4.7                                                      | What is written on that fill (the logo's ears)                                                    |
| `--cumin-ink`  | `#85551a` | `#dfa862` | on paper 6.0 / 7.8                                       | Cumin as ink: a link, a quiet gesture's words, a radio chosen, an hour unread                     |
| `--cumin-tint` | `#f1e5d3` | `#423726` | ink on it 12.7 / 9.6, soft ink 5.7 / 5.7                 | Her bubble (`--bubble-mine`), the line where the unread begin, a selection                        |

**How things stand.** Each an ink (the glyph, a word) and a tint (the ground of what tells it); the words stay in `--ink`.

| Role    | Ink (Roano / Lavagna) | Tint                  | Ink on paper | Ink on its tint | Said of                                                           |
| ------- | --------------------- | --------------------- | ------------ | --------------- | ----------------------------------------------------------------- |
| done    | `#3f6a2a` / `#a3d08e` | `#e4eedb` / `#26331f` | 6.0 / 9.4    | 5.3 / 7.6       | What ended well, when it must stay told                           |
| waiting | `#6b5a1f` / `#d9c27a` | `#f3ebcf` / `#37311d` | 6.4 / 9.4    | 5.7 / 7.4       | A wait, the network, a silence: calm                              |
| fault   | `#9e2f1c` / `#f29c88` | `#f7e3dd` / `#3b2622` | 6.9 / 7.7    | 5.9 / 6.7       | What broke. `--danger`, the same red, is the gesture that deletes |
| info    | `#3f5f80` / `#a3c0dc` | `#e1e9f1` / `#232e39` | 6.3 / 8.7    | 5.4 / 7.3       | What is told for her to know                                      |

**The hue of an extension** (EXT-16, WEB-30): sage, another than cumin. `--extension-ink` (`#2e5a50` / `#a5d3c6`, 7.4 / 10.0 on paper): the mark's words and glyph. `--extension-edge` (`#5b7f76` / `#6f9d91`, 4.2 / 5.4): the line beside what is an extension's. `--extension-raised` (`#dfeae5` / `#27403a`): the ground of its action on a screen of the kernel's (its ink on it 6.3 / 6.8). `--extension-paper` (`#eef3f0` / `#1e2a28`): a paper a shade apart, for a part that wants one; never a whole screen.

**A conversation**: `--bubble-mine` (the tint of cumin), `--bubble-theirs` (raised paper). In both, the words are `--ink`, the hour and the stage `--ink-soft` (≥ 5.7), what did not leave `--fault` (≥ 5.5).

**The eight colours of a face**: `--face-cumin`, `-brick`, `-plum`, `-slate`, `-sea`, `-sage`, `-moss`, `-ochre`, with `--on-face` for the initial (≥ 4.6:1 on each, in both themes; each ≥ 3:1 on the papers). Deep in Roano with a light initial, light in Lavagna with a dark one: the hue is the person's, not the lightness.

**Others**: `--qr-paper`, `--qr-ink` (a QR is dark on white in both themes); `--logo-*` (the logo's own, PWA-7); `--veil` (under a question or a sheet); `--speckle` and `--speckle-faint` (the roan's coat: the sign of a flaw, and the ground of an empty place).

**Do not**: write a colour; put a fill of cumin on sunken paper; write `--ink-faint` on a tint; tell a state by its colour alone (always a glyph or a word with it); use sage for something of the kernel's, or cumin for an extension's gesture beside the kernel's (§ 6.3).

### 2.2 Type

The system's faces (`--font`: no file on the first visit), and `--font-fixed` for what a machine wrote (an address, a version, a fault's reason). Six roles, not sizes; three weights (`--weight-regular` 400, `--weight-strong` 600, `--weight-display` 700 for the display only); three line heights (`--line` 1.5, `--line-snug` 1.35, `--line-tight` 1.25).

| Token            | Size                                        | Weight, line | For                                                     |
| ---------------- | ------------------------------------------- | ------------ | ------------------------------------------------------- |
| `--text-display` | `clamp(1.625rem, 1.4rem + 1.2vw, 2.125rem)` | 700, tight   | The welcome, the first screen's question                |
| `--text-title`   | `clamp(1.25rem, 1.2rem + 0.3vw, 1.375rem)`  | 600, tight   | The bar, a sheet, a question, an empty place            |
| `--text-body`    | `1rem`                                      | 400, 1.5     | What is read; a row's title (600)                       |
| `--text-detail`  | `0.875rem`                                  | 400, snug    | The second line: a row's line, a hint, a notice         |
| `--text-label`   | `0.9375rem`                                 | 600, tight   | A gesture's words, a field's label, a section's heading |
| `--text-caption` | `0.8125rem`                                 | 400, snug    | An hour, a stage, a count, a credit                     |

- **Sizes are `rem`**: they follow the browser's own size. Nothing in the look is in `px` but a hairline and a shadow.
- **The size of the text she chooses** (UX-R29): every role is multiplied by `--text-scale`, said by `data-text-size` on the root (or on any element, for what it holds): none (1), `large` (1.15), `larger` (1.3). Only the type grows, as a phone's own setting does; the spaces and the targets stay. The setting itself (a screen, her node keeping it) is U4's.
- `time` has figures of one width; headings balance their lines.
- The names before the roles (`--text-s`, `-m`, `-l`, `-xl`) still resolve, for the parts written on them; new code uses the roles.

**The face of the type is the system's** [Q, C, 13 Dec 2026]. Measured on the first visit of the app as built: 902 modules preloaded, 3.5 MB of JavaScript before compression, 76 kB of CSS in 6 files (18 kB gzipped). A face of Cumino's own would add one request and, for a Latin subset of a variable face, some tens of kB; that weight was **not measured**: no font file is in the repository, and fetching one is a download that waits for Alessandro. The logotype already gives the name its drawing without a font. Left as a choice for A (the PR, "Choices for A").

### 2.3 Space and measures

![The roles of the type, the type at its largest size, the radii, the measures, the shadows, the eight colours of a face](design-system/type-and-shape.webp)

| Token                          | Value                           | For                                                                         |
| ------------------------------ | ------------------------------- | --------------------------------------------------------------------------- |
| `--space-1` … `--space-3`      | 0.25, 0.5, 0.75 rem             | Inside a component                                                          |
| `--space-4` … `--space-7`      | `clamp()` from 1, 1.5, 2, 3 rem | Between components, around a place; they grow with the screen               |
| `--gutter`                     | 1 rem                           | The page's side space                                                       |
| `--tap`                        | 3 rem (48 px)                   | The least side of everything she taps                                       |
| `--bar`                        | 3.5 rem (56 px)                 | The bar; a plain row, a switch, a choice                                    |
| `--row`                        | 4.5 rem (72 px)                 | A person's row                                                              |
| `--measure`                    | 40 rem                          | The widest a screen is read at                                              |
| `--glyph-s`, `-m`, `-l`, `-xl` | 1, 1.25, 1.5, 3 rem             | A glyph in a line of detail, beside words, alone in a gesture, as a picture |

### 2.4 Shape

`--radius-xs` 0.25 rem (the corner of a bubble by its tail), `--radius-s` 0.5 (a chip, a code), `--radius-m` 0.75 (a field, a card, a notice, a menu), `--radius-l` 1.125 (a bubble, a question, the floating gesture), `--radius-xl` 1.75 (a sheet's top), `--radius-round` (a face, a badge, a gesture).

A list is flat rows with hairlines; a card is for one object; a frame is never drawn around what an extension brings.

### 2.5 Elevation

A shadow only under what floats, on `--paper-floating`. `--shadow-raised`: a hair, for what must part from its ground by more than a line (a QR). `--shadow-floating`: a menu, the floating gesture, a passing word, a proposal. `--shadow-lifted`: a sheet, a question. In Lavagna a shadow hardly reads: the floating paper is lighter.

### 2.6 Movement

`--duration-short` 120 ms (a touch answered: a veil, a switch), `--duration-medium` 220 ms (what comes or goes: a menu, a question, a screen, a slot to the whole screen), `--duration-long` 320 ms (what crosses the screen: a sheet). `--ease-out` for what comes, `--ease-in` for what goes, `--ease-in-out` for what moves in place. What comes appears and rises or grows a little (`appear`, `pop`, `rise`, `rise-whole`, `arrive`). With `prefers-reduced-motion` the durations are 0; the screenshots ask it, so that a shot is never of something on its way.

**Do not**: move what she did not touch; loop (the ring of a gesture that waits is the one exception); write a duration.

### 2.7 Glyphs

Lucide's (ISC), copied as data in `glyphs.ts` (no dependency), drawn by `Icon` with the stroke of its text; plus Cumino's own three (`cumino`, `handshake`, `sealed_letter`, PWA-7). The set: arrows and chevrons, `user`, `users`, `user_plus`, `mail`, `message_circle`, `send`, `bell`, `search`, `settings`, `qr_code`, `scan_line`, `link`, `share_2`, `copy`, `pencil`, `trash_2`, `plus`, `x`, `check`, `check_check`, `circle_check`, `clock`, `circle_alert`, `info`, `eye`, `history`, `wifi_off`, `refresh_cw`, `sun_moon`, `book_open`, `ellipsis_vertical`, `maximize_2`, `minimize_2`, and `puzzle`, the sign of an extension. A glyph beside its word is decoration; alone, it is named for a screen reader (`named`). A new glyph is copied from Lucide with its name in snake case.

### 2.8 Layout

- **Grid for the structure, flex for things in a line.** Every flexible column is `minmax(0, 1fr)` (WEB-31, a test).
- **A screen is a container** (`container: screen / inline-size`): what changes with the width asks the container, never the window, so a component fits a phone, a wide window (one column up to `--measure`) and a narrow place alike. One step: from 30 rem the gestures of a screen's foot stand side by side.
- **Subgrid where pieces of two owners line up**: a person's row gives its areas to the part of an extension (§ 4, `PersonRow`).
- **Logical properties** everywhere (`inline`, `block`); `env(safe-area-inset-*)` at the top of a bar and the bottom of what is held there.

### 2.9 States

One mechanism for everything she touches: a **veil** over the component's own ground (`--state`, drawn as a second background).

| State             | How it is drawn                                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| At rest           | The component                                                                                                                                          |
| Under her pointer | `--hover`, a veil of ink (5% / 6%); on a fill of cumin `--hover-on-fill`, on a face `--hover-on-face`. Only where there is a pointer (`hover: hover`)  |
| Under her finger  | `--press` (10%); on a fill `--press-on-fill`, on a face `--press-on-face`: a text on a fill gains contrast under her finger, never loses it (measured) |
| With the keyboard | The ring: 2 px of `--focus`, 2 px away (inside a row). On everything, by the reset; never after a tap (`:focus-visible`)                               |
| Off               | Drawn at 45%, and does nothing                                                                                                                         |
| Waiting           | Off, with a ring that turns before its words, which say what it waits for («Accendo Messaggi…»)                                                        |
| Faulty            | The edge and a line under it in `--fault`, said at once to a screen reader                                                                             |

A component that is on a fill says its own veils (`--its-hover`, `--its-press`). The gallery draws the states still, with the same veil and ring (`InItsStates`).

### 2.10 Targets

Everything she taps takes her finger for 48 px across its middle, in width and in height (`--tap`). What is drawn smaller has a larger target: a glyph alone is a round 48 px; a face on a row has a target around it; a row's title, a switch's or a choice's control take the whole line. `pnpm screens --targets` measures it in the gallery by asking the page what is under each point, and lists what falls short (`--strict` fails the run). Since U5 it lists none: messaging's gestures are the look's (a bubble a finger tall in a run too, § 3).

## 3. Components

One static class each; its parts by `data-part`; its kind by `data-kind`; its case by `data-state`; never a class or a style chosen in code. The Preact components are in `design/`; the anatomy below is also what a part of an extension writes by hand (§ 6), where the class is marked **given**.

### What she taps

![Gestures in every state: primary, secondary, quiet, a glyph alone, the floating gesture, an action of an extension](design-system/gestures.webp)

**`Gesture`** `.gesture` (given) — a button: `button.gesture[data-kind][data-shape][data-state]` › glyph, `[data-part='words']`, a badge.

- Kinds: `primary` (filled with cumin: **one per screen**), `secondary` (edged), `quiet` (its words in cumin's ink; a glyph alone in ink), `dangerous` (what deletes), `floating` (the first gesture of a screen that is a list, at the bottom end, over it), `extension` (an action of an extension's on a screen of the kernel's, in its hue: the kernel draws it).
- Shape: `words`, or `glyph` (its glyph alone, round, its words still said to a screen reader).
- States: `ready`, `off`, `waiting` (`aria-busy`).
- Use: the first gesture at the bottom, in the screen's foot or floating; `quiet` for a way out. Do not: two filled gestures on a screen; what deletes beside the first gesture; a glyph alone outside a bar or a row's end; a wait told as «In corso…».

**`.tap`** (given) — a small glyph with a finger's target: `button.tap` › a glyph. For a gesture inside a part's own drawing.

**`Switch`** `.switch` (given) — on or off, at once: `label.switch` › `[data-part='words']` (`label`, `detail`), `input[type=checkbox][role=switch]`. The whole line is the target. For what is turned (an extension, an offer to a contact); not for a choice that waits for a confirmation.

**`Choices`** `.choices`, `.choice` (given) — one answer among a few: `fieldset.choices` › `legend`, `label.choice` › `input[type=radio]`, `[data-part='name']`, `[data-part='detail']`.

**`Field`** `.field` (given) — what she writes: `label.field[data-state='fine'|'faulty']` › `[data-part='label']`, `input` or `textarea` (it grows with what she writes), `[data-part='hint']` or `[data-part='fault']` (an alert). Read only, a text to copy; inert, drawn and taking nothing. The label is always there; a placeholder is an example, AA (`--ink-faint`), never the label.

### Where she is

**`Screen`** `.screen` — the grid of a screen: the strip, the **bar**, the body, the floating gesture, the foot's gestures (held at the bottom). Its case in `data-state`.

**`Bar`** `.bar` — the head of a screen, kept at its top (56 px): `header.bar` › `[data-part='lead']` (the gesture back, **its glyph alone, an arrow**; on the home the logo), `[data-part='about']` (a face, `h1`, a line of detail; tapped if it opens something), `[data-part='end']` (at most two gestures of a glyph alone and a menu, or the corner). The title is the subject («Bruno»), not the kind of screen («Un contatto»). The title takes the focus when a screen opens, with no ring.

**`Menu`** `.menu` — a few entries over the screen by its top end (a popover the browser closes). For what she does rarely; never the first gesture, never an entry that closes it.

**`Sheet`** `.sheet` (given) — what rises from the bottom and holds the screen: `dialog.sheet` › `h2`, content, `[data-part='gestures']`. A tap outside, Escape and Android's back close it. For a choice among a few ways (a new contact: in person, at a distance), the details of one thing (a message), a notice to read before a yes.

**`Question`** `.question` — what the app asks before it goes on: a `confirmation` (modal, in the middle: before what cannot be undone) or a `proposal` (at the bottom, the screen goes on: an update ready).

### People and lists

![The bar of the home, a list of chats in Roano and Lavagna, a screen with the floating gesture, an empty state, a sheet](design-system/home.webp)

**`Face`** `.face` (given) — a person's face: `span.face[data-colour][data-size]` › her initial (a glyph for no name); a `button.face` when tapped, with a target around it. The colour is taken from the bond (`the_colour_of_a_face(bond)`: the same person, the same colour, everywhere); the eight are `cumin`, `brick`, `plum`, `slate`, `sea`, `sage`, `moss`, `ochre`. Sizes: `small` 2 rem, `medium` 3 rem (a row), `large` 6 rem (her card); a place may say its own (`--face-size`: 2.5 rem in a bar). Do not: put the logo where a face goes; draw a face without the name beside it or a name for a screen reader.

**`List`, `Row`** `.list`, `.row` (given) — things one under the other with hairlines: `li.row` › `[data-part='lead']` (a glyph), `[data-part='main']` › `[data-part='title']` (a `button` if the row opens: its target is the whole row), `[data-part='detail']`; `[data-part='trail']` (gestures of its own); `[data-part='below']`. A list that is the screen goes `to_the_edges`.

**`PersonRow`** `.person-row` — the row of a person, as a list of chats draws it (72 px): `li.person-row` › `[data-part='lead']` (her face), `[data-part='title']` (her name), and the areas `meta` (the end of the first line: an hour), `line` (the second line), `end` (its end: a badge). The kernel draws the face and the name, and a line of its own where there is no chat («In attesa che ti aggiunga»); a slot's part fills `meta`, `line` and `end` through **`.row-areas`** (given; § 6.2). `data-attend='yes'` on `meta` and `line` when there is something to attend to (the hour in cumin, the line in ink). Her tap on the row is one gesture (the conversation, when the row has one); on the face, the face's (her card).

**`Badge`** `.badge` (given) — a count to attend to: `span.badge[data-kind][data-shape]` › the number (`99+` over 99), and its meaning for a screen reader (`.for-a-screen-reader`: «2 da leggere»). Kinds: `to_attend` (cumin), `quiet`, `fault`. A dot when the number does not matter. On a glyph alone (the bell of a bar) it sits at its top end.

**`Card`** `.card` (given) — one object on raised paper (a profile's head, what an extension asks). **`Section`** `.section` (given) — a part of a screen under a small heading, flat: a list, a group of switches. Do not: a card around a list; a card inside a card.

**`Details`** `.details` (given) — what is one level down, folded under its title («Dettagli»): the machine's words (a relay, an address, a version). **`Why`** is a `Details` whose content is a fault's reason, in the fixed pitch.

**`EmptyState`** `.empty-state` (given) — a place with nothing yet: Cumino's head in one colour (or a glyph) on the faint speckle, a title, one sentence, one gesture.

### What she is told

Where something is told depends on how long it stays true:

| It is                                                       | Component                                                                                                                                                                   |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| True while the screen shows it (a wait, a fault, no answer) | **`Notice`** `.notice` (given): `[data-kind='information'                                                                                                                   | 'waiting' | 'done' | 'fault']`› glyph,`[data-part='text']`(a`strong`title, the words),`[data-part='closes']` |
| Told once, then where she can read it again                 | `Notice` with a title and the gesture that closes it («Ho capito»)                                                                                                          |
| How a gesture ended, already shown by the screen            | **`PassingWord`** `.passing-word` (given): a word at the bottom that goes by itself (4 s); a status; never a fault, never the only place something is told                  |
| What Cumino does not guarantee                              | **`Flaw`** `.flaw`: the speckle down its side and an eye; whole where she first meets it, `folded` where she may read it again. The kernel's voice: not given to extensions |
| The network                                                 | **`Strip`** `.strip`: one calm band over the screen                                                                                                                         |
| Inside a conversation                                       | A `ConversationLine` of the kind `told`                                                                                                                                     |

A fault is told in three parts: what happened, what it means for her, what she can do. A wait is named by what it does. A flaw is never pinned over every screen (UX-R11).

### A conversation

![A conversation under the kernel's bar in Roano and Lavagna, every bubble, the lines that are nobody's, the composer, a message's details in a sheet](design-system/conversation.webp)

The kernel has no chat: these are the reference of what it gives the extensions (§ 6), shown in the gallery (`Design/Conversation`).

**`Conversation`** `.conversation` (given) — `ol.conversation`: the lines and the bubbles, the newest at the bottom.

**`Bubble`** `.bubble` (given) — a message: `li.bubble[data-whose='mine'|'theirs'][data-tail='yes'|'no'][data-state='fine'|'fault']` › `[data-part='text']`, `[data-part='meta']` (a `[data-part='stage']` in words, `time`, a glyph), `button[data-part='opens']` (her tap: its details). Hers at the end on the tint of cumin, theirs at the start on raised paper; the last of a run has the tail. The stage is **a glyph, named for a screen reader** (a clock while it waits, two checks once received; never coloured: there is no "read"); **in words only where it tells her something** (the last of hers, what is not on its usual way). What did not leave has the fault's glyph and word; the way to send it again is in its details (a sheet), not a button under each message. A line of words makes a bubble 2.75 rem tall and a run's gap is 0.25 rem, so that each bubble of a run takes a finger (§ 2.10); its `opens` covers it and half the gap.

**`ConversationLine`** `.conversation-line` (given) — a line that is nobody's: `li.conversation-line[data-kind]`: `day` («Oggi»), `told` (what Cumino tells where it happens: why a message waits; calm, on the waiting tint), `to_read` (where the unread begin).

**`Composer`** `.composer` (given) — `form.composer` › `[data-part='note']`, `label[data-part='field']` › `textarea` (it grows, to 9 rem), `button[data-part='send']` (round, cumin; off while there is nothing to send). At the bottom, over the keyboard (the page resizes with it).

**As messaging draws it** (U5, `packages/extensions/messaging/parts/`, the gallery's `Screens/The chat`): the part adds only its frame (the messages that scroll and hug the field, the gesture back to the newest over them, a `.tap` on floating paper with a dot when one came), and the details of a message: a `.sheet` it opens itself, with the words quoted, what Cumino can tell of it in a `dl`, and its gestures («Invia di nuovo», «Copia il testo»).

### Others

![Faces, a field in its states, switches, choices, a notice told once, the mark of an extension on a contact](design-system/components.webp)

`Icon` `.icon` (given), `Logo`, `Logotype`, `Signature` (PWA-7, `ux/identity.md`), `Qr`, `Viewfinder`.

## 4. Patterns

**The home as a list of chats** (for U4; the gallery's `Design/List`, «A list of chats», and `Design/Screen`, «A screen with the floating gesture»): a `Screen` with its own `Bar` (the logo, «Cumino», the bell with its badge, the menu), a `List` `to_the_edges` of `PersonRow`s (a `Face` that opens her card, her name; the marks of the extensions as the row's children, so that messaging's part fills the areas), the `Credit` under the list, the floating `Gesture` («Nuovo contatto») that opens a `Sheet` with the two handshakes, an `EmptyState` when there is nobody.

**A conversation** (for U5; `Design/Conversation`, «A conversation»): the slot on the whole screen, whose bar is the kernel's (the arrow, her face and name, the corner); inside, the part draws `.conversation` with `.bubble`s and `.conversation-line`s, and `.composer` at the bottom; a message's details in a `.sheet`.

**A contact as a profile**: a `Card` with her `Face` large and her name; `Section`s of `Switch`es for what she shares with her; `Details` for the machine's words; what deletes in the bar's menu.

**Going and coming back**: forward by a row or a gesture; back by the bar's arrow and Android's back; a menu for what is rare; a sheet for a choice; a question before what cannot be undone.

## 5. The kernel around an extension

![The screens as they stand on the system: the home, a conversation on the whole screen in Roano and Lavagna, a contact, a page of an extension, the home with nobody](design-system/screens.webp)

### 5.1 The layers

`reset, tokens, layout, components, screens, extensions, frame`: the later wins. An extension's own look is in `extensions`; the kernel's mark is in `frame`, last. It is a convention, not a wall (the flaw its activation tells, USR-7).

### 5.2 The slot

A part sits in a `Slot`: in its place (a head with its label and the gesture to the whole screen; on a row no head is drawn, the gesture is the row's tap), or on the whole screen under **the kernel's bar**: the arrow that gives the screen back, who it is about (her face, her name), the corner. The theme's paper, no frame: a conversation is not another app (UX-R5). The focus goes to the bar's title. Her tap on the title, where the place gives one, opens who the screen is about (from the home, the contact's card), the slot giving the screen back first. Under the bar a part of an extension's has the screen to its edges: it says its own gutters (the look's `conversation` and `composer` do).

### 5.3 One mark, three weights

What comes from an extension is always told (EXT-16), by one sign, the puzzle glyph and the extension's name in its hue, as quiet as its place (UX-R17):

| Where                       | Component                                                                                                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| On a screen of the kernel's | `Mark`: a section under that sign as a small heading, a 2 px line of the hue down its side. No frame, no ground                                         |
| On a row of a list          | Nothing on the row (the heading stays for a screen reader); the place tells it once: `Credit`, a line under the list («Le anteprime sono di Messaggi.») |
| On the whole screen, a page | `Corner`, at the end of the bar: the sign, small; for an extension inside another, the chain («Messaggi › Dadi»)                                        |

## 6. For extensions

### 6.1 What is given

An extension imports nothing of the kernel (GR-10). What it is given is the look itself:

- **Every token** of `tokens.css`. A part writes no value of its own: no colour, no size in `px`, no duration.
- **The classes marked given** in § 3 (`the_look_given_to_a_part`, kept by a test): `.for-a-screen-reader`, `.tap`, `.icon`, `.gesture`, `.field`, `.switch`, `.choices`, `.choice`, `.notice`, `.passing-word`, `.badge`, `.details`, `.empty-state`, `.face`, `.list`, `.row`, `.section`, `.card`, `.row-areas`, `.conversation`, `.conversation-line`, `.bubble`, `.composer`, `.sheet`. A part draws them with plain elements, by the anatomy of § 3, and adds what is its own in a `<style>` of the layer `extensions`, scoped by its own class.
- **Not given**: the kernel's own voice and frame (`.bar`, `.screen`, `.menu`, `.question`, `.strip`, `.flaw`, the logo), and the layer `frame` (`.mark`, `.slot`, `.corner`, `.credit`): the kernel draws them around the part.

### 6.2 How a part draws

On a row of the home (its slot at `a_bond_in_my_contacts`), a part is one element with the class `.row-areas`, whose children say their area; the kernel has already drawn the face and the name:

```html
<p class="row-areas">
  <time data-area="meta" data-attend="yes" datetime="…">09:57</time>
  <span data-area="line" data-attend="yes">
    <span data-part="words">Sono al cancello</span>
  </span>
  <span data-area="end">
    <span class="badge"
      ><span aria-hidden="true">2</span><span class="for-a-screen-reader">2 da leggere</span></span
    >
  </span>
</p>
```

On the whole screen, under the kernel's bar:

```html
<ol class="conversation" aria-label="…">
  <li class="conversation-line" data-kind="day">Oggi</li>
  <li class="bubble" data-whose="theirs" data-tail="yes">
    <p data-part="text">Sono al cancello</p>
    <p data-part="meta"><time datetime="…">09:57</time></p>
  </li>
  <li class="bubble" data-whose="mine" data-tail="yes" data-state="fine">
    <p data-part="text">Ti vedo!</p>
    <p data-part="meta">
      <time datetime="…">09:59</time><svg class="icon" role="img" aria-label="in attesa">…</svg>
    </p>
  </li>
</ol>
<form class="composer">
  <label data-part="field"
    ><span class="for-a-screen-reader">Messaggio</span
    ><textarea rows="1" placeholder="Scrivi un messaggio"></textarea>
  </label>
  <button type="submit" data-part="send" aria-label="Invia">…</button>
</form>
```

### 6.3 The rules of use

1. **The tokens only.** No colour, size or duration of its own; the type by its roles, so that it follows the size she chose.
2. **Its own layer, its own class.** Its look in `@layer extensions`, every selector under its own class; no `!important`, nothing outside the layers, nothing that reaches the kernel's elements.
3. **Whose hue, by the place.** On a screen of the kernel's, beside the kernel's gestures, what an extension offers her to tap is in the extension's hue (`--extension-*`), so that it never reads as the kernel's. **On the whole screen, where the bar says whose the screen is, and on a row's areas, a part uses the kernel's palette, cumin included** (her bubble, the send, the badge): otherwise a conversation is sage, and looks like another app.
4. **No ground of a whole screen.** The paper is the theme's; a part may raise or sink what is inside it.
5. **48 px** for everything she taps (`.tap`, or a target of its own that large); **the ring** of the keyboard never removed; **AA** follows from the tokens, on the grounds § 2.1 lists.
6. **A state is never a colour alone**: a glyph with a name, or a word. A wait is calm (`--waiting`), a fault is what broke (`--fault`).
7. **Nothing over the screen** but a `.sheet` for one thing of its own; nothing fixed to the window; no movement but by the tokens.
8. **Its words** in its `texts/`, in the voice of `ux/direction.md` § 3.

## 7. Accessibility

- **Contrast**: AA, measured for every pair of roles the look uses, in both themes, at rest and under the veils (`pnpm contrast`).
- **Targets**: 48 px, measured in the gallery (`pnpm screens --targets`).
- **Keyboard**: everything she taps is a `button`, a link, a `summary` or a control; the ring on all of it; dialogs, sheets and menus are the browser's own (`<dialog>`, `popover`): Escape and Android's back close them and the focus comes back.
- **A screen reader**: landmarks (`header`, `main`, `nav`, a labelled `section`); a glyph alone has a name; a badge says what it counts; a notice is a status, a fault an alert; the focus the app moves goes to a title, never to a gesture (UX-R32).
- **Text that grows**: `rem`, the three sizes (§ 2.2). The app's page still does not zoom by pinching (WEB-31, A's choice of 28 Nov 2026): a choice for A in the PR.
- **Movement**: none with `prefers-reduced-motion`.
- **Not measured here**: a real phone, TalkBack, Chrome's own text scaling on Android (the reset's `text-size-adjust: 100%` may hold it back). For U6.

## 8. Voice

The words are not the look's: who speaks, the three levels of words (hers, Cumino's, the machine's under «Dettagli») and the words to change are in [`ux/direction.md`](ux/direction.md) § 3 and § 4. What the system adds: a gesture's words are a verb and its object («Salva il nome»); a wait is named by what it does («Accendo Messaggi…»); a title is the subject; a badge and a glyph alone always have words for a screen reader.

## 9. Adding to it

**A component**: (1) its word in the glossary, if it is new; (2) `design/<name>.tsx`: semantic HTML, one static class, its parts by `data-part`, its kind and its case as closed types (`data-kind`, `data-state`), no state of its own that is the screen's (UI-1), nothing that outlives it; (3) its look in `components.css` (layer `components`; `frame` only for the kernel's own around an extension), with the tokens only and the states of § 2.9; (4) its export in `design/index.ts`; (5) its stories, one per case and one `InItsStates`, in `phone/src/gallery/stories/<name>.stories.tsx`, named in `the_stories.ts`; (6) what it does with her gesture, proved in `phone/test/screens/`; (7) its paragraph here; if extensions may draw it, its class in `given.ts`.

**A token**: a role first (what it is for, on what), then its two values; a colour with its pairs in `the_contrast.test.ts`; its line in § 2 and in the gallery's `Foundations`.

**Before a pull request**: `pnpm contrast`, `pnpm screens --targets` and a look at the shots in both themes.

## 10. Decisions, and what is open

The decisions of U3 and the alternatives set aside are in the pull request and marked where they live (WEB-30, WEB-34, WEB-35). What the system leaves to the parts that follow:

- **U4** (done, 14 Dec 2026: UI-7, UI-8, WEB-36): the home on `PersonRow` and the floating gesture, the screens on `Bar` (a subject as title), `Section`, `Switch`, `Details`, `EmptyState`, `Sheet`; the size of the text as a setting; the storage told once (`Notice` with its closing); the app's frame, so that the bar stays at the top with the strip too; the words.
- **U5** (done, 14 Dec 2026: MSG-7, MSG-13, WEB-22, WEB-30, WEB-35, REL-4, INV-7): messaging's part on `.row-areas`, `.conversation`, `.bubble`, `.composer`, `.sheet`; a bubble a finger tall; the name in a conversation's bar opens the card; the wait of an action in its extension's words (`waits`); greetings on the classes given, as the example of a part; the relay's pages on the tokens' values, kept by a test.
- **U6**: a real phone, TalkBack, the system's text scaling, the largest size on every screen.
- **For A**: a face of the type of Cumino's own; a kit of components an extension imports, in place of the classes; the pinch on the app's page.
