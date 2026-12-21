# UX direction (U1)

Where Cumino's interface goes from the audit of [`review.md`](review.md): the principles, the voice, the look, the map from WhatsApp's patterns to Cumino's, what each part of the night changes, and what the home needs from `ui` to be a list of chats. It is a direction, not a specification: U2–U5 decide the forms, and mark what is of high impact where it lives. [Q, C, 13 Dec 2026]

The rule it answers to (A, 13 Dec 2026): the list of contacts and the chat must be recognisable, in use and in feel, to who uses WhatsApp, without copying it and inside the themes already chosen. **The gesture and the rhythm yes, the brand no.**

## 1. Who it is for

Eight friends, adults, on Android, who write to each other on WhatsApp every day. They did not ask for a network without a centre: a friend asked them to try one. They will give it two minutes. In those two minutes they must find a list that looks like their chats, write a message, and see it arrive. What makes Cumino different (a handshake instead of a phone number, a peer that may stay silent, extensions she turns on, a server that is told and not trusted) must be met **inside** that familiar shape, one thing at a time, when it happens.

## 2. Principles

1. **Familiar first, Cumino inside.** The shape is a messenger's: a list, a chat, a bar with an arrow. Cumino's own ideas appear where they matter, in the words and the details of that shape, never as a different shape.
2. **People before machinery.** A screen is about a person or a thing she does. Relays, mailboxes, manifests, tickets and leaves live one level down, under «Dettagli».
3. **Inform, do not repeat.** A flaw is told once, in plain words, at the moment it matters, with what she can do; then it stays where she can read it again. A flaw pinned over every screen is noise, and noise is not information.
4. **Silence is a state, not an error.** A message that waits, a ping with no pong, a contact who has not confirmed: calm colours, a sentence that says what Cumino knows and what it cannot know. The fault's red is for what broke.
5. **One first gesture per screen, under the thumb.** Each screen has one filled gesture, at the bottom or at the end of the hand's reach. What deletes is never beside it.
6. **One sign for an extension, as quiet as its place.** What comes from an extension is always told (EXT-16), by one sign in three weights: a hue on a row, a heading on a screen, a mark in the bar.
7. **Every state is designed.** Empty, waiting, held, without network, fault: each is a case of the data and has its own drawing, not a grey sentence.
8. **For everyone, measured.** AA, 48 px, a visible focus, text that can grow, a screen reader that hears who and what. Proved by tests on the gallery, not by intention.

## 3. Voice and tone

**Who speaks.** Cumino is a quiet, exact friend: it says what it knows, admits what it does not, never raises its voice. In Italian, to «tu».

- **The first person only for what the app is doing now**: «Preparo il link…», «Accendo Messaggi…». Never for a refusal («Non lo seguo più» becomes what happened).
- **«Cumino» by name** when it speaks of what it knows or cannot guarantee: «Cumino non sa dirti se li ha visti.»
- **Her and her contacts as people**: «Bruno è tra i tuoi contatti», not «Nuovo contatto: si presenta come Bruno».
- **Short whole sentences**, a capital, a full stop. Fragments only in a meta line (an hour, «in attesa»).
- **No gender assumed** of a contact: «Elimina», «Tieni», «{name} non ha risposto».
- **A fault in three parts**: what happened, what it means, what she can do.
- **Typography of the words**: «» for names quoted, … for a wait, no exclamation marks except «Pong!».
- **Three levels of words** (UX-R27):
  - _hers_, always: contatto, messaggio, nome, stretta di mano, estensione, telefono;
  - _Cumino's_, introduced once in the place where they are met, then used: volto (her name here), lettera (how a message travels), «non garantisce»;
  - _the machine's_, only under «Dettagli»: relay, casella, manifesto, biglietto, riquadro, a leaf's name, an address, a version.

## 4. Words to change (provisional, for A)

The words are C's proposals; the ones marked ◆ replace words of A's (22–23 Nov 2026) and wait for his yes before they are final. U4 and U5 apply them as provisional.

