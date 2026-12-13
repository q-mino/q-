# UX review: the audit (U1)

The state of Cumino's interface on `acceptance` at `a18f8fe` (13 Dec 2026), before the night's work on UX, design system and logo. It is the input of the parts that follow: U2 (logo and identity), U3 (design system), U4 (the kernel's screens), U5 (extensions and the relay's pages). Where the work should go is in [`direction.md`](direction.md). [Q, C, 13 Dec 2026]

## How it was done

- **Inventory**, read in the code: the 13 screens of the kernel (`packages/adapters-web/src/screens/`), the app's frame (`packages/phone/src/App.tsx`, `UpdatePrompt.tsx`, `index.html`), the 17 components (`packages/adapters-web/src/design/`) and their CSS (`design/styles/`, `screens/screens.css`, `phone/src/app.css`), the Italian texts (`packages/phone/src/texts/`), the three extensions (`packages/extensions/{ping_pong,messaging,greetings}`: parts, look, texts, manifests), the relay's page (`packages/relay/src/page/`, `texts/`).
- **Screenshots of every story**: `pnpm screens`, 160 stories in Roano and Lavagna, 320 shots, as an Android phone (412 × 915).
- **A real round** on the test site (`https://q-mino-prova.github.io/q-/`, the same commit) with two nodes in two headless Chromes through the project's relay: first face, introduction, server, home, menu, theme, extensions, activation of Messaggi, both handshakes' screens, an invitation accepted, a chat written and answered, ping pong offered, light and dark. The shots named `app-*` come from it: they show what the gallery does not, the app's frame around every screen.
- **The relay's pages**: `https://relay.cumino.aleclofabbro.it/` and `/assistente`.
- **Measures**: `pnpm contrast` (106 pairs, all AA), and by hand the pairs the chat uses that the test does not list.
- **Not done**: a real phone, TalkBack, iOS, Chrome's own text scaling, a slow network. U6 should cover them.

Severity: **blocker**, the app is not ready for a real user, or breaks the rule "familiar to who uses WhatsApp" of the plan; **major**, a real user stumbles or misreads; **minor**, friction or inconsistency; **polish**, finish.

## What works, and stays

- **Roano and Lavagna** are a pleasant, calm pair, and every text pair measured is AA in both. The speckle as the sign of a flaw is a real idea of identity.
- **The case as data** (`data-state`, no generic loader): waits, silences and faults are drawn as states. The base is right; what is missing is their design.
- **The chat's bones** are already a messenger's: mine at the end and theirs at the start, day separators, the newest against the field, a field that grows, a round send, the keyboard that resizes the page.
- **The annotations of a message** («secondo il tuo telefono», «Ora dichiarata», «Firma valida») are Cumino's best moment of "informs, does not guarantee". They should be easier to find, not different.
- **Dialogs and popovers are native** (`<dialog>`, `popover`): Escape and Android's back work, the focus is handled.
- **The handshake in person** keeps her QR on the screen until «Fatto»: the right answer to a real problem.

## The six shots that say most

| The home with chats                                                           | A conversation                                                                 | A contact, whole                                                     |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------- |
| <img src="before/gallery-home-chats-light.webp" width="250" alt="The home" /> | <img src="before/app-17-chat.webp" width="250" alt="A conversation" />         | <img src="before/app-14-contact.webp" width="250" alt="A contact" /> |
| **The first screen**                                                          | **The activation notice**                                                      | **The mark and the icon**                                            |
| <img src="before/app-01-first-face.webp" width="250" alt="The first face" />  | <img src="before/app-07-extension-notice.webp" width="250" alt="The notice" /> | <img src="before/logo-and-icons.webp" width="250" alt="The logo" />  |

## Summary

| #      | Severity | Type           | Finding                                                              | Part       |
| ------ | -------- | -------------- | -------------------------------------------------------------------- | ---------- |
| UX-R1  | blocker  | UX, UI         | A row of the home is not a chat row                                  | U3, U4, U5 |
| UX-R2  | blocker  | UX             | The home is not ordered by last activity                             | U4         |
| UX-R3  | major    | UX             | No primary action within the thumb; the menu holds everything        | U3, U4     |
| UX-R4  | minor    | words, UX      | «ti ha», «non ti ha ancora» on every row                             | U4         |
| UX-R5  | blocker  | UX, UI         | The chat on the whole screen has no back, and reads as another app   | U3, U5     |
| UX-R6  | major    | UI, UX         | Bubbles: a word of status on each, sage green mine, a pill per fault | U5         |
| UX-R7  | major    | UX, words      | The silent peer is not explained where it happens                    | U5         |
| UX-R8  | minor    | UX             | What a chat is missing: unread line, jump to the newest, details     | U5         |
| UX-R9  | blocker  | UX, onboarding | Writing the first message asks a detour nobody finds                 | U4, U5     |
| UX-R10 | major    | onboarding     | The first run: a bare form, then a wall                              | U4         |
| UX-R11 | major    | UI, UX         | The app's frame takes the top and the bottom of every screen         | U4         |
| UX-R12 | major    | UX             | An invitation accepted ends in a dead end                            | U4         |
| UX-R13 | major    | UX, UI         | A contact's screen buries what she does under what the network is    | U4         |
| UX-R14 | minor    | UX             | «Elimina il contatto» is the second button of every contact          | U4         |
| UX-R15 | major    | UX             | The QR of a real ticket is dense, and the camera sits at the fold    | U4         |
| UX-R16 | minor    | words          | How a handshake ends, in words                                       | U4         |
| UX-R17 | major    | UI, identity   | The extension's frame is said three times, and loud                  | U3         |
| UX-R18 | minor    | UX, words      | The extensions: no word of what each does; the notice as a list      | U4         |
| UX-R19 | major    | UX             | «Cosa è successo» is three things, and a field named «Perché»        | U4         |
| UX-R20 | minor    | UX             | Ping pong, the story that explains Cumino, has no moment             | U5         |
| UX-R21 | major    | UI             | A flat hierarchy: one weight, one button shape, cards everywhere     | U3         |
| UX-R22 | major    | UI, UX         | The head of a screen: «Indietro» in words, a title that names a kind | U3, U4     |
| UX-R23 | major    | UX             | Waits and outcomes are generic, and stay                             | U3, U4     |
| UX-R24 | minor    | UI             | Components the system lacks                                          | U3         |
| UX-R25 | minor    | tools          | The gallery: a story broken, tokens not shown                        | U3         |
| UX-R26 | polish   | UI             | No movement                                                          | U3         |
| UX-R27 | major    | words          | The machine's words reach the user                                   | U4, U5     |
| UX-R28 | minor    | words          | Who speaks, and to whom                                              | U4, U5     |
| UX-R29 | major    | a11y           | The page cannot be zoomed                                            | U3, U6     |
| UX-R30 | major    | a11y           | Targets under 48 px                                                  | U3, U5     |
| UX-R31 | minor    | a11y           | What a screen reader hears                                           | U4, U5     |
| UX-R32 | minor    | a11y           | A placeholder under AA in Lavagna; a focus ring after a move         | U3, U5     |
| UX-R33 | major    | identity       | The logo                                                             | U2         |
| UX-R34 | minor    | performance    | A blank page, then a grey pill                                       | U2, U4     |
| UX-R35 | polish   | UI, identity   | Empty states are a sentence                                          | U3, U4     |
| UX-R36 | minor    | UX             | The relay's address answers a person with JSON                       | U5         |
| UX-R37 | minor    | UI, identity   | `/assistente` is of another look                                     | U5         |

