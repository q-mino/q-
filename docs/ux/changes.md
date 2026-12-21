# UX: what changed in the night of 13–14 December 2026 (U1–U6)

The night's plan "UX production ready": a review of the whole interface (U1, PR #99), a new logo (U2, #100), a design system drawn (U3, #101), the kernel's screens on it (U4, #102), messaging, ping pong, greetings and the relay's pages (U5, #103), and this verification (U6). Everything is on `acceptance` and on the test site, `https://q-mino-prova.github.io/q-/`; the relay `https://relay.cumino.aleclofabbro.it` is deployed at the same commit. [Q, C, 14 Dec 2026]

The starting point is [`review.md`](review.md) (37 findings), the direction is [`direction.md`](direction.md), the system is [`../design-system.md`](../design-system.md), the logo is [`identity.md`](identity.md).

**The data must be cleared? No.** No part changed what a node keeps, a ticket, a bond or the protocol. U4 adds two keys of the page's own storage (`cumino.text_size`, `cumino.told.the_storage`); nothing else.

## 1. What was verified (U6)

| Check                                                         | Outcome                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Test origin` on `9a867dd` (the merge of #103)                | green; `phone/src/build_info.js` on the site says `9a867ddd…`, channel `test`; `galleria.html` answers 200                                                                                                                                                          |
| Relay deploy (`AWS_PROFILE=cumino`, `deploy/relay/deploy.sh`) | release `9a867dd` current (previous `dbdef6d`; `43c0469` removed); `GET /` answers with that commit                                                                                                                                                                 |
| `deploy/relay/smoke.sh 9a867dd…`                              | 11 of 11 ok (TLS, commit, CORS, deposit, collect, collect left open, `/assistente` 200 with its policy, the stand empty, the journal empty); `GET /` with `Accept: text/html` is the page «Un server di Cumino»                                                     |
| `pnpm end-to-end --commit 9a867dd…`                           | 23 of 23 ok; silence «Nessuna risposta» at 60.2 s; pong 8.5 s (Anna → Bruno) and 10.2 s (back); «1 messaggio da leggere» 5.4 s after his opening; «consegnato» 13.9 s and 14.0 s; no 429; **no console error, no exception, no fault of the worker** in either page |
| `pnpm contrast`                                               | 364 of 364 pairs AA                                                                                                                                                                                                                                                 |
| `pnpm screens --targets`                                      | 496 shots; **0 targets under 48 px** (after the fixes below)                                                                                                                                                                                                        |
| Manifest and icons on the site                                | 192, 512, maskable 512 (the logo inside the safe circle: no pixel of the drawing outside the 40% radius), monochrome 512 (white on transparent), `apple-touch-icon` 180, `favicon.svg`; the page links all of them                                                  |
| The size of the text (Impostazioni)                           | on the published site: «Normale», «Grande», «Molto grande»; at «Molto grande» the text goes from 16 to 20.8 px, `cumino.text_size` kept, and kept after a reload                                                                                                    |
| The pinch                                                     | off, by A's rule (WEB-31, 28 Nov: «come app simil nativa … non dovrebbe avere la possibilità di fare zoom»); Chrome's "Force enable zoom" still zooms; the size of the text is the exchange                                                                         |

### Fixed by U6

- **The 7 targets "under 48 px"** that U5 left (the field and «Lascia perdere» of a held letter) were the measure's mistake: they are folded in a closed `details`, and the measure counted them hidden. `scripts/screens.mjs` now measures what a `details` folds open, as she finds it after her tap; open, they take a finger.
- **Measured open, two were real**, on the server's details (the first run and «Informazioni»): the link «Cosa sono i relay Nostr…», alone on its line, was 19 px tall (now a finger); an open flaw's text lay over the lower half of its summary (the summary's negative margin, now only while closed; nothing moves on the screen). The Nostr relays' flaws are a plain list like the others (a stray margin of the browser's).
- **The extensions' list**: the state's span shared `data-part="the-extension"` with the extension's screen, whose grid broke «·» and «Accesa» onto two lines of their own; and the detail's dot had no space before it («pong.· Accesa»), on every row with two parts of a detail.
- **An extension's switch, on**: «Accesa» over «Spenta, non riceve e non manda niente.» read as a contradiction (the line says what the switch would do); now «Se la spegni, non riceve e non manda niente.» (a word, provisional).

### Found, not fixed: «Non ti ha ancora aggiunto» that never goes away

Seen by U5, reproduced by U6 on the published site with the real round plus one read: after the handshake at a distance (Anna makes the link, Bruno opens it), a ping each way, a pong each way and a message each way, **Bruno's card of Anna says «Non ti ha ancora aggiunto»** (`data-state="awaited"`); Anna's card of Bruno has no such line (received).

- **It is the state, not the words.** BND-5 says the confirmation is "awaited until a letter of theirs comes on the bond, then received". Only the arrival of their **introduction** confirms (`accept_their_introduction` in `bonds/address_book`). Who opens a link sends his introduction and gets none back (BND-10: "the issuer introducing itself back" rejected, "the confirmation comes with their next letter, step 13"); and **the confirmation at a later letter was never built**: it is still listed as open in `packages/domains/src/bonds/README.md` § Open ("The confirmation at a later letter (BND-5): the entry of a letter, step 13"). So for whoever opened a link the line stays forever, and so does the home's «In attesa che ti aggiunga» with Messaggi off.
- **The fix** (a step of its own, not small): a command of `bonds/address_book` taken at every letter of theirs on the bond (a request or a response that `known` takes, the entry of `the_kernels_entry.ts` after the routing), confirming an awaited bond with the time of my clock (a branch "nothing to do" when received already, DOM-6); its fact, the database's step, the wiring, the domains' minor version, the stories. Bonds made before the fix confirm at their next letter: **no data to clear**.
- **Meanwhile** A and Daniel will see it on the phone of whoever opened the link.
- **Fixed after the verification** (14 Dec 2026, `fix/bnd5-confirmed-by-a-letter`): the kernel's entry notes every letter of theirs on a bond awaiting its confirmation (`note_a_letter_of_theirs`, BND-5); the answer to the opener's introduction is the first, so the line goes as soon as the holder's node answers. No data to clear.

## 2. What changed, by area

The pictures are an Android phone (412 px, WebP at 540 px). Before: `acceptance` at `a18f8fe`, [`before/`](before/); after: [`after/`](after/).

### The home and a contact (U4, U5)

A list of chats: the face, the name, messaging's line (its stage as a glyph, the hour, the badge of the unread), ordered by the last activity; a tap on the row opens the chat, on the face the card; «Nuovo contatto» floating, under the thumb, with «Di persona» and «A distanza» in a sheet; the bell of «Cosa è successo»; the menu down to «Estensioni», «Impostazioni», «Come funziona Cumino», «Informazioni». While Messaggi is off the home proposes it. A contact is a profile: what you do with her first, the network's details folded, «Elimina il contatto» last.

|                   | Before                                                       | After, Roano                                              | After, Lavagna                                           |
| ----------------- | ------------------------------------------------------------ | --------------------------------------------------------- | -------------------------------------------------------- |
| The home          | <img src="before/gallery-home-chats-light.webp" width="160"> | <img src="after/home-chats.light.webp" width="160">       | <img src="after/home-chats.dark.webp" width="160">       |
| Nobody yet        | <img src="before/app-03-home-empty.webp" width="160">        | <img src="after/home-empty.light.webp" width="160">       | <img src="after/home-empty.dark.webp" width="160">       |
| Messaggi proposed | <img src="before/app-07-extension-notice.webp" width="160">  | <img src="after/home-proposal.light.webp" width="160">    | <img src="after/home-proposal.dark.webp" width="160">    |
| A new contact     | <img src="before/app-04-menu.webp" width="160">              | <img src="after/home-new-contact.light.webp" width="160"> | <img src="after/home-new-contact.dark.webp" width="160"> |
| A contact         | <img src="before/app-14-contact.webp" width="160">           | <img src="after/contact.light.webp" width="160">          | <img src="after/contact.dark.webp" width="160">          |

### The chat (U3, U5)

Under the kernel's bar (arrow, face, name; the name opens the card), bubbles in runs with the tail on the last, hers on the tint of cumin; the stage as a glyph in the bubble (a clock, two checks, an alert), in words only where it tells; day separators; «N messaggi da leggere»; the composer over the keyboard with the round send; the details in a sheet with «Invia di nuovo» and «Copia il testo»; the silent peer told once, calmly, at the end of the conversation.

|                     | Before                                                         | After, Roano                                                | After, Lavagna                                             |
| ------------------- | -------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------- |
| A conversation      | <img src="before/gallery-chat-light.webp" width="160">         | <img src="after/chat.light.webp" width="160">               | <img src="after/chat.dark.webp" width="160">               |
| Empty               | <img src="before/app-15-chat-empty.webp" width="160">          | <img src="after/chat-empty.light.webp" width="160">         | <img src="after/chat-empty.dark.webp" width="160">         |
| To read             | <img src="before/app-16-home-unread.webp" width="160">         | <img src="after/chat-to-read.light.webp" width="160">       | <img src="after/chat-to-read.dark.webp" width="160">       |
| Not delivered       | <img src="before/gallery-chat-not-delivered.webp" width="160"> | <img src="after/chat-not-delivered.light.webp" width="160"> | <img src="after/chat-not-delivered.dark.webp" width="160"> |
| A message's details | <img src="before/gallery-chat-annotations.webp" width="160">   | <img src="after/chat-details.light.webp" width="160">       | <img src="after/chat-details.dark.webp" width="160">       |
| The silence         | <img src="before/app-17-chat.webp" width="160">                | <img src="after/chat-silence.light.webp" width="160">       | <img src="after/chat-silence.dark.webp" width="160">       |

### The first run (U2, U4)

The app opens on the logo; «Come ti chiami?» with her face drawn as she types; three cards of the introduction, Messaggi first; the server in three sentences, the machine's words under «Dettagli».

|                     | Before                                                  | After, Roano                                        | After, Lavagna                                     |
| ------------------- | ------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------- |
| The opening         | <img src="before/gallery-app-opening.webp" width="160"> | <img src="after/opening.light.webp" width="160">    | <img src="after/opening.dark.webp" width="160">    |
| The first face      | <img src="before/app-01-first-face.webp" width="160">   | <img src="after/first-face.light.webp" width="160"> | <img src="after/first-face.dark.webp" width="160"> |
| The introduction, 1 | <img src="before/gallery-intro-1.webp" width="160">     | <img src="after/intro-1.light.webp" width="160">    | <img src="after/intro-1.dark.webp" width="160">    |
| The introduction, 2 | <img src="before/gallery-intro-2.webp" width="160">     | <img src="after/intro-2.light.webp" width="160">    | <img src="after/intro-2.dark.webp" width="160">    |
| The introduction, 3 | —                                                       | <img src="after/intro-3.light.webp" width="160">    | <img src="after/intro-3.dark.webp" width="160">    |
| The server          | <img src="before/app-02-server.webp" width="160">       | <img src="after/server.light.webp" width="160">     | <img src="after/server.dark.webp" width="160">     |

### The handshakes and an invitation (U4)

The words («codice», «Vedi il link», «Condividi il link»), the QR and the viewfinder both in view at 412 × 915, an invitation that ends on «Apri il contatto». The ticket is as long as before (a matter of the protocol).

|                       | Before                                                            | After, Roano                                                   | After, Lavagna                                                |
| --------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------- |
| In person             | <img src="before/app-08-handshake-in-person.webp" width="160">    | <img src="after/handshake-in-person.light.webp" width="160">   | <img src="after/handshake-in-person.dark.webp" width="160">   |
| Their code read       | <img src="before/gallery-handshake-ticket-read.webp" width="160"> | <img src="after/handshake-ticket-read.light.webp" width="160"> | <img src="after/handshake-ticket-read.dark.webp" width="160"> |
| At a distance         | <img src="before/app-09-handshake-link.webp" width="160">         | <img src="after/handshake-link.light.webp" width="160">        | <img src="after/handshake-link.dark.webp" width="160">        |
| An invitation, bonded | <img src="before/app-11-invitation-bonded.webp" width="160">      | <img src="after/invitation-bonded.light.webp" width="160">     | <img src="after/invitation-bonded.dark.webp" width="160">     |

### Extensions, what happened, settings, the frame (U3, U4, U5)

The extensions with what each is for; an extension's switch and its notice as a sheet («Cosa potrà fare Messaggi», then «Cosa Cumino non può garantire»); the extension's mark in three weights (nothing on a row, a line down a section, the corner in the bar); «Cosa è successo» with «Da sistemare» first; «Impostazioni» with the theme and the size of the text; nothing pinned over every screen (the storage told once, the release in «Informazioni»).

|                        | Before                                                        | After, Roano                                              | After, Lavagna                                           |
| ---------------------- | ------------------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------- |
| Extensions             | <img src="before/app-06-extensions.webp" width="160">         | <img src="after/extensions.light.webp" width="160">       | <img src="after/extensions.dark.webp" width="160">       |
| An extension           | —                                                             | <img src="after/extension.light.webp" width="160">        | <img src="after/extension.dark.webp" width="160">        |
| Its notice             | <img src="before/app-07-extension-notice.webp" width="160">   | <img src="after/extension-notice.light.webp" width="160"> | <img src="after/extension-notice.dark.webp" width="160"> |
| A page of an extension | <img src="before/gallery-page-missing-part.webp" width="160"> | <img src="after/page.light.webp" width="160">             | <img src="after/page.dark.webp" width="160">             |
| What happened          | <img src="before/gallery-what-happened.webp" width="160">     | <img src="after/what-happened.light.webp" width="160">    | <img src="after/what-happened.dark.webp" width="160">    |
| Settings               | <img src="before/app-05-theme.webp" width="160">              | <img src="after/settings.light.webp" width="160">         | <img src="after/settings-larger.dark.webp" width="160">  |
| Information            | —                                                             | <img src="after/information.light.webp" width="160">      | <img src="after/information.dark.webp" width="160">      |
| The update             | <img src="before/gallery-update-proposed.webp" width="160">   | <img src="after/update-proposed.light.webp" width="160">  | <img src="after/update-proposed.dark.webp" width="160">  |
| No network             | <img src="before/gallery-strip-no-network.webp" width="160">  | <img src="after/strip-no-network.light.webp" width="160"> | <img src="after/strip-no-network.dark.webp" width="160"> |

### The logo and the relay's pages (U2, U5)

The head of Cumino listening, on a ground of cumin; the logotype «Cumino» drawn; the icons for every launcher. The relay's address shows a person what the server is, sees and keeps; `/assistente` wears the app's look.

|               | Before                                               | After, Roano                                              | After, Lavagna                                           |
| ------------- | ---------------------------------------------------- | --------------------------------------------------------- | -------------------------------------------------------- |
| The logo      | <img src="before/logo-and-icons.webp" width="160">   | <img src="identity/logo.png" width="320">                 |                                                          |
| The relay     | <img src="before/relay-root.webp" width="160">       | <img src="after/relay.light.webp" width="160">            | <img src="after/relay.dark.webp" width="160">            |
| `/assistente` | <img src="before/relay-assistente.webp" width="160"> | <img src="after/relay-assistente.light.webp" width="160"> | <img src="after/relay-assistente.dark.webp" width="160"> |

## 3. High impact, for A

Every decision C took where A would have, marked `[Q, C, high impact: A to discuss]` where it lives. Ordered by how much is built on it: the first ones are under everything else.

1. **The logo: Cumino listening** (U2, PWA-7). _Scenario_: A asked for a logo «più carino» (13 Dec). _Case_: four proposals drawn. _Decision_: the head tilted as a dog listening, filled shapes on cumin `#bf7f2e`. _Set aside_: from the front, in profile, in chalk (all in the gallery, `Design/Identity`). Everything's colour comes from its ground.
2. **No longer a tracing of the child's drawing, nor chalk on slate** (U2, PWA-7). _Scenario_: on 24 Nov A asked for «ricalco fedele e semplificato del disegno del figlio». _Case_: the tracing was what UX-R33 found weak (a ghost at 48 px). _Decision_: the drawing gives the long ears, the long muzzle and the eyes, not the outline; Roano's colours on cumin. _Set aside_: the tracing made bold; slate as the ground.
3. **One cumin, the logo's gold, with dark words on it, in both themes** (U2 "a second cumin", U3 point 5; WEB-34). _Case_: the app's accent was a brown with light words in Roano and a sand in Lavagna; the logo brought a third. _Decision_: `--cumin` is the logo's ground in both themes, `--on-cumin` its ink (4.7:1); `--cumin-ink` and `--cumin-tint` per theme. _Set aside_: the logo in the old `--cumin` (its ink at 2.7:1); a cumin per theme.
4. **What the kernel gives an extension is the look, not a kit** (U3, WEB-35). _Case_: an extension imports nothing of the kernel (GR-10). _Decision_: every token and 24 classes with a written anatomy (`.gesture`, `.bubble`, `.composer`, `.row-areas`, …), drawn with plain elements; a contract by convention, declared. _Set aside_: a package of components an extension imports (an arrow of the graph). Messaging, ping pong and greetings are built on it.
5. **One mark of an extension, in three weights** (U3, WEB-30). _Case_: a 2 px frame, a tag, a ground and a puzzle on every row and around a conversation (UX-R5, R17). _Decision_: the puzzle and the name in the hue, as quiet as the place: nothing on a row (one credit under the list), a line down a section on a screen of the kernel's, the corner at the end of the bar on the whole screen. _Set aside_: the frame lighter; a puzzle per row; no sign at all.
6. **Cumin to an extension, by the place** (U3, WEB-30 (d)). _Case_: WEB-30 kept cumin from extensions so their gestures never read as the kernel's; a chat in sage looked like another app. _Decision_: the rule holds side by side (a screen of the kernel's); on the whole screen and in a row's areas a part may use cumin. _Set aside_: sage bubbles and send.
7. **The kernel's bar over a slot on the whole screen** (U3, WEB-30). _Decision_: the arrow that gives the screen back, her face and name, the corner; the theme's paper. _Set aside_: the corner as a pill «Riduci».
8. **The order of the home, and where "the last activity" comes from** (U4, UI-7). _Scenario_: Bruno writes to Anna; she expects his row at the top. _Case_: the kernel records what it sends with its time; what it serves leaves no fact of the kernel's. _Decision_: the order is `ui`'s; the last activity is the latest of the last request her node sent on the bond (from the node's log) and the hour the row's part shows (`time[data-area='meta'][datetime]`). _Set aside_: `ui` reading messaging; a word of `boundary` for "what is new"; **a fact of the post office for a request served** (the right source, to do: then the row's hour can go); the sent side alone. _The flaw, told_: a part may write any hour.
9. **The menu of `ui` and the home's gestures** (U4, UI-7): the handshakes from the menu to the floating gesture and its sheet; «Cosa è successo» a bell; «Il server» and «Tema» inside «Informazioni» and «Impostazioni». _Set aside_: the seven entries.
10. **Messaggi preinstalled, off, and proposed on the home** (U4, UX-R9): one tap to its notice, one to turn it on. _Set aside_: on by default (it would undo A's choice of 26 Nov, the first conscious gesture); a line «Messaggi spenti» on every row.
11. **A new screen of `ui`, `the_information`** (U4, WEB-36): the release and the storage told there only, not pinned over every screen.
12. **`GET /` of the relay answers a browser with a page** (U5, REL-4 amended): `text/html` asked by name → the page; anything else → the JSON as before (`Vary: Accept`). _Set aside_: a path of its own; HTML for every `GET`; a static file from Caddy. Deployed.
13. **MSG-13 softened: a glyph without its word** on a delivered message and on hers waiting that are not the last (U5). Always named for a screen reader. _Set aside_: words everywhere; colour alone.
14. **A key new in an extension's words: `waits`** (U5, WEB-22): an extension may give the sentence of an action's wait (ping pong's «Mando il ping e aspetto il pong: fino a un minuto…»). _Set aside_: the leaf's first event told meanwhile (a change of `ui`); the seconds left.
15. **No stage "sent" (one check)** (U5): the office has no fact for "left the phone"; a clock, then two checks. To discuss: a fact of the post office the read could tell.

## 4. Choices for A

All provisional, taken by C so that the night could go on. The whole lists are in the pull requests: words of the kernel in #102 § Choices for A, of the extensions and the relay in #103 § Choices for A.

| Choice                                                   | Taken                                                                                                                                                 | Set aside                                                                                  |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| A font of Cumino's own                                   | the system's faces (no file; the first visit is 3.5 MB already)                                                                                       | a self-hosted file (weight not measured: a download, A's)                                  |
| The pinch on the page (WEB-31, A's of 28 Nov)            | kept off, three sizes of the text in exchange                                                                                                         | the pinch (WCAG 1.4.4 strictly asks for it)                                                |
| The size of the text                                     | the device's (page storage), worn before the first paint                                                                                              | a choice of `user`'s, followed by her other phones                                         |
| What extensions draw with                                | the look: tokens and classes                                                                                                                          | a kit of components (point 4 above)                                                        |
| A green for "done"                                       | moss, a fourth hue beside ochre, red and slate                                                                                                        | no colour for "done"                                                                       |
| The floating gesture                                     | words and glyph, «Nuovo contatto»                                                                                                                     | the glyph alone                                                                            |
| The logotype                                             | «Cumino» with its capital, the dot of the i a seed of cumin                                                                                           | lower case; a plain dot                                                                    |
| The introduction's second card                           | the sealed letter                                                                                                                                     | `mail`                                                                                     |
| The home's title                                         | «Cumino»                                                                                                                                              | «I miei contatti»                                                                          |
| The first face                                           | «Come ti chiami?», «volto» named once                                                                                                                 | «Il tuo primo volto» / «Crea il volto»                                                     |
| A contact's line                                         | «In attesa che ti aggiunga» / «Non ti ha ancora aggiunto» / «Vi siete aggiunti a vicenda»                                                             | «ti ha», «non ti ha ancora»                                                                |
| Offering an extension to a contact                       | a switch, «Potete usarla insieme» / «Non la usi con questo contatto»                                                                                  | «offerta», «Offrila», «Ritira l'offerta»                                                   |
| Turning an extension on                                  | a switch «Accesa» / «Spenta», the notice «Cosa potrà fare …», «Accendi» / «Non ora»; on, the line «Se la spegni, non riceve e non manda niente.» (U6) | «Accendila», «Accetto» / «Non accetto», «Spenta, non riceve…» under «Accesa»               |
| What happened                                            | «Da sistemare», «Riprova», «Perché (se vuoi dirlo)», «Lascia perdere», «Tutto a posto»                                                                | «Lettere ferme», «Rimandala», «Perché», «Mettila da parte»                                 |
| Waits and outcomes                                       | «Un momento…», «Non è stato possibile», «Non è più in corso»                                                                                          | «In corso…», «Non si può fare», «Non lo seguo più»                                         |
| A ticket                                                 | «codice» in person, «invito» / «stretta di mano» elsewhere                                                                                            | «biglietto»                                                                                |
| A message's stages                                       | «in attesa», «nessuna conferma dopo 7 giorni», «non consegnato», «non partito», «lasciato perdere»                                                    | «in uscita», «nessuna ricevuta in 7 giorni», «non consegnabile», «fermo», «messo da parte» |
| The silence                                              | «Il tuo contatto riceve i messaggi quando apre Cumino con Messaggi acceso. Cumino non sa dirti se li ha visti.»                                       | told only in a message's details                                                           |
| Ping pong's outcomes                                     | «Pong!», «Nessuna risposta. Il tuo contatto non ha il ping pong acceso, …: Cumino non sa dirti quale.»                                                | «pong!», «nessuna risposta»                                                                |
| The credit under the list                                | «Le anteprime sono di Messaggi.»                                                                                                                      | —                                                                                          |
| The proposals' names, the relay's word for the signature | «In ascolto», «Di fronte», «Di profilo», «Col gesso»; `cumino: 'Cumino'`                                                                              | —                                                                                          |

## 5. The review's findings, where they stand

**Solved**: 29. **In part**: 8. **Open**: none; what is left is in the last column.

| #      | Finding                                           | State                 | What is left                                                                                          |
| ------ | ------------------------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------------- |
| UX-R1  | A row of the home is not a chat row               | solved (U4, U5)       |                                                                                                       |
| UX-R2  | The home is not ordered by last activity          | solved (U4)           | the source of a served request (high impact 8)                                                        |
| UX-R3  | No primary action within the thumb                | solved (U4)           |                                                                                                       |
| UX-R4  | «ti ha», «non ti ha ancora» on every row          | solved (U4)           | the line stays for who opened a link: the defect of § 1                                               |
| UX-R5  | The chat has no back, and reads as another app    | solved (U3, U5)       | Android's back on a real phone                                                                        |
| UX-R6  | Bubbles: status words, sage, a pill per fault     | solved (U5)           | no "sent" stage (high impact 15)                                                                      |
| UX-R7  | The silent peer not explained where it happens    | solved (U5)           |                                                                                                       |
| UX-R8  | What a chat is missing                            | solved (U5)           |                                                                                                       |
| UX-R9  | The first message asks a detour                   | solved (U4)           |                                                                                                       |
| UX-R10 | The first run: a bare form, then a wall           | in part (U4)          | the order welcome → cards → name is `ui`'s and unchanged                                              |
| UX-R11 | The frame takes the top and the bottom            | solved (U4)           |                                                                                                       |
| UX-R12 | An invitation accepted ends in a dead end         | solved (U4)           |                                                                                                       |
| UX-R13 | A contact's screen buries what she does           | solved (U4)           |                                                                                                       |
| UX-R14 | «Elimina il contatto» second                      | solved (U4)           |                                                                                                       |
| UX-R15 | The QR is dense, the camera at the fold           | in part (U4)          | both in view now; the ticket's length is the protocol's                                               |
| UX-R16 | How a handshake ends, in words                    | solved (U4)           |                                                                                                       |
| UX-R17 | The extension's frame said three times            | solved (U3)           |                                                                                                       |
| UX-R18 | The extensions: no word of what each does         | solved (U4, U6)       |                                                                                                       |
| UX-R19 | «Cosa è successo» is three things                 | solved (U4)           |                                                                                                       |
| UX-R20 | Ping pong has no moment                           | in part (U5)          | words and the wait done; a moment for the pong asks the kernel to know an extension's good end        |
| UX-R21 | A flat hierarchy                                  | solved (U3)           |                                                                                                       |
| UX-R22 | The head of a screen                              | solved (U3, U4)       |                                                                                                       |
| UX-R23 | Waits and outcomes generic                        | solved (U3, U4, U5)   | a switch that waits is not drawn waiting                                                              |
| UX-R24 | Components the system lacks                       | solved (U3)           |                                                                                                       |
| UX-R25 | The gallery: a story broken, tokens not shown     | in part (U3)          | a story that fails when a screen's story is too tall                                                  |
| UX-R26 | No movement                                       | in part (U3)          | durations and `prefers-reduced-motion` done; no passage between screens                               |
| UX-R27 | The machine's words reach the user                | solved (U4, U5)       |                                                                                                       |
| UX-R28 | Who speaks, and to whom                           | solved (U4, U5)       |                                                                                                       |
| UX-R29 | The page cannot be zoomed                         | in part (U4)          | the pinch off by A's rule; the size of the text instead; Android's own text scaling to try on a phone |
| UX-R30 | Targets under 48 px                               | solved (U3, U5, U6)   |                                                                                                       |
| UX-R31 | What a screen reader hears                        | in part (U4, U5)      | names written; not heard with TalkBack                                                                |
| UX-R32 | A placeholder under AA; a focus ring after a move | in part (U3)          | AA measured; the ring after a tap to see on a phone                                                   |
| UX-R33 | The logo                                          | solved (U2)           | the installed icon on a real launcher                                                                 |
| UX-R34 | A blank page, then a grey pill                    | solved (U2, U4)       |                                                                                                       |
| UX-R35 | Empty states are a sentence                       | solved (U3, U4)       |                                                                                                       |
| UX-R36 | The relay's address answers with JSON             | solved (U5, deployed) |                                                                                                       |
| UX-R37 | `/assistente` of another look                     | solved (U5, deployed) | with the stand empty it still offers «Prendi il link»                                                 |

## 6. Open

1. ~~**The confirmation at a later letter** (BND-5, § 1): the defect A and Daniel will meet first.~~ Fixed on 14 Dec 2026 (§ 1).
2. **A fact of the post office for a request served** (high impact 8), then the row's hour can go; and with it, perhaps, a stage "sent".
3. **On a real phone, not provable here**: the composer over the keyboard, Android's back on a sheet and on a chat, TalkBack on a bubble and on the send, the focus ring after a tap, Android's own text scaling (the reset's `text-size-adjust: 100%` may hold it back), the installed icon and the themed one, iOS (`interactive-widget` does not exist there).
4. A switch that waits is not drawn waiting; her own face after the first screen; the passage between screens; ping pong's moment.
5. `pnpm end-to-end:assistant`: edited by U5, not run (the assistant stopped since 11 Dec).

## 7. What to try on the phone (A and Daniel, Android)

No data to clear. Each of you, on your own phone, in light and then in dark (Impostazioni → Tema, or the phone's own dark mode with «Come il telefono»).

1. **Update**: open the installed «Cumino prova»; when «C'è una versione nuova di Cumino.» appears, «Aggiorna». In ⋮ → «Informazioni» the version ends with the commit of `acceptance`.
2. **The icon**: the launcher's icon changes by itself when Chrome next reads the manifest (it may take a day). Do not uninstall to see it: the data may go with it. With Android's themed icons on, the icon should be Cumino's head in one colour.
3. **The home**: your contacts as chats, the newest on top; a tap on a row opens the chat, a tap on the face the card; «Nuovo contatto» at the bottom right. If Messaggi is off, the home proposes it: turn it on from there.
4. **A chat with each other**: write a few messages, with the other's app closed: the clock, then two checks when the other opens Cumino; after a minute without an answer, the calm line at the bottom. Open the other's chat: «N messaggi da leggere», the composer over the keyboard, the send in cumin; tap a bubble: its details in a sheet; close it with Android's back. Scroll up, then the round button back to the newest.
5. **Ping pong**: ⋮ → «Estensioni» → «Ping pong» → turn it on; on the other's card, its switch on; «Ping»: «Pong!» if the other has it on and Cumino open, «Nessuna risposta» after a minute if not.
6. **A new handshake in person** (only if you want a second bond: it makes one): «Nuovo contatto» → «Di persona»: the code and the camera on one screen; read each other.
7. **Impostazioni**: «Dimensione del testo» → «Molto grande», go through the home, a chat, a contact; then back. Also try Android's own font size (Settings → Display) and say whether Cumino follows it.
8. **TalkBack** (if you like): a bubble, the send button, the row of a contact: what it says.
9. **The relay**: open `https://relay.cumino.aleclofabbro.it` in Chrome: a page «Un server di Cumino»; `…/assistente` in the app's look.
10. **Known**: whoever opened the other's link sees «Non ti ha ancora aggiunto» on the other's card, and it does not go away. It is the defect of § 1, not your phones.