| Where             | Today                                                                  | Proposed                                                                                          |
| ----------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| First screen ◆    | «Il tuo primo volto» · «Il tuo nome» · «Crea il volto»                 | «Come ti chiami?» · «È il nome con cui ti presenti. In Cumino si chiama volto.» · «Continua»      |
| Home, a row ◆     | «ti ha» · «non ti ha ancora»                                           | nothing · «In attesa che ti aggiunga»                                                             |
| Home, empty ◆     | «Non hai ancora contatti. Stringi una mano:»                           | «Ancora nessun contatto. In Cumino ci si aggiunge stringendosi la mano.» · «Nuovo contatto»       |
| Home, the count ◆ | «1 lettera ferma, 2 avvisi: guarda cosa è successo»                    | a bell with the count; «1 messaggio non è partito»                                                |
| Menu ◆            | «Stretta di mano di persona» · «a distanza» · «Il server» · «Tema»     | «Nuovo contatto» → «Di persona» · «A distanza»; «Impostazioni» → «Tema», «Server», «Informazioni» |
| A contact, title  | «Un contatto»                                                          | the contact's name                                                                                |
| A contact ◆       | «Ti ha tra i suoi contatti» · «Non ti ha ancora tra i suoi contatti»   | «Vi siete aggiunti a vicenda» · «Non ti ha ancora aggiunto»                                       |
| A contact ◆       | «I suoi relay:»                                                        | under «Dettagli del legame»: «Server da cui passano le sue lettere»                               |
| A contact ◆       | «offerta» · «Offrila» · «Ritira l'offerta»                             | a switch: «{extension} con {name}»                                                                |
| A contact ◆       | «Chiedi le estensioni in comune»                                       | «Cosa possiamo usare insieme?»                                                                    |
| A bond made ◆     | «Nuovo contatto: si presenta come Bruno, di persona.»                  | «Bruno è tra i tuoi contatti.» · «Vi siete stretti la mano di persona.»                           |
| An extension ◆    | «Accendila» · «Spegnila» · «accesa» · «spenta»                         | a switch «Accesa»; the words stay in sentences («Accendi Messaggi»)                               |
| The notice ◆      | «Prima di accettare: cosa chiede «Messaggi» 0.1.0» · «Falla: …»        | «Cosa potrà fare Messaggi» · «Cosa Cumino non può garantire»                                      |
| The notice        | «Rispondere ai tuoi contatti (usecase/message)»                        | «Rispondere ai tuoi contatti» (the leaf under «Dettagli»)                                         |
| The notice ◆      | «Un riquadro «Chat» sulla riga di ogni contatto a cui la offri…»       | «Mostrare la chat fra i tuoi contatti e nella scheda di ognuno»                                   |
| What happened ◆   | «Lettere ferme» · «Rimandala» · «Perché» · «Mettila da parte»          | «Da sistemare» · «Riprova» · «Lascia perdere» (the reason asked there, optional)                  |
| Outcomes ◆        | «In corso…» · «Fatto: l'estensione è accesa» · «Non lo seguo più»      | the act named («Accendo Messaggi…») · the new state shown · «Non è più in corso»                  |
| The server ◆      | «Dichiara di essere un trasportatore.» · «Vede: le caselle, …»         | «Dice di trasportare le lettere senza aprirle.» · «Vede quando arrivano e quanto pesano, …»       |
| The storage ◆     | «I dati sul telefono» pinned                                           | once, closable: «I tuoi contatti e messaggi stanno solo su questo telefono. …» · «Ho capito»      |
| The update ◆      | «Un'estensione con un manifesto nuovo si ferma finché non lo accetti.» | «Se un'estensione chiede permessi nuovi, te li mostro prima.»                                     |
| The chat, slot    | «A tutto schermo» · «Riduci» · «Chi ha lo schermo»                     | «Apri la chat con {name}» · «Indietro» · «Questa schermata è di Messaggi»                         |
| The chat, stages  | «in uscita» · «consegnato» · «nessuna ricevuta in 7 giorni» · «fermo»  | «in attesa» · «consegnato» · «nessuna conferma dopo 7 giorni» · «non partito»                     |
| The chat, empty   | «Ancora nessun messaggio: scrivi il primo.»                            | «Scrivi il primo messaggio. Parte sigillato dal tuo telefono.»                                    |
| Ping pong         | «ping mandato, aspetto il pong» · «pong!» · «nessuna risposta»         | «Ping mandato: aspetto il pong…» · «Pong!» · the silence told whole (UX-R20)                      |
| The relay's page  | «Fai il tuo volto»                                                     | the app's words for the same step                                                                 |