4 blockers, 17 major, 14 minor, 2 polish.

## The home: her contacts

### UX-R1 — A row of the home is not a chat row

- **Severity**: blocker. **Type**: UX, UI. **Part**: U3 (the row, the face, the badge), U4 (the home), U5 (messaging's line).
- **Where**: `screens/my_contacts.tsx`, `design/list.tsx`, `.row` and `.row .mark` in `design/styles/components.css`, `extensions/messaging/parts/the_line.tsx`, `its_look.ts`.
- **Shot**: [`gallery-home-chats-light`](before/gallery-home-chats-light.webp), [`gallery-home-chats-dark`](before/gallery-home-chats-dark.webp), [`app-16-home-unread`](before/app-16-home-unread.webp).
- **What**: a row is a small grey glyph of a person, the name, «ti ha» under it, and below a bordered box in the extension's hue that holds a puzzle glyph, the last message, its status in words, the time and a "maximize" glyph. It is 116 px tall: seven contacts fill a phone where WhatsApp shows eleven. The row has **two targets with two destinations** and nothing tells them apart: the name opens the contact's card, the box opens the chat, and the box's only affordance is a glyph that says "enlarge", not "open". There is no face: every contact has the same glyph, so the eye has nothing to find a person by. The time sits at the bottom right of a box instead of beside the name; the count is a dark pill in the middle of the line («2 da leggere»), not a badge at the end.
- **Proposal**: the row of a messenger. A round **face** (the initial on one of eight colours taken from the bond, the same in every place the contact appears), the **name** on the first line with the **time** at its end, the **last message** on the second line with the **badge** of the unread at its end; 72 px; the whole row opens the chat when the contact has one, the face opens the contact's card. The line stays messaging's, drawn in the row's slot (MSG-15): the kernel gives the row's areas and the classes, the part fills them. The frame on a row becomes the quietest form of the extension's sign (UX-R17). Details and who draws what: `direction.md` § 6 and § 9.

### UX-R2 — The home is not ordered by last activity

- **Severity**: blocker. **Type**: UX. **Part**: U4 (`ui`, high impact).
- **Where**: `domains/src/ui/my_contacts/dsl.ts` (`what_it_shows`: the list in the order of the read `my_bonds`), `a_contact_seen`.
- **Shot**: [`gallery-home-chats-light`](before/gallery-home-chats-light.webp).
- **What**: the contacts come in the order her node gives its bonds. A message that arrives does not move its contact: with twenty contacts, who wrote is found by scrolling and reading every row. It is the first thing a WhatsApp user assumes without knowing it.
- **Proposal**: `ui` orders by the last activity on the bond, then by the handshake's time (a new contact at the top), then by name. The kernel can know it without reading any extension's data: `direction.md` § 9.

### UX-R3 — No primary action within the thumb; the menu holds everything

- **Severity**: major. **Type**: UX. **Part**: U3 (the bar, the floating gesture, the sheet), U4.
- **Where**: `my_contacts.tsx`, `Menu`, `the_entries` in `texts/screens/my_contacts.ts`.
- **Shot**: [`app-04-menu`](before/app-04-menu.webp), [`app-03-home-empty`](before/app-03-home-empty.webp).
- **What**: with one contact or more, a new one is made from «⋮ Menu» at the top right, where two of seven entries are the two handshakes with long names. The menu mixes what she does (two handshakes), what she checks (extensions, what happened) and what she reads once (how it works, the server, the theme), and ends with «Chiudi il menu», an entry for what a tap outside already does.
- **Proposal**: one round gesture at the bottom end of the home, «Nuovo contatto», that opens a sheet with the two ways («Di persona», «A distanza»), each with a line of what it is. The menu keeps «Estensioni», «Cosa è successo» (with its count) and «Impostazioni», a screen for theme, server, how it works and the information on the release. This changes the entries of `ui`'s menu: high impact, to note.

### UX-R4 — «ti ha», «non ti ha ancora» on every row

- **Severity**: minor. **Type**: words, UX. **Part**: U4.
- **Where**: `texts/screens/my_contacts.ts` (`they_have_you`, `not_yet`), `a_contact.ts` (`the_confirmation`).
- **Shot**: [`app-12-home-new-contact`](before/app-12-home-new-contact.webp), [`app-16-home-unread`](before/app-16-home-unread.webp).
- **What**: «ti ha» says nothing to who does not know the protocol, and it is on every row for ever. In the real round Bruno's row of Anna said «non ti ha ancora» while showing her message, «1 da leggere»: the two lines contradict each other.
- **Proposal**: nothing when the bond is confirmed; while it is not, a quiet line under the name, «In attesa che ti aggiunga», gone as soon as a letter of theirs arrives. The full sentence stays on the contact's card.

## The chat

### UX-R5 — The chat on the whole screen has no back, and reads as another app

- **Severity**: blocker. **Type**: UX, UI. **Part**: U3 (`Slot`, `Corner`), U5.
- **Where**: `design/slot.tsx`, `corner.tsx`, `.slot[data-state='on_the_whole_screen']` and `.corner` in `components.css` (layer `frame`).
- **Shot**: [`app-17-chat`](before/app-17-chat.webp), [`gallery-chat-light`](before/gallery-chat-light.webp), [`app-19-chat-dark`](before/app-19-chat-dark.webp).
- **What**: the top of a conversation is the name at the start and, at the end, a pill «Messaggi | Riduci». There is no arrow back, where every messenger has one; the way out is a word of windows, «Riduci», at the top right, where a WhatsApp user looks for the contact's actions. There is no face. The whole screen wears the extension's paper and a 2 px edge in its hue all around: a sage box in a cumin app. The plan asks for the opposite: the chat on the whole screen "without the frame making it look like another app".
- **Proposal**: on the whole screen the kernel draws a **bar**, the same as every screen's: the arrow back (it gives the screen back), the face and the name (a tap opens the contact's card), and at the end the extension's sign, small: its glyph and name, which says who has the screen and, tapped, tells it in a sentence. No edge around the screen, the theme's paper under the messages. EXT-16 holds: who has the screen is still told, by the kernel, in the layer `frame`.

