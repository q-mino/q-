# Cumino's relay: its public configuration

This is what the relay at `https://relay.cumino.aleclofabbro.it` is, who runs it, and what it sees, keeps and forgets. The phone's screen 1c points here. It is a declaration, not a guarantee: the software informs, it does not guarantee (see [Flaws, declared](#flaws-declared)). The rules behind it are in [`architecture.md`](architecture.md) § 7, "The relay" (REL-1..REL-7) and § 4 (MBX-1..MBX-9; the stand, INV-1..INV-10).

## Who runs it

- **Operator**: the Cumino project (q-mino). Contact: the [issues of the repository](https://github.com/q-mino/q-/issues).
- **Where**: one machine on AWS Lightsail in Frankfurt (`eu-central-1`, Germany), Debian 13. One relay, the phone's default (from part 3 of step 24).
- **Software**: this repository's relay (`packages/relay`, built into one module, REL-5), run by Node 24 LTS under systemd, with Caddy before it for HTTPS. Which build runs, and its source, the relay says itself: `GET /` (below). Opened in a browser, the same address shows a page in Italian of what this server is, what it sees and what it keeps, with the link to this document at the commit that runs (REL-4, since 14 Dec 2026); a program gets the three values as JSON.

## What it is for

A relay holds sealed envelopes for the phones that are not online at the same time (MBX-1). A phone deposits an envelope on a deposit address D; the phone that holds that mailbox collects it by showing the mailbox's collect secret R, whose hash is D (SEA-4). Anyone may deposit on any D; only who holds R may collect.

Since 27 November 2026 it also keeps **a stand of invitations** for **the assistant** (INV-1): a contact inside Cumino who answers questions about the project, run on Alessandro's laptop, its replies written by Claude ([`packages/assistant/README.md`](../packages/assistant/README.md)). A ticket is used once and expires in 48 hours, so no page can hold a fixed link: the assistant leaves fresh tickets on the stand, signed with a key of the stand's own, and each visitor of the page [`/assistente`](https://relay.cumino.aleclofabbro.it/assistente) who presses its button takes one.

## What it sees

- **The deposit addresses** (D) of the deposits and the collects, and the **operation ids** of the deposits (random, drawn by the phones).
- **When** envelopes arrive and **how large** they are; when a mailbox is collected and for how long a collect stays open.
- **The envelopes, sealed**: it cannot open them. Who wrote one, to whom, and what it says are inside the seal.
- **A collect secret R**, at each collect, in the `Authorization` header: it turns R into D and forgets R at once (MBX-6). R is never written.
- **The IP address** of whoever connects, as any server does: in memory, for the connection, and never written by the relay or by Caddy.
- **The assistant's tickets**, in clear, as the assistant leaves them: a ticket is a link to bond with the assistant, so whoever reads it (the relay, its operator, its provider) could bond with the assistant, as any visitor of the page can. A ticket holds no secret of a visitor.
- **When a link is taken** from the page, and which: not who took it (no account, no cookie; the address only in memory, as above).

## What it keeps, and for how long

In one SQLite database on the machine's disk (MBX-8):

- the envelopes, sealed, with their D, their position in the mailbox and the time they arrived;
- the deposits' operations (so that a phone that sends again the same deposit meets the same answer);
- the stand's **invitations** (INV-1..INV-4): at most five on the stand, each a ticket of at most 4 KiB, when it was left and until when it can be taken (24 hours, at most 48); a taken one keeps its ticket, for the one who took it to read once, until it is forgotten; one nobody took loses its ticket when its time is over;
- the **facts** of what the deposits and the stand did, in order (MBX-8, INV-8): among them each invitation's leave, which holds its ticket.

A collect changes nothing on the relay (MBX-3): no envelope is deleted when its holder's phone collects it, and every envelope, collected or not, is **forgotten after eight days** (MBX-8), checked every hour. An invitation is **forgotten a day after its time to be taken is over** (INV-8): its row within three days. The fact of its leave, with its ticket, stays as long as the log keeps a fact older than it, the deposit of an envelope not yet forgotten among them: **at most eight days** (B6). A ticket is a link to bond with the assistant, nothing more.

## What it does not keep

- **No access logs**: neither the relay nor Caddy writes a line per request (CFG-3). Caddy's two loggers that would tell of a request when it fails (its address, its path, its headers) are switched off.
- **No IP addresses**, of anyone who deposits or collects.
- **No backups**: a lost disk loses the envelopes not yet collected. The phones send again what was not answered.
- **No accounts**, no cookies, no tracking.

## The machine's journal

The machine keeps a journal for **a week** (200 MB at most): the relay's own lines (when it starts, with its version and commit; when it stops; its faults, never a request), Caddy's faults and its certificates' renewals, and the system's (among them the logins over SSH: the operator's, and the address of anyone who tries).

## The assistant's page

`GET https://relay.cumino.aleclofabbro.it/assistente` (INV-7) tells what the assistant is, that what one writes to it **leaves Cumino's network** (Claude, Anthropic's service, reads it, and the chat stays on Alessandro's laptop, where the assistant runs and he can read it), when it answers (while that laptop is on; the messages wait at most a week, MBX-2), and the steps; it takes nothing, so a preview of the link, a crawler or a reload spends no ticket. Its button sends `POST /assistente`, which takes the oldest ticket on the stand and shows its link to the test site (`https://q-mino-prova.github.io/q-/#ticket=…`) and its QR, or says there are none now; a `POST` a browser says another site sent (`Sec-Fetch-Site`, or `Origin`) takes nothing and shows the page, so another site cannot spend the links from its visitors' browsers (B6); a script can still take them all (INV-9). Reloading the page of a link sends its `POST` again and takes another. Until the assistant's key is in the relay's configuration, the page says the assistant is not there yet. The page is drawn by the relay for each request: no script, no cookie, not cached (`Cache-Control: no-store`), a strict `Content-Security-Policy`, `Referrer-Policy: no-referrer`, no CORS.

The assistant speaks to the stand over two paths (INV-5): `POST /inviter/leave_an_invitation`, signed (`Authorization: Signature <s>`, Ed25519 over `q-stand/` and the body as sent, verified with the stand's public key in the relay's configuration), and `POST /passer_by/the_invitations_on_a_stand`, which anyone may read: each invitation's id and until when, never its ticket. The configuration is public, in the unit: `CUMINO_RELAY_STANDS`, the stand's name, its inviter's public key, the site its links open (INV-6).

Every path reads at most so much of a body (B6): a deposit 256 KiB (an envelope is at most 87 382 characters, MBX-1), a collect 64 KiB, the stand's paths and the page 16 KiB; over it, `413` `{ "fault": "too_large" }`, and nothing is heard.

## The disk

The relay refuses deposits when the disk's free space falls below the greater of 1 GiB and 10% of the disk (REL-3): the answer is `507` `{ "fault": "the_relay_is_full" }`, and the phones try again later. Collects still answer. The relay looks at the disk as a whole: nothing of who fills it, nor of how much a mailbox holds.

## Version and source

`GET https://relay.cumino.aleclofabbro.it/` answers with the relay's version, its commit, and the link to the source of that commit, as the AGPL asks of a program used over a network (§ 13):

```json
{ "version": "…", "commit": "…", "source": "https://github.com/q-mino/q-/tree/<commit>" }
```

Every answer allows any origin (CORS, MBX-9): a page served anywhere, a fork's included, speaks to the relay as the PWA does.

## How the machine is kept

- HTTPS only (HTTP redirects to it); the certificate from Let's Encrypt, renewed by Caddy.
- Open to the world: ports 443 and 80 (Caddy), 22 (SSH, by key only, no root, no passwords). The relay itself listens on `127.0.0.1` only, as a user made for it at each start, and may write only its own database (systemd's isolation, REL-7).
- Debian's security updates installed every day by themselves, and the machine restarted at 04:00 UTC when an update asks for it; the relay starts again with it. Node is updated by the operator.
- Deployed by the operator from a commit pushed to this repository; if a new release does not answer with its commit, the release before comes back by itself (REL-7).

## The Nostr relays

Since Nostr's stage 1 (December 2026; REL-8, WEB-33, STK-7) a phone of the test and the release channels also declares, for every bond it makes, three **Nostr relays** beside this one: `wss://auth.nostr1.com`, `wss://nos.lol` and `wss://relay.primal.net`. Each still kept every wrap it had accepted three days after, and no longer served it a few minutes after its seven days (measured from 11 to 18 December 2026; between the third day and the seventh, not measured). Until 21 December 2026 the list had `wss://nip17.com` in place of primal, withdrawn because a collect there took up to 26 seconds: a bond made before still declares it. The phone's screen 1c names them and points here; a contact's screen tells their flaws when its mailbox has one.

### Who runs them

**Others, not the Cumino project**: they are public, free relays of the Nostr network, each run by its own operator under its own rules, which this project does not set, verify or contract. Each may change its rules, refuse, or stop at any time. Each relay's own declaration, if it has one, is its NIP-11 document (`curl -H 'Accept: application/nostr+json' https://<its host>`). All three run strfry.

### What a phone leaves there

For each letter, one **wrap**: a Nostr event of kind 1059 (NIP-59's gift wrap) whose content is the sealed envelope, exactly as this relay would get it; tagged with the mailbox's **deposit address on Nostr** (a public key derived from the mailbox's secret, not D) and with `expiration` seven days later (NIP-40); dated up to two days back at random; signed by a **throwaway key**, drawn for that letter and kept nowhere. The same wrap goes to every Nostr relay of the mailbox. To collect, the phone asks each relay for the wraps of the last nine days for that address; a relay that asks proof (NIP-42) gets a challenge signed with the mailbox's key on Nostr, which never leaves the phone's safe (no secret is sent, unlike R on this relay).

### What they see

- **The mailboxes' deposit addresses on Nostr**, when wraps arrive and how large they are, and when a mailbox is collected.
- **The wraps, sealed**: no relay can open an envelope. Who wrote one, to whom, and what it says are inside the seal.
- **The IP address** of whoever deposits and collects, as any server does, kept as each operator decides. A relay may guess that the mailboxes collected from one address are one phone's; the phone proves each mailbox on a connection of its own, which hides nothing from the IP. With more relays, more eyes.
- **That a wrap is Cumino's**: its content is a Cumino envelope, not NIP-44's form, so whoever reads the 1059s can tell Cumino's from the direct messages of other Nostr apps.

### What they do not guarantee

- **Privacy of the mailbox**: auth.nostr1.com gives a mailbox's wraps only to who proves its key; nos.lol and relay.primal.net give them to **anyone** who names the address (as most Nostr relays do, measured on 11 Dec 2026), who can then download them, sealed, and see their times and sizes.
- **Forgetting**: `expiration` asks to be forgotten after seven days; a relay may keep everything for ever. Nothing on the network proves a wrap deleted.
- **Keeping**: a relay may lose a wrap at once, refuse it (too large, too many, a key it does not like), or not answer. A letter is delivered **at least once, from at least one relay**: the phone deposits on every relay of the mailbox and, when none keeps it, tries again; the receiving phone drops a letter it already has.
- **An order**: a wrap's date is the sender's claim, moved back on purpose; the letters are ordered by their own declared times.
- **Being reached**: the app reaches only the relays its build names (its page's policy); a relay removed from the list is still reached for eight days, then no more.

## Flaws, declared

- **The name tells whose domain it is**: `relay.cumino.aleclofabbro.it` is under a personal domain of one of the project's people. When Cumino has a domain of its own, the relay moves, and the bonds that name this one move with it.
- **The provider sees what the machine has**: AWS runs the machine, so it can read its disk (the database: sealed envelopes, D, times) and, in principle, its memory (the addresses of the connections, a collect's R in flight, the TLS keys). The traffic is encrypted up to the machine, not beyond it.
- **The relay sees the traffic's shape**: which mailboxes get envelopes, when, how large, and when they are collected, from which address (in memory). It cannot read an envelope, and it does not know who holds a mailbox; but whoever runs it could watch patterns.
- **The AGPL is a norm, not a proof**: `GET /` says what the operator's build says. Nothing on the network proves that the code running is that commit, or that this page is true. Who does not trust it can run a relay of their own, from the same source.
- **Anyone can fill it** (REL-3): then every deposit is refused alike, until the relay forgets or the operator makes room; the relay says so.
- **The certificate makes the name public**: certificates are logged in public, so the name was known, and probed, from the first minute.
- **The journal holds the addresses that try SSH**, for a week: the operator's and strangers', not the phones'.
- **Anyone may empty the stand** (INV-9): each press of the button takes a link, so a script can take the day's links (twenty, AST-13), and the page then says there are none until the next day. Nothing tells a person from a script: the relay keeps no address.
- **The relay's operator, and its provider, can take links**, or read the tickets kept, and bond with the assistant, as anyone can.
- **A leaked key of the stand** lets whoever holds it put tickets of another face on the page, until the configuration changes: a visitor would bond with that face, believing it the assistant. The face's name is in the ticket, and the phone shows it.
- **A link taken while the assistant is off** works only if the assistant comes back within its ticket's 48 hours (BND-10); the page says to take another after a couple of days.
- **What you write to the assistant leaves the network**: the relay carries it sealed, like any message, but the assistant's node opens it and Claude, a service outside Cumino, reads it (AST-1, the page says so).

## Its memory

The machine has 512 MB, the relay at most 320 MB (`MemoryMax`, REL-7). Measured on the laptop (28 Nov 2026, INV-8): the relay's build is about 100 MB resident at its start and 150–165 MB after its first hundred leaves and pages with their QR (the code's first use; a second hundred adds nothing). The stand keeps nothing in memory: a page is drawn for its request and kept nowhere.

Its heap is at most 192 MB (`--max-old-space-size`): under pressure the relay stops on its own and systemd starts it again in two seconds, before the machine runs out of memory; Caddy, if it ever stops, is started again in five (REL-9). A collect left open hears the relay at least every 10 seconds (`caught_up` again, MBX-9), and one its phone let go is let go by the relay within about 20 seconds: until 28 Nov 2026 the relay kept every collect a phone let go, and fell on its memory every 80 minutes.

## For the operator

The machine and its deploy are in [`deploy/relay/`](../deploy/relay/): `deploy.sh` (from a clean checkout of a pushed commit: `deploy/relay/deploy.sh`; `rollback`, `status`, `provision`), `provision.sh` (the machine made ready, idempotent), `activate.sh` (a release made current, with the rollback), `smoke.sh` (the relay asked as a phone would, and the stand's page and count, taking no link), the systemd unit and the Caddyfile. The rules: REL-7.

**The assistant's key** (INV-6, AST-13): the assistant draws its stand's key pair at its first start. Its public half (43 characters of base64url) goes into the unit's `CUMINO_RELAY_STANDS`, `[{"name":"assistente","inviter":"<key>","app":"https://q-mino-prova.github.io/q-/"}]`, committed and pushed; then, from a clean checkout of that commit, `deploy/relay/deploy.sh provision` installs the unit again and restarts the relay, and `deploy/relay/smoke.sh` says the page has its button.