Words that stay as they are, because they are Cumino's: «stretta di mano», «estensione», «Cosa è successo», «Come funziona Cumino», «Cosa Cumino non garantisce», the three cards' titles.

## 5. Visual personality

Inside Roano (light) and Lavagna (dark), which stay, by name and by idea: **paper and chalk, a roan coat, the colour of cumin**. The personality: a notebook kept by someone tidy, with a dog asleep next to it. Warm, plain, a little hand-made in the mark and the empty states; crisp and quiet in everything she taps.

- **Colour by role, fewer roles on a screen.** Cumin is the kernel's first gesture and what is hers: her bubbles (a tint), the badge of the unread, the selected. Ink is everything else, links and quiet gestures included. Sage, the extension's hue, is a sign and never a ground of a whole screen. Red is for what broke or deletes; ochre for a wait. U3 may redraw the values; the measures stay (AA text, 3:1 edges).
- **Eight colours of a face.** A contact's face is its initial on one of eight colours of the roan family (cumin, sage, slate, brick, ochre, plum, moss, sea), each AA with its initial in both themes, taken from the bond, so the same person has the same colour on the home, in the bar of the chat and on the card. It is the "colour of the face" of the first notes on the screens, in its simplest form; choosing it comes later.
- **Type.** The system's faces stay for the text: no file on the first visit. Roles instead of sizes: display (the welcome, an empty state), title (the bar), body, label (a gesture), caption (an hour, a status); two weights, 400 and 600, and 700 for the display only. The logotype is drawn as paths, so the brand needs no font. A font of its own is not recommended this night: it would cost a file on a first visit that is already 807 requests, for a gain the logotype gives by itself.
- **Shape.** A list is flat rows with hairlines, 72 px for a person. Cards only for one object (a profile's head, a sheet, a notice of a flaw). Radii: 4 (a bubble's tail corner), 12 (fields, cards), 18 (bubbles), full (the face, the badge, the send, the floating gesture, chips). A shadow only on what floats.
- **Density.** The bar 56 px, a row 72 px, a gesture 48 px, a line of a setting 56 px. The page's side space 16 px.
- **Movement.** Two durations (120 and 220 ms). A screen slides in from the end and out to it; a row grows into its chat; a sheet rises; a press darkens a row. None with `prefers-reduced-motion`.
- **Icons.** Lucide's, as now. Three of Cumino's own to draw with the logo: the mark, a real handshake (today `hand_heart`), a sealed letter. The puzzle stays the extension's sign.
- **The speckle.** It stays the sign of a flaw, and may be the faint ground of empty states and of the welcome: the one texture of the app.

**The brief for the logo (U2).** A cocker, known by its long ears: that is the shape to keep from the child's drawing, more than the outline. Filled shapes rather than a thin stroke, so that it holds at 16 px and on a busy home screen. A colour of its own: cumin on paper for the tile, with a dark variant; one colour only for the monochrome icon. A logotype «Cumino», lowercase or with its capital, rounded and warm, drawn as paths. It must be friendly at first sight: the person who sees it has not yet decided to trust the app. Places: the installed icon (any, maskable, monochrome), the favicon, the splash, the welcome, the home's bar (the mark alone), empty states (the mark or a small drawing), the relay's two pages, the README. The accent that comes out of it goes to U3.

## 6. From WhatsApp to Cumino

What a WhatsApp user expects, what Cumino shows today, and what it should show; who draws it (K, the kernel; M, messaging in its slot).

### The list (the home)