### UX-R6 — Bubbles: a word of status on each, sage green mine, a pill per fault

- **Severity**: major. **Type**: UI, UX. **Part**: U5.
- **Where**: `extensions/messaging/parts/the_conversation.tsx`, `its_look.ts`, `texts/it.ts` (`the_stages`).
- **Shot**: [`gallery-chat-light`](before/gallery-chat-light.webp), [`gallery-chat-not-delivered`](before/gallery-chat-not-delivered.webp), [`gallery-chat-dark`](before/gallery-chat-dark.webp).
- **What**: every message of hers carries «09:48 ✓✓ consegnato»: the word repeated down the screen is noise, and makes the meta line as wide as the text. Hers are sage green on a sage ground: the one place where Cumino looks like a pale WhatsApp, against the plan ("no WhatsApp green"), and low in contrast between mine and the ground. Bubbles have no tail. Each message not delivered has a bordered pill «Invia di nuovo» under it: five in a row in the story, more ink than the messages. The words of the stages are the protocol's: «in uscita», «nessuna ricevuta in 7 giorni», «non consegnabile», «fermo», «messo da parte».
- **Proposal**: mine in a tint of cumin (the kernel's token, given to extensions), theirs on raised paper, a tail on the last of a run. In the bubble: the time and a glyph (a clock while it leaves, two checks when the receipt came, never coloured: there is no "read"). The word stays for a screen reader on every message, and is drawn only when it says something she must know: on the last of hers, and on any message that is not on its normal way. A message not delivered: a red glyph in the bubble, the reason and «Invia di nuovo» in its details (UX-R8). This softens MSG-13 ("never a glyph alone"): for A.

### UX-R7 — The silent peer is not explained where it happens

- **Severity**: major. **Type**: UX, words. **Part**: U5 (with what U4 gives of the contact).
- **Where**: `the_conversation.tsx`, `the_annotations.why` in `texts/it.ts`.
- **Shot**: [`app-17-chat`](before/app-17-chat.webp), [`gallery-chat-no-network`](before/gallery-chat-no-network.webp).
- **What**: a message to a contact who has not turned Messaggi on, does not offer it, or is simply not there, stays «in uscita» for seven days and then reads «nessuna ricevuta in 7 giorni». It is Cumino's silence, the thing that most differs from WhatsApp, and the conversation says it only inside the details of each message. A WhatsApp user sees one grey clock for a week and concludes the app is broken.
- **Proposal**: a line of the conversation itself, centred like a day's heading, the first time a message waits more than a minute: «{name} riceve i messaggi quando apre Cumino con Messaggi acceso. Cumino non sa dirti se li ha visti.» And when the kernel knows why from the question of the extensions in common (none in common), a note over the field: «{name} non ha Messaggi acceso per te: i messaggi aspettano.» Calm colours, never a fault's.

### UX-R8 — What a chat is missing

- **Severity**: minor. **Type**: UX. **Part**: U5.
- **Where**: `the_conversation.tsx`.
- **Shot**: [`gallery-chat-annotations`](before/gallery-chat-annotations.webp).
- **What**: opened with messages to read, the conversation does not mark where the new ones start. Scrolled up, nothing brings her back to the newest or tells that one came. The annotations open inside the bubble, which grows and pushes the rest; their gesture is a 24 px line. The empty conversation says «Ancora nessun messaggio: scrivi il primo.», and nothing of how a message travels.
- **Proposal**: a line «N nuovi messaggi» at the opening; a round gesture to the newest, with a dot when one came; the details of a message in a sheet from the bottom, at a tap on the bubble (the annotations as they are, and for hers «Invia di nuovo» and «Copia»); the empty state with Cumino's sign and one line: «I messaggi partono sigillati dal tuo telefono.»

## The first run, and the way to the first message

### UX-R9 — Writing the first message asks a detour nobody finds

- **Severity**: blocker. **Type**: UX, onboarding. **Part**: U4 (the home, the proposal), U5 (the chat's hints).
- **Where**: `my_contacts.tsx`, `the_extensions.tsx`, `an_extension.tsx`, the introduction's third card (`texts/screens/the_introduction.ts`).
- **Shot**: [`app-12-home-new-contact`](before/app-12-home-new-contact.webp), [`app-06-extensions`](before/app-06-extensions.webp), [`app-07-extension-notice`](before/app-07-extension-notice.webp), [`app-13-home-chat-empty`](before/app-13-home-chat-empty.webp).
- **What**: after a handshake the home shows a name and «non ti ha ancora», and nothing to do with it. To write she must know that messages are an extension, find Menu → Estensioni → Messaggi → «Accendila», read a notice of seven points, two of them starting with «Falla:», and tap «Accetto»: six taps and two screens of reading, and the other person the same, before one word is exchanged. The introduction's third card speaks of ping pong, not of messages. And by the code (a row's slot is drawn only for an extension she has active, `the_marks_at`), a message sent to who has Messaggi off leaves him one trace, a notice in «Cosa è successo» that names nobody: «Un contatto ha chiesto qualcosa e il telefono ha taciuto: l'estensione è spenta» (not tried on the round, where both had activated it).
- **Proposal**: the conscious gesture stays (A: activating is the first conscious act, the story that explains Cumino), but it is offered, not hidden. On the home, while Messaggi is installed and off, a card at the top: «Vuoi scrivere ai tuoi contatti? Accendi Messaggi», which opens the notice directly. On a row without a chat, the line under the name says what is missing in a few words («Messaggi spenti» / «Messaggi non offerti»), and the row opens the contact, where the gesture is. The introduction's third card names Messaggi first, ping pong as the game. A proposal on the home is a change of what `ui` shows: high impact, to note.

### UX-R10 — The first run: a bare form, then a wall

- **Severity**: major. **Type**: onboarding. **Part**: U4.
- **Where**: `the_first_face.tsx`, `the_introduction.tsx`, `the_server.tsx`, their texts.
- **Shot**: [`app-01-first-face`](before/app-01-first-face.webp), [`gallery-intro-1`](before/gallery-intro-1.webp), [`gallery-intro-2`](before/gallery-intro-2.webp), [`app-02-server`](before/app-02-server.webp).
- **What**: the first screen is «Il tuo primo volto», a field and «Crea il volto»: no logo, no welcome, not a word of what Cumino is or what a "volto" is. Then three cards (good words, a generic look), then «Il server», which she cannot skip and which, with the Nostr relays, is two screens and a half of what relays see, with `wss://` addresses and five paragraphs of flaws, closed by «Continua». Then an empty home. Five screens before the home; the hardest is mandatory.
- **Proposal**: a welcome (the logo, one line, «Inizia»), the cards, then her name («Come ti chiami?», with one line that introduces the word: «È il nome con cui ti presenti. In Cumino si chiama volto.»), then the home with its empty state. The server's screen stays, once, as A decided (UI-5), but short: three sentences and the flaw in one line, the relays' addresses and the five flaws folded under «Dettagli». Everything stays readable from Impostazioni.

### UX-R11 — The app's frame takes the top and the bottom of every screen

- **Severity**: major. **Type**: UI, UX. **Part**: U4.
- **Where**: `phone/src/App.tsx` (`TheNodeRunning`: the flaw of the storage; the footer `.about`), `app.css`, `adapters-web/src/indexeddb/the_storage_kept.ts`.
- **Shot**: [`app-01-first-face`](before/app-01-first-face.webp), [`app-03-home-empty`](before/app-03-home-empty.webp), [`app-13-home-chat-empty`](before/app-13-home-chat-empty.webp).
- **What**: where the browser does not grant persistent storage (a first visit in a tab, always), a flaw is pinned over every screen for the whole session: «I dati sul telefono — Il browser può cancellare i dati di Cumino se il telefono resta senza spazio.» It is the first sentence a new user reads, before the app's name, and it takes 110 px of every screen after. Under every screen, a footer: «Versione di prova», «Informazioni», «q- (Cumino) · Versione: v0.0.0-846-ga18f8fe · Codice: a18f8fe del 12/12/26, 16:36».
- **Proposal**: the principle of the flaws says "informs", not "repeats". The storage is told once, as a note she closes («Ho capito»), at the first run and again if the browser's answer gets worse; it stays written in Impostazioni → «I dati sul telefono», with what she can do (install the app). The release's information goes to Impostazioni → «Informazioni»; on the test channel a small «prova» mark stays beside the app's name in the home's bar.

### UX-R12 — An invitation accepted ends in a dead end

- **Severity**: major. **Type**: UX. **Part**: U4.
- **Where**: `an_invitation.tsx` (the case `bonded`).
- **Shot**: [`app-11-invitation-bonded`](before/app-11-invitation-bonded.webp), [`app-10-invitation`](before/app-10-invitation.webp).
- **What**: after «Accetta» the screen says «Nuovo contatto: si presenta come Anna, a distanza.» and offers nothing: the only gesture is «Indietro». The handshake in person, at the same point, offers «Apri il contatto» and «Stringi un'altra mano».
- **Proposal**: the same two exits everywhere a bond is made: a primary «Scrivi a {name}» when she has Messaggi on (else «Apri il contatto»), and «Vai ai contatti». The words: UX-R16.

## A contact, and the handshakes

### UX-R13 — A contact's screen buries what she does under what the network is

- **Severity**: major. **Type**: UX, UI. **Part**: U4.
- **Where**: `a_contact.tsx`, `parts.tsx` (`TheFlawsOfTheNostrRelays`).
- **Shot**: [`app-14-contact`](before/app-14-contact.webp).
- **What**: on a real contact the screen is 2 130 px tall, two phones and a third. In order: the name; how and when they shook hands; «Ti ha tra i suoi contatti»; «I suoi relay:» with four addresses, three of them `wss://`; the five flaws of the Nostr relays, 700 px of them, on every contact; «Cambia nome» and «Elimina il contatto»; the extensions with «Ritira l'offerta» each; «Chiedi le estensioni in comune»; and only then, past 1 600 px, what she came for: «Ping», and the chat. The title of the screen is «Un contatto», the name a card's heading below it.
- **Proposal**: a profile, in the order of use. The face large and the name as the title; «Scrivi» as the primary gesture when the contact has a chat; the extensions' actions; then «Estensioni offerte» as a list of switches; then a folded «Dettagli del legame» (the handshake, the confirmation, the relays) with the flaws in one line and «Leggi tutto». «Cambia nome» is a pencil beside the name; removing goes to the bar's menu (UX-R14).

### UX-R14 — «Elimina il contatto» is the second button of every contact

- **Severity**: minor. **Type**: UX. **Part**: U4.
- **Where**: `a_contact.tsx`.
- **Shot**: [`gallery-contact-removing`](before/gallery-contact-removing.webp).
- **What**: a red outlined pill directly under «Cambia nome», as heavy as it, on the first screenful. The confirmation is right (a dialog, the focus on «No, tienilo»).
- **Proposal**: in the bar's menu of the contact, or last in the details; the dialog as it is, its words without gender («Elimina», «Tieni»).

### UX-R15 — The QR of a real ticket is dense, and the camera sits at the fold

- **Severity**: major. **Type**: UX. **Part**: U4.
- **Where**: `the_handshake_in_person.tsx`, `.qr` and `.viewfinder` in `components.css`.
- **Shot**: [`app-08-handshake-in-person`](before/app-08-handshake-in-person.webp).
- **What**: a real ticket's link is 774 characters: its QR, drawn 310 px wide, has modules under 3 px. Two phones held face to face with the front cameras will struggle. The screen stacks the QR and the viewfinder, each 310 px: on a phone 915 px tall the viewfinder ends at the fold, on one 700 px tall it is below it, and she cannot see whether the other's QR is in view.
- **Proposal**: the QR as wide as the screen allows, to the edges of the card, the screen at full brightness asked in a line («Alza la luminosità»); the camera's picture small in a corner over it, enlarged at a tap, so that both are always in view. The ticket's length is the protocol's, not the look's: under Open.

### UX-R16 — How a handshake ends, in words

- **Severity**: minor. **Type**: words. **Part**: U4.
- **Where**: `texts/screens/the_handshake_in_person.ts`, `an_invitation.ts`, `the_handshake_at_a_distance.ts`.
- **Shot**: [`gallery-handshake-bonded`](before/gallery-handshake-bonded.webp), [`app-11-invitation-bonded`](before/app-11-invitation-bonded.webp), [`app-09-handshake-link`](before/app-09-handshake-link.webp).
- **What**: «Nuovo contatto: si presenta come Bruno, di persona.» reads as a log line. «Il tuo link, da copiare» over a field that shows `https://…/#ticket=eyJrZXki…`. «Stretta di mano di persona» as a title wraps on two lines beside «Indietro».
- **Proposal**: «{name} è tra i tuoi contatti.» and, under it, small: «Vi siete stretti la mano di persona.» The link is not shown as text: a primary «Condividi il link», a secondary «Copia», and what it is in one line (the flaw, as today). Titles: «Di persona», «A distanza», under a common «Nuovo contatto».

## Extensions, and what happened

### UX-R17 — The extension's frame is said three times, and loud

- **Severity**: major. **Type**: UI, identity. **Part**: U3 (high impact on WEB-30).
- **Where**: `design/mark.tsx`, `corner.tsx`, `.mark`, `.gesture[data-kind='extension']`, `.row .mark` in `components.css`.
- **Shot**: [`gallery-contact-no-answer`](before/gallery-contact-no-answer.webp), [`gallery-home-chats-light`](before/gallery-home-chats-light.webp), [`gallery-extension-news`](before/gallery-extension-news.webp).
- **What**: what comes from an extension is marked by a 2 px frame in its hue, a tag «Estensione «Ping pong»» sewn on the frame, a ground of its own, and a puzzle glyph on each of its gestures: four signs for one fact. On a contact it makes «Ping» the heaviest thing on the screen; on the home it puts a box in every row; on an extension's own screen it frames «Nessuna notizia.». The more it is repeated, the less it says.
- **Proposal**: one sign, the hue and the puzzle glyph, in three weights by the place. **On a row**: no box and no sign per row (the line is one line of a list); that the previews are an extension's is told once, for the place (`direction.md` § 6). **On a screen of the kernel** (a contact, what happened): a section with a small heading, the glyph and the extension's name in its hue, a hairline, no filled ground; its gestures keep the hue, without the glyph repeated on each. **On the whole screen**: the sign in the bar (UX-R5). The flaw stays as told at activation: the frame is a convention, not a wall.

### UX-R18 — The extensions: no word of what each does; the notice as a list

- **Severity**: minor. **Type**: UX, words. **Part**: U4 (and `boundary`'s words if a description is added: to note).
- **Where**: `the_extensions.tsx`, `an_extension.tsx`, `texts/screens/an_extension.ts`.
- **Shot**: [`app-06-extensions`](before/app-06-extensions.webp), [`app-07-extension-notice`](before/app-07-extension-notice.webp).
- **What**: the list reads «Messaggi — versione 0.1.0 spenta», «Ping pong — versione 0.1.0 spenta»: the same glyph, no word of what they do. The notice is one numbered list where what the extension may do and what Cumino cannot guarantee are items alike, the last two starting with «Falla:»; item 4 reads «Rispondere ai tuoi contatti (usecase/message)». The title is «Un'estensione».
- **Proposal**: each extension with a line of what it is for, in its own words (a `description` in an extension's words: a change of `boundary.Words`, minor); its state as a switch, which opens the notice as a sheet. The notice in two groups: «Cosa potrà fare», in plain words, the leaf's name under «Dettagli»; and «Cosa Cumino non può garantire», drawn with the flaw's sign. The version in the details.

### UX-R19 — «Cosa è successo» is three things, and a field named «Perché»

- **Severity**: major. **Type**: UX. **Part**: U4.
- **Where**: `what_happened.tsx`, `texts/screens/what_happened.ts`, the home's gesture `something_happened`.
- **Shot**: [`gallery-what-happened`](before/gallery-what-happened.webp), [`app-20-what-happened-empty`](before/app-20-what-happened-empty.webp).
- **What**: one screen holds what is in progress, the letters held, and the notices, the kernel's and then each extension's in its frame. A held letter is a row with «Rimandala», then a field labelled «Perché» with nothing in it, then «Mettila da parte»: the field is the reason for putting it aside, but it reads as a question the app asks, and «Perché» is also the name of the disclosure that explains a fault elsewhere. On the home the way in is a button that reads «1 lettera ferma, 2 avvisi: guarda cosa è successo».
- **Proposal**: A's words stay («Cosa è successo»). Three sections in this order: «Da sistemare» (the held letters: what it was, to whom, why it stopped in plain words, two gestures «Riprova» and «Lascia perdere»; the reason is asked in the sheet of «Lascia perdere», optional), «In corso», «Avvisi» (each with its time). On the home: a bell in the bar with the count, and a row at the top only while something is to fix.

### UX-R20 — Ping pong, the story that explains Cumino, has no moment

- **Severity**: minor. **Type**: UX. **Part**: U5.
- **Where**: the action `ping` (`extensions/ping_pong`, its `texts/it.ts`), `TheCourseOfAnAction` in `parts.tsx`.
- **Shot**: [`app-14-contact`](before/app-14-contact.webp), [`gallery-contact-no-answer`](before/gallery-contact-no-answer.webp).
- **What**: «Ping» becomes a grey notice «In corso…» for up to sixty seconds, then «pong!» or «nessuna risposta» in the same grey notice. The first conscious gesture of extension, and the first meeting with silence, look like a form's progress.
- **Proposal**: while it waits, «Ping mandato: aspetto il pong» with the seconds left; a pong that lands as a small celebration (the word large, a short movement); silence told whole and calm: «Nessuna risposta. {name} non ha il ping pong acceso, non te lo offre, o non è raggiungibile: Cumino non può dirti quale.»

## The design system

### UX-R21 — A flat hierarchy: one weight, one button shape, cards everywhere

- **Severity**: major. **Type**: UI. **Part**: U3.
- **Where**: `tokens.css` (`--text-s … --text-xl`, `--weight-strong`), `.gesture`, `.card` in `components.css`.
- **Shot**: [`gallery-gestures`](before/gallery-gestures.webp), [`gallery-contact-no-answer`](before/gallery-contact-no-answer.webp), [`gallery-tokens-light`](before/gallery-tokens-light.webp).
- **What**: four sizes and one strong weight carry titles, labels, row titles and every button. Every gesture is a pill 48 px tall, the primary filled, the others outlined: a contact shows five or six of the same weight, one of them red, and the eye finds no first. Everything of a screen sits in cards with a 20 px radius, a border and a shadow, the same for a profile, a list of settings and a notice. The palette has cumin for the primary, for links, for quiet gestures and for the menu's entries: accent everywhere is accent nowhere.
- **Proposal**: a type scale by role (display, title, body, label, caption), two weights and a third for the display; gestures in four ranks (filled, tonal, text, glyph alone), one filled per screen; lists as lists, cards only for what is one object, elevation only for what floats (sheets, menus, the floating gesture); cumin for the primary and for what is hers (her bubbles, the badge), ink for the rest.

### UX-R22 — The head of a screen: «Indietro» in words, a title that names a kind

- **Severity**: major. **Type**: UI, UX. **Part**: U3 (the bar), U4.
- **Where**: `design/screen.tsx`, `.screen > header` in `layout.css`, `Back` in `parts.tsx`, the screens' `title`.
- **Shot**: [`app-08-handshake-in-person`](before/app-08-handshake-in-person.webp), [`app-14-contact`](before/app-14-contact.webp).
- **What**: the head is «← Indietro» in cumin and then the title: the word takes a third of the line, so the longer titles wrap. The titles name the kind of screen with an article («Un contatto», «Un'estensione», «Una pagina», «Un invito»), not its subject. The head scrolls away with the page. The home's head is the title and «⋮ Menu»: nothing says "Cumino".
- **Proposal**: a bar, kept at the top: the arrow alone (48 px, its name for a screen reader), the title that is the subject (the contact's name, the extension's name), at most two gestures at the end and a menu. On the home: the mark and «Cumino», the bell, the menu.

### UX-R23 — Waits and outcomes are generic, and stay

- **Severity**: major. **Type**: UX. **Part**: U3 (a transient notice), U4 (the words).
- **Where**: `TheCourse` in `parts.tsx`, `how_it_ended` and `the_kernels_events` in `texts/screens/common.ts`.
- **Shot**: [`app-14-contact`](before/app-14-contact.webp), [`gallery-app-does-not-start`](before/gallery-app-does-not-start.webp).
- **What**: every wait is «In corso…», whatever was asked. Every end is a notice that stays under its gesture: «Fatto: l'estensione è accesa», «Era già fatto», «Non si può fare», «Non lo seguo più», «L'app non riesce a farlo». A fault says that something failed, not what she can do. The start's faults are sober and right in tone, but «un'estensione non si compone» and «il suo manifesto non si legge» are the builder's words.
- **Proposal**: a wait named by what it does («Accendo Messaggi…»), on the gesture itself; an end that went well told by the screen's new state and, at most, a brief word at the bottom that goes by itself; a notice that stays only for what stays true (a letter held, no answer). Every fault in three parts: what happened, what it means for her, what she can do.

### UX-R24 — Components the system lacks

- **Severity**: minor. **Type**: UI. **Part**: U3.
- **Where**: `packages/adapters-web/src/design/`.
- **What**: there is no face (avatar), badge, bar, floating gesture, sheet from the bottom, transient notice, switch, disclosure (only `Why`, for a fault's reason), empty state, banner she closes, text area, section heading, divider with a word (a day, a system line). Each of them is needed by a finding above, and most by extensions too.
- **Proposal**: the list, with who uses what, in `direction.md` § 8.

### UX-R25 — The gallery: a story broken, tokens not shown

- **Severity**: minor. **Type**: tools. **Part**: U3.
- **Where**: `phone/src/gallery/gallery.css` (`.gallery-story [data-part='theme']`), `the_theme.tsx` (`<label data-part="theme">`), `stories/tokens.stories.tsx`.
- **Shot**: [`gallery-theme-broken-story`](before/gallery-theme-broken-story.webp) against the real screen, [`app-05-theme`](before/app-05-theme.webp).
- **What**: the gallery's frame of a theme and the theme screen's option share the selector `[data-part='theme']`: in the gallery each option is as tall as a phone, the story 2 900 px, and the shot proves nothing. The story of the colours does not show the extension's four hues, the veil, the radii, the shadows, the durations; the type's story shows sizes, not roles.
- **Proposal**: rename the gallery's part (`data-part='frame'`); a story per foundation; a story that fails when a screen's story is taller than three phones without saying so.

### UX-R26 — No movement

- **Severity**: polish. **Type**: UI. **Part**: U3.
- **Where**: `--duration-short`, `--duration-medium` in `tokens.css`, used by the gesture's press and the introduction's dots only.
- **What**: a screen replaces another in one frame; the chat appears over the home with no passage; a menu and a dialog pop. Nothing tells where she came from or where back leads.
- **Proposal**: a short slide for a screen opened and closed, the row that grows into its chat, a sheet that rises, a press on rows; all at the two durations, none with `prefers-reduced-motion`.

## Words

### UX-R27 — The machine's words reach the user

- **Severity**: major. **Type**: words. **Part**: U4, U5.
- **Where**: `packages/phone/src/texts/`, `packages/extensions/*/texts/`.
- **Shot**: [`app-02-server`](before/app-02-server.webp), [`app-07-extension-notice`](before/app-07-extension-notice.webp), [`app-14-contact`](before/app-14-contact.webp).
- **What**: on the first three screens she meets «volto», «Dichiara di essere un trasportatore», «le caselle», «relay Nostr», `wss://auth.nostr1.com`. Later: «manifesto», «riquadro», «(usecase/ping)», «Falla:», «lettere ferme», «offerta» / «non offerta» / «Offrila» / «Ritira l'offerta», «Chiedi le estensioni in comune», «in uscita», «nessuna ricevuta», «Non lo seguo più», «q- (Cumino) · Versione: v0.0.0-846-ga18f8fe». Each is exact, and each is the code's noun.
- **Proposal**: three levels of words. Hers, always: contatto, messaggio, nome, stretta di mano, estensione. Cumino's, introduced once and then used: volto, lettera, «Cumino non garantisce». The machine's, only under «Dettagli»: relay, casella, manifesto, biglietto, riquadro, the names of leaves, addresses. The table of replacements, provisional and for A, is in `direction.md` § 4.

### UX-R28 — Who speaks, and to whom

- **Severity**: minor. **Type**: words. **Part**: U4, U5.
- **Where**: the same files.
- **What**: the app speaks in the first person («Preparo il link…», «Ho letto il suo codice», «Non lo seguo più»), in the third («Cumino non può verificarlo»), and impersonally («Non si può fare»). The contact is masculine by default («eliminalo», «tienilo», «il suo»). Details are lowercase fragments («offerta», «versione 0.1.0 spenta», «Fatto: l'estensione è accesa»).
- **Proposal**: the rules of voice in `direction.md` § 3: the first person only for what the app is doing now; «Cumino» by name when it speaks of what it knows or cannot guarantee; forms without gender; whole short sentences with a capital and a full stop, fragments only in a meta line.

## Accessibility

### UX-R29 — The page cannot be zoomed

- **Severity**: major. **Type**: a11y. **Part**: U3 (a size of the text), U6 (the measure).
- **Where**: `phone/index.html` (`maximum-scale=1.0, user-scalable=no`), WEB-31.
- **What**: decided by A on 28 Nov ("as a native app") and right for the feel. But a native app follows the system's text size, and a page that forbids the pinch gives a person with low sight nothing in exchange unless the text can grow another way. It fails WCAG 1.4.4 as it stands.
- **Proposal**: keep the viewport. Give the size back in Impostazioni → «Dimensione del testo» (three steps, a multiplier of the type tokens, which are all `rem`), and prove in U6 that every screen holds at the largest step and with Chrome's own text scaling at 200 %.

### UX-R30 — Targets under 48 px

- **Severity**: major. **Type**: a11y. **Part**: U3 (the rule and its test), U5.
- **Where**: `its_look.ts`: `[data-part='meta']` (24 px), `[data-part='send-again']` (36 px), `[data-part='older']` (40 px); the links in the server's card; the radio of a theme (20 px, saved by its label).
- **Shot**: [`gallery-chat-annotations`](before/gallery-chat-annotations.webp), [`gallery-chat-not-delivered`](before/gallery-chat-not-delivered.webp).
- **What**: the kernel's gestures are 48 px. What extensions draw is not held to it, and the chat's own gestures are the smallest of the app.
- **Proposal**: the token `--tap` as a rule for everything tappable, a class the kernel gives extensions for a small glyph with a large target, and a test on the gallery that measures every `button`, `a`, `summary` and `label` of a control (as `the_widths.test.ts` measures columns).

### UX-R31 — What a screen reader hears

- **Severity**: minor. **Type**: a11y. **Part**: U4, U5.
- **Where**: `Screen` (the `h1` focused at each move), `Slot` (the gesture's words), `Corner`, `index.html` (`<title>`).
- **What**: opening a contact says «Un contatto», not who. The gesture that opens a chat says «A tutto schermo»; the one that closes it «Riduci»; the corner «Chi ha lo schermo». On a row the name is one stop and the chat's line another, with the count somewhere inside. The document's title is «Cumino» on every screen, so the history's entries are all alike. What is right: `role="status"` and `role="alert"` on notices, the chat's polite region, landmarks, `lang="it"`.
- **Proposal**: the title is the subject (UX-R22); «Apri la chat con {name}», «Torna ai contatti»; a row with one name that reads «{name}, 2 messaggi da leggere, ultimo alle 09:57»; the document's title follows the screen.

### UX-R32 — A placeholder under AA in Lavagna; a focus ring after a move

- **Severity**: minor. **Type**: a11y. **Part**: U3, U5.
- **Where**: `its_look.ts` (`textarea`, no `::placeholder`), `.field > input`; `Slot`'s focus after it gives the screen back.
- **Shot**: [`app-19-chat-dark`](before/app-19-chat-dark.webp).
- **What**: «Scrivi un messaggio» is the browser's grey: 4.6:1 in Roano, 3.15:1 in Lavagna. Every other pair measured is AA (the chat's: `--ink-soft` on the extension's grounds 5.5 to 7.3, the fault's colour 5.3 to 7.0, the badge 7.0 and 9.0). In the shots the gesture the app moves the focus to wears the blue ring («Riduci» when a chat opens, «Più tardi» in the update's proposal, the row's glyph when the chat closes): right after a key, wrong after a tap; to verify on a phone, where the headless round cannot tell.
- **Proposal**: `::placeholder { color: var(--ink-soft) }` in the kernel's field and given to extensions; the focus the app moves goes to the screen's title or its bar, which show no ring, never to a gesture.

## Identity, and how it feels to open

### UX-R33 — The logo

- **Severity**: major. **Type**: identity. **Part**: U2.
- **Where**: `phone/assets/logo.svg`, `public/favicon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, the glyph `cumino` in `design/glyphs.ts`.
- **Shot**: [`logo-and-icons`](before/logo-and-icons.webp).
- **What**: a traced outline, chalk on slate: a dome with two long loops and three dots. It was "decent for now" (A, 24 Nov), and it is. At 48 px it reads as a ghost, a jellyfish or headphones before it reads as a dog; at 16 px as a blob. It has no colour: the app's accent, cumin, is nowhere in its icon, and the tile is the dark theme's ground even on a light home screen. There is no logotype. Inside the app the mark appears once, as the glyph of the first card.
- **Proposal**: the brief for U2 is in `direction.md` § 5: a cocker by its ears, filled shapes, cumin as the colour of the tile, a logotype, and the places where it must appear (the welcome, the home's bar, the splash, empty states, the relay's pages).

### UX-R34 — A blank page, then a grey pill

- **Severity**: minor. **Type**: performance as felt. **Part**: U2 (the splash's mark), U4.
- **Where**: `phone/index.html` (an empty `#root`), `App.tsx` (`opening`), `build/compose.ts` (the manifest).
- **Shot**: [`gallery-app-opening`](before/gallery-app-opening.webp).
- **What**: a cold start is 807 requests (PWA-8): on the round, 3.0 s on a fast line before the first screen, more on a phone's. Until the modules run the page is empty; then a grey notice, «Cumino si apre…», a third of the way down; then the screen. The manifest's `theme_color` and `background_color` are Roano's in both themes, so an installed app in the dark opens on a light flash.
- **Proposal**: a splash written in `index.html` itself (the mark and the logotype, inline, on the theme's paper), which the first screen replaces; the same picture as the installed app's splash, so that the two join. The count of requests is the build's matter, not this night's.

### UX-R35 — Empty states are a sentence

- **Severity**: polish. **Type**: UI, identity. **Part**: U3 (the component), U4.
- **Where**: `my_contacts.tsx` (`none_yet`), `what_happened.tsx`, `the_extensions.tsx`, the chat's `none`.
- **Shot**: [`app-03-home-empty`](before/app-03-home-empty.webp), [`app-20-what-happened-empty`](before/app-20-what-happened-empty.webp).
- **What**: «Non hai ancora contatti. Stringi una mano:» and two buttons at the top of an empty page; «Non è successo niente.» in a grey notice. The moments where the app has the most room are the barest.
- **Proposal**: an empty state as a component: Cumino's mark or a small drawing, one sentence, one gesture, in the middle of the screen. For the home: what a handshake is in one line, and the two ways.

## The relay's pages

### UX-R36 — The relay's address answers a person with JSON

- **Severity**: minor. **Type**: UX. **Part**: U5.
- **Where**: the relay's `GET /` (`packages/relay/src/`), read by `deploy/relay/smoke.sh`.
- **Shot**: [`relay-root`](before/relay-root.webp).
- **What**: «Il server» tells her that her letters pass by `https://relay.cumino.aleclofabbro.it`. Who opens that address sees `{"version":"v0.0.0-805-gdbdef6d","commit":…}`.
- **Proposal**: a page for a browser (what this server is, what it sees and does not, the link to its public configuration, the mark), the JSON kept for who asks for JSON (`Accept`), so that the smoke test and the deploy's check do not change.

### UX-R37 — `/assistente` is of another look

- **Severity**: minor. **Type**: UI, identity. **Part**: U5.
- **Where**: `packages/relay/src/page/index.ts` (`the_style`), `texts/it.ts`.
- **Shot**: [`relay-assistente`](before/relay-assistente.webp).
- **What**: the page is clear and honest in its words. Its look is its own: its colours are near Roano's but not the tokens (`#8a4b14` for `#8a5a2b`, `#fbf8f1` for `#fbf8f3`), its button has square-ish corners where the app's are round, it has no mark. It says «Fai il tuo volto» where the app says «Crea il volto». With the assistant stopped (since 11 Dec) the page still offers «Prendi il link».
- **Proposal**: the tokens' values written into the page's style by the build, the mark and the logotype at the top, the app's words; and the stand's state told before the button when the assistant is known to be off.

## Outside the look, noted for A

- **The length of a ticket** (774 characters in a link, a dense QR): a matter of the protocol (UX-R15).
- **A stage between "leaving" and "delivered"**: the chat cannot draw one check for "left the phone" because MSG-13 has no such stage (UX-R6).
- **Her own face**: after the first screen there is no place where she sees or changes her name. No screen of stage 1 has it (UI-5).
- **The chat is not in the address**: a slot on the whole screen is a state of the look (WEB-30), so a refresh inside a chat opens the home. Acceptable for a messenger; to weigh if the row's tap opens the chat (UX-R1).

## The shots kept for the "after"

In [`before/`](before/), 47 pictures (WebP, 540 px wide, 1.2 MB in all): `app-*` from the real round on the test site, with the app's frame; `gallery-*` from the stories (`pnpm screens`), for the cases a round does not reach; `relay-*` from the relay's pages. Beside the ones the findings name, for U6's comparison:

- [`app-15-chat-empty`](before/app-15-chat-empty.webp): a conversation with no message.
- [`app-18-home-dark`](before/app-18-home-dark.webp): the home in Lavagna, in the app.
- [`gallery-handshake-ticket-read`](before/gallery-handshake-ticket-read.webp): her QR kept after she read theirs.
- [`gallery-page-missing-part`](before/gallery-page-missing-part.webp): a page of an extension whose part the app does not carry.
- [`gallery-strip-no-network`](before/gallery-strip-no-network.webp): the strip over the home.
- [`gallery-tokens-dark`](before/gallery-tokens-dark.webp): Lavagna's colours.
- [`gallery-update-proposed`](before/gallery-update-proposed.webp): the update proposed.

The whole set of 320 shots is made again by `pnpm screens`; the real round was a script of the session, on the pattern of `scripts/end_to_end.mjs`, not kept in the repository.