| Element           | A WhatsApp user expects                              | Cumino today                                                 | Cumino after                                                                                      | Who  |
| ----------------- | ---------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- | ---- |
| The bar           | the app's name, search, a menu                       | «I miei contatti», «⋮ Menu»                                  | the mark and «Cumino», the bell of what happened with its count, the menu                         | K    |
| A row's height    | about 72 px, eleven on a screen                      | 116 px, seven on a screen                                    | 72 px                                                                                             | K    |
| The face          | a round picture at the start                         | the same grey glyph for everyone                             | a round face: the initial on the bond's colour                                                    | K    |
| First line        | the name, and the time at the end                    | the name                                                     | the name (K), and the time of the last message at the end (M, in the row's `meta` area)           | K, M |
| Second line       | ticks and the last message, cut with «…»             | «ti ha»; below, a framed box with the message and its status | the status glyph and the last message; without a chat, a quiet line of why («Messaggi spenti»)    | M, K |
| Unread            | a filled round badge with a number, the name in bold | a dark pill «2 da leggere» in the middle of the box          | a round badge with the number at the end of the second line, cumin; the line in ink, the time too | M    |
| Order             | the last activity first                              | the order of the bonds                                       | the last activity, then the newest handshake, then the name                                       | K    |
| A tap on the row  | opens the chat                                       | the name opens the card; the box opens the chat              | the row opens the chat (its slot on the whole screen); with no chat, the card                     | K    |
| A tap on the face | the contact's picture and shortcuts                  | nothing                                                      | opens the contact's card                                                                          | K    |
| A new chat        | a round button at the bottom end                     | two entries of the menu                                      | a round «Nuovo contatto» at the bottom end, a sheet with the two handshakes                       | K    |
| Empty             | a hint to start a chat                               | a sentence and two buttons at the top                        | the mark, one line on the handshake, «Nuovo contatto» in the middle                               | K    |
| The extension     | —                                                    | a frame, a puzzle and a "maximize" glyph on every row        | no frame on a row: the place's sign, told once (below)                                            | K    |
| Network           | a thin band «Connessione in corso…»                  | the strip, in sentences that wrap                            | the strip, one short line («Senza rete · i messaggi aspettano»), the sentence at a tap            | K    |

On the extension's sign on a row: a row is the one place where the frame costs more than it tells, since every row would wear it. The proposal is that on a row the kernel draws no frame, and tells the place once instead: a small line under the list, or in the bar's menu, «Le anteprime sono di Messaggi», and the activation's notice, which already says that Messaggi draws on the rows. It softens WEB-30 on one place (the row), by a rule ("on a row the extension's sign is the place's, told once") and not by an exception for messaging: high impact, U3 decides and notes it. If U3 judges that a sign per row must stay, the lightest that still tells is the puzzle glyph, small and in the extension's hue, before the time.

### The chat

| Element          | A WhatsApp user expects                                | Cumino today                                                  | Cumino after                                                                                             | Who  |
| ---------------- | ------------------------------------------------------ | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ---- |
| The bar          | an arrow back, the picture, the name; a tap opens info | the name, and a pill «Messaggi · Riduci» at the end           | the arrow, the face, the name (a tap opens the card); at the end the extension's mark, small             | K    |
| The ground       | a ground of its own, the same in every chat            | the extension's sage paper, a 2 px sage edge around           | the theme's paper, no edge                                                                               | K    |
| Bubbles          | mine at the end, coloured; theirs at the start; a tail | so, without tails; mine sage green                            | mine a tint of cumin, theirs raised paper; a tail on the last of a run; runs grouped closer              | M    |
| Inside a bubble  | the text, then the time and ticks, small, at the end   | the text, then «09:48 ✓✓ consegnato»                          | the time and one glyph; the word only on the last of mine and on what is not on its way as usual         | M    |
| Ticks            | ✓ sent, ✓✓ delivered, blue read                        | a clock «in uscita», ✓✓ «consegnato»                          | a clock (waiting), ✓✓ (the receipt came), never coloured: there is no "read" (A: «Niente "letto"»)       | M    |
| Days             | a centred chip: «Oggi», «Ieri», a date                 | so                                                            | so                                                                                                       | M    |
| New messages     | a line «N messaggi non letti» at the opening           | none                                                          | the line; a round gesture to the newest when she is scrolled up                                          | M    |
| The field        | fixed at the bottom over the keyboard, grows           | so                                                            | so; its placeholder AA in both themes                                                                    | M    |
| Send             | a round button at the end of the field                 | so; sage, faded when empty                                    | so; cumin                                                                                                | M    |
| A message's info | a long press, then «Info»                              | a tap on the bubble or on its 24 px meta opens them inside it | a tap on the bubble opens a sheet: the annotations, «Copia», and for a message not sent «Invia di nuovo» | M    |
| Not sent         | a red mark on the bubble, a tap to retry               | a red word, and a bordered pill «Invia di nuovo» under each   | a red glyph in the bubble and «non partito»; retry in the sheet                                          | M    |
| Offline          | a clock on the bubble, nothing else                    | a note over the field, and the word on the bubble             | the clock on the bubble; the strip tells the network, once                                               | M, K |
| Opening          | at the newest, or at the first unread                  | at the newest                                                 | at the first unread if any, else the newest                                                              | M    |
| Back             | the arrow, and Android's back, to the list             | «Riduci», Escape, Android's back                              | the arrow and Android's back                                                                             | K    |

### Where Cumino differs, said inside the familiar shape

- **No phone numbers: a handshake.** Where WhatsApp has "new chat → pick from your address book", Cumino has «Nuovo contatto» → «Di persona» (the crossed QR) or «A distanza» (a link to share). The flaw of the link («chi lo apre diventa tuo contatto») stays before the link, as today.
- **Silence.** WhatsApp always tells something (a tick, "last seen"). Cumino may know nothing, and says so: a system line in the conversation the first time a message waits («{name} riceve i messaggi quando apre Cumino con Messaggi acceso. Cumino non sa dirti se li ha visti.»), the same calm words for a ping with no pong. Never red, never "error".
- **A letter held.** A message whose letter stopped is "not sent" in the chat's own form (the red glyph, «non partito», retry in its sheet). «Cosa è successo» is the place for all that is to fix, across extensions; the chat points to it, it does not send her there to act.
- **Extensions.** WhatsApp is one app. Here the chat is something she turned on: told when she turns it on, signed quietly in the bar of the chat, and never framing the conversation. Turning Messaggi on is offered on the home, one tap away, and stays her choice.
- **No "read", no "online", no "is writing".** Nothing is drawn in their place. The details of a message say what Cumino does know: when her phone received it, the time the other phone declared, whose signature.
- **What a server sees.** WhatsApp says "end-to-end encrypted" in a line at the top of a chat. Cumino's equivalent is the empty chat's line («Parte sigillato dal tuo telefono») and the server's screen, short, with the details folded.

## 7. References

Patterns, not brands: nothing of anyone's look is taken.

- **WhatsApp**: the anatomy of the list and of the chat, the thumb's reach, the rhythm of a conversation.
- **Signal**: how a privacy property is told in one calm line, and expanded only at a tap.
- **Briar and Delta Chat**: messengers without a central server that explain, inside the chat, why a message waits.
- **Material 3**: the top bar, the list item of two lines, the floating gesture, the sheet from the bottom, the transient notice; their sizes and states.
- **GOV.UK's content design**: plain words, one idea per sentence, an error that says what to do.
- **A paper notebook**: Roano's own reference. Warm paper, one ink, one coloured pencil.

## 8. What changes, part by part, in order

### U2 — Logo and identity

The brief of § 5. Out: the mark (SVG, three proposals in the gallery, one chosen), the logotype, the icons (any, maskable, monochrome, favicon, apple-touch), the splash's picture (which U4 writes into `index.html`), the three glyphs (mark, handshake, sealed letter), the accent for U3. Findings: UX-R33, UX-R34 (its picture), UX-R35 (the mark for empty states).

### U3 — Design system

1. **Foundations**: colour by role (cumin, ink, the sign of an extension, the eight faces, the tint of her bubble, the badge), type by role, spaces, radii, elevation, movement; `--tap` as a rule; a size of the text in three steps. (UX-R21, UX-R26, UX-R29, UX-R30)
2. **The extension's sign in three weights**, and the rule for a row; `Slot` on the whole screen under the kernel's bar. And one more rule to write: WEB-30 gives extensions a hue other than cumin "so that an extension's gesture never reads as the kernel's"; that holds on a screen where the two are side by side (a contact: «Ping» beside «Cambia nome»). On the whole screen, where the bar says whose the screen is, a part may use the palette the kernel gives it, cumin included (her bubbles, the send, the badge): otherwise the chat is sage green, and looks like another app. High impact on WEB-30: to write beside it. (UX-R5, UX-R6, UX-R17)
3. **Components, new**: the bar (`Bar`), the face (`Face`), the person's row with its areas (`lead`, `title`, `meta`, `line`, `end`) that a slot fills by subgrid, the badge, the floating gesture, the sheet (the notice of an extension, the two handshakes, a message's details), the transient notice, the switch, the disclosure («Dettagli»), the empty state, the banner she closes, the text area, the section heading, the system line. **Components, revised**: gestures in four ranks, `Card` kept for one object, `Notice` only for what stays, `Menu` without its closing entry, `Qr` and `Viewfinder` for both in view. (UX-R1, UX-R3, UX-R22, UX-R23, UX-R24, UX-R15)
4. **For extensions**: what the kernel gives a part, in `docs/architecture.md` beside EXT-16 and WEB-23: the tokens (her bubble's tint, the badge, a face's colours), the classes (a small glyph with a 48 px target, the row's areas, the placeholder), and the rules (48 px, AA, no ground of a whole screen). (UX-R30, UX-R32)
5. **The gallery**: the story of the theme repaired, a story per foundation, a test of the targets. (UX-R25, UX-R30)
6. The screens still stand at the end of U3; U4 and U5 dress them.

### U4 — The kernel's screens

In the order of what a new user meets:

1. **The frame**: the storage told once and closable, the information to its own screen, the splash, the document's title. (UX-R11, UX-R34, UX-R31)
2. **The first run**: welcome, cards (the third names Messaggi), her name, the server short with its details folded. (UX-R10, UX-R27)
3. **The home as a list of chats**: the row, the face, the order by last activity (`ui`, § 9), the row's tap, «Nuovo contatto», the proposal to turn Messaggi on, the bell, the empty state, the menu and «Impostazioni». (UX-R1, UX-R2, UX-R3, UX-R4, UX-R9, UX-R35)
4. **A contact as a profile**: the order of use, the details folded, removing in the menu. (UX-R13, UX-R14)
5. **The handshakes and the invitation**: QR and camera both in view, the exits after a bond, the words. (UX-R12, UX-R15, UX-R16)
6. **Extensions and what happened**: a line of what each does, the switch and the notice as a sheet in two groups; what happened in three sections. (UX-R18, UX-R19)
7. **Words and outcomes** everywhere: § 3 and § 4. (UX-R23, UX-R27, UX-R28)

### U5 — Extensions and the relay

1. **Messaging**: the line in the row's areas; the conversation under the kernel's bar: bubbles, ticks, the word of a stage only when it tells, the system line of silence, the unread line, the sheet of a message, targets of 48 px. (UX-R1, UX-R5, UX-R6, UX-R7, UX-R8, UX-R30, UX-R32)
2. **Ping pong**: its moment, the wait with its seconds, the silence told whole. (UX-R20)
3. **Greetings**: on the system, as the gallery's example of an extension; it is not carried by the app.
4. **The relay's pages**: `/` for a person, `/assistente` on the tokens and with the mark; then the relay's deploy and `pnpm end-to-end`. (UX-R36, UX-R37)

### What depends on what

U2's accent and mark before U3's colours; U3's bar, row and sheet before U4's home and U5's chat; U4's row (its areas, its tap) before U5's line. If the night stops early, the order of value is: the home and the chat (UX-R1, R2, R5, R6, R9), then the frame and the first run (R10, R11), then a contact (R13), then the rest.

## 9. The home as a list of chats: a slot, or `ui`?

A row like a chat's needs four things from messaging: the last message, its time, how many are to read, and the order. Today the first three are drawn by messaging's part in the row's slot (`the_chat_in_my_contacts`, MSG-15), and the fourth does not exist.

### The ways

- **(a) All by the slot.** The part keeps drawing the line; nothing changes in `ui`. It can give the anatomy (with the row's areas, § 8) but **not the order**: a part draws inside its row and cannot move rows. Rejected alone.
- **(b) `ui` reads messaging.** `my_contacts` is given, for each bond, the last message, the time and the count from messaging's read, and the kernel draws the row whole. It is the form MSG-15 and EXT-16 already rejected: a vocabulary of the kernel for one extension's data. The kernel would know what a message is. Rejected.
- **(c) A word of `boundary` for "what is new on a bond".** An extension with a slot on the row declares a read whose events have a form of `boundary`, extension-neutral: `{ at, to_attend }`. The kernel follows it for each bond and gives `ui` the order and the count. Clean and general, and the right form the day the kernel itself needs the count (the app's badge, the document's title, a second extension on the rows). It costs a change of `boundary` and of every manifest with a row slot, and the kernel following as many flows as the parts already do. Too much for this night; the door stays open.
- **(d) The order from what the kernel already knows.** The kernel carries every letter. It knows, for each bond, when the last request of an extension left or arrived, without opening it: its post office records each request sent with its bond (`a_request_has_been_sent`), and it serves each request received. A message is a request and its receipt a response (MSG), so "the last request on the bond" is "the last message in either direction"; a ping counts too, which is right for "last activity"; the kernel's own questions (the extensions in common) do not count.

### The recommendation

**The slot for what is drawn, `ui` for the order, and no vocabulary of messages in the kernel**: (a) and (d) together.

1. **The line stays messaging's**, in the row's slot, as MSG-15 has it. The kernel changes the row, not the contract: `Row` for a person has the areas `lead` (the face), `title` (the name), `meta` (the end of the first line), `line` and `end` (the second line and its end); a slot on a row lays its part into `meta`, `line` and `end` by subgrid, with the classes the kernel gives. The part keeps following `a_chat_at_a_glance`: no change of `boundary`, of the manifest, or of messaging's domain.
2. **The order is `ui`'s** (a business rule of the home, tested as one): `a_contact_seen` gains `last_activity_at`, optional, from a read of `self` over the kernel's own facts; `my_contacts.what_it_shows` orders by it, newest first, then by the handshake's time, then by the name. High impact (`ui` and a read of the kernel change): to mark `[Q, C, high impact: A to discuss]` in U4. To verify there: the sent side has its fact; whether the served side has one that carries the bond and the time, or needs one.
3. **The row's tap is the rendering's.** Where a slot is, in its place or on the whole screen, is already a state of the look and not of `ui` (WEB-30). The row with a slot opens its first slot on the whole screen; the face opens the contact (`she_opens_a_contact`, as today). No change of `ui`; MSG-15's "the row's gesture still the kernel's (to the contact)" changes, and is noted with it.
4. **Later, (c)**, when one of these comes: a second extension with a row slot (which line leads, whose badge), the app's badge or a count in the bar, or an extension whose requests should not count as activity.

### What it costs, and what it does not give

- The time and the badge are drawn by the part: until the part has read its glance, a row shows the name alone for an instant. The kernel's order does not wait for it.
- The order moves for any extension's request, not only for a message. With ping pong it is right; an extension that sends requests by itself would push its contact up. Today none does.
- A refresh inside a chat opens the home (the chat is not in the way). A messenger does the same when it is opened again.
- The falla principle holds: nothing is promised. The order is what her phone saw, and a part may draw what it likes in its areas, as an integrated extension may anywhere (told at activation).
