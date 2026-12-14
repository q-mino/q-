// What every screen is given by the rendering (UI-1, UI-3, ADP-7, WEB-4,
// WEB-5): her node, the device's sources (an id, the time, the camera), the
// count of her node's changes, which the screens follow to read it again,
// and the two hands of a turn: what it asks, handed to `user` in order, and
// where it goes, on the way. Since part 22.2 the words of each extension
// the kernel draws in its mark, and whether a screen is the one shown (a
// part of an extension is served only then, EXT-4). Since part M4 of
// messaging the parts the app carries, each a component of its extension's
// (K-3, WEB-23).

import { computed, type ReadonlySignal } from '@preact/signals'
import type * as boundary from '@q-mino/boundary'
import type * as zz from '@q-mino/domains/library'
import * as ui_value from '@q-mino/domains/ui/_value.ts'
import type * as activities_value from '@q-mino/domains/user/activities/_value.ts'
import { createContext, type FunctionComponent } from 'preact'
import { useContext } from 'preact/hooks'
import type { AFacing, AScan } from '../camera/index.ts'
import type { TheWordsOfASlot } from '../design/index.ts'
import type { HerNode } from '../her_node/index.ts'
import type { TheSizeOfTheText } from '../theme/index.ts'

/** The device's sources the screens draw from at a gesture (WEB-4, WEB-5), given by the composition root as they are. */
export interface TheDevice {
  /** An id named before the first attempt (DOM-12): an activity's, a face's, a bond's to be (`ids_drawn_at_random`). */
  readonly draws_an_id: () => string
  /** The device's clock (`the_device_s_clock`). */
  readonly clock: zz.Clock
  /**
   * The device's camera, facing where the screen asks (`user`, the front
   * camera; `environment`, the rear one), played in the screen's video, its
   * QRs' texts read, the one before turned off first (`the_camera`,
   * `scan_with_a_camera`, WEB-2).
   */
  readonly scans: (video: HTMLVideoElement, facing: AFacing) => Promise<AScan>
  /** The phone's share and clipboard, by the parts the screens use: the page's `navigator`, given as it is (WEB-5). */
  readonly the_navigator: TheNavigatorsSharing
  /** The size of the text on the page (WEB-34), read and chosen on the settings' screen; without it the screen offers none (the gallery's frames, the tests). */
  readonly the_size_of_the_text?: TheSizeOfTheText
}

/**
 * What the information's screen tells that is not her node's (UX-R11),
 * given by the composition root: the release she runs, and what the
 * browser said it does with the data on the phone (WEB-11).
 */
export interface TheInformationGiven {
  /** The release: its name as its build wrote it, its commit, when it was committed (none where the build does not know), where its code is read; whether it is a test release. */
  readonly release: {
    readonly version: string
    readonly commit: string
    readonly committed_at: string | undefined
    readonly the_code: string
    readonly on_the_test_channel: boolean
  }
  /** The storage, as the browser said it keeps it (WEB-11). */
  readonly storage: 'persistent' | 'best_effort' | 'not_told'
}

/**
 * The parts of the page's `navigator` a link is shared with (WEB-18): the
 * phone's share (Web Share, missing where the browser has none), and the
 * clipboard, where she copies it instead.
 */
export interface TheNavigatorsSharing {
  readonly share?: (data: { readonly url: string }) => Promise<void>
  readonly clipboard: { readonly writeText: (text: string) => Promise<void> }
}

/** The words every screen shares (provisional, A to confirm: the words she reads, UI-5). */
export interface TheCommonTexts {
  /** The gesture back. */
  readonly back: string
  /** While the app reads her node at its start. */
  readonly opening: string
  /** Her node's reads at the start failed (WEB-18): the fault told, never an endless wait. */
  readonly it_does_not_start: string
  /** Over the fault's message, whole. */
  readonly why: string
  /** A record the node keeps is out of its form (WEB-8): the data of an older test release, which she can clear. */
  readonly the_data_of_an_older_test_release: string
  /** Her gesture on those data, on the test channel only (WEB-8): the node's database deleted, the app opened again. */
  readonly clear_the_data_and_start_again: string
  /** What a screen asked, in progress. */
  readonly in_progress: string
  /**
   * How an activity ended, by its case (USR-3); an extension's end is told
   * in its own words, never the kernel's (EXT-16, WEB-22).
   */
  readonly how_it_ended: Readonly<
    Record<
      Exclude<activities_value.how_it_ended['ended'], 'the_extension_told_how_it_ended'>,
      string
    >
  >
  /** Why an extension cannot be reached (USR-3). */
  readonly cannot_be_reached: Readonly<
    Record<
      Extract<
        activities_value.how_it_ended,
        { ended: 'the_extension_cannot_be_reached' }
      >['because'],
      string
    >
  >
  /** What a kernel's leaf said, by its event (USR-3), told after how it ended; an event with no words here is told by how it ended alone. */
  readonly the_kernels_events: (event: string) => string | undefined
  /** A gesture handed to her node that did not reach it (a fault of the app's, never hers). */
  readonly something_went_wrong: string
  /** The title of a flaw told on a screen, the same everywhere (WEB-27's `Flaw`, WEB-29). */
  readonly what_it_does_not_guarantee: string
  /** The kernel's mark of an extension: its name, from its words (EXT-16, WEB-22). */
  readonly the_mark_of: (name: string) => string
  /**
   * A word of an extension the app does not have (its name, a point's label,
   * an event's words), drawn as a fault by the name in the manifest it is
   * for, in place of the whole text that would hold it: never silently that
   * name (WEB-22).
   */
  readonly a_word_missing: (name: string) => string
  /** Over every screen while her phone tells it has no network (UI-5's strip). */
  readonly no_network: string
  /** Over every screen while the relay did not answer (UI-5's strip): her letters wait. */
  readonly the_relay_does_not_answer: string
  /** Over every screen while the relay answered it is full (UI-5's strip, REL-3): her letters wait for its room. */
  readonly the_relay_is_full: string
  /** Over every screen while none of the Nostr relays of her configuration answered (UI-5's strip; Nostr's stage 1). */
  readonly the_nostr_relays_do_not_answer: string
  /** The title over the flaws of the Nostr relays (Nostr's stage 1, plan § 2.9): on the server's screen and a contact's with a Nostr relay. */
  readonly what_the_nostr_relays_do_not_guarantee: string
  /** The flaws of the Nostr relays, one sentence each (plan § 2.9; V16, V18, V21, V22, STK-7, BND-4). */
  readonly the_flaws_of_the_nostr_relays: readonly string[]
  /** The kernel's words around an extension's points in its mark (EXT-16, WEB-22). */
  readonly the_points: ThePointsTexts
}

/** The kernel's words around an extension's points (provisional, A to confirm): the extension's own words are its (`texts/`, EXT-16). */
export interface ThePointsTexts {
  /** The gesture that opens a page, by its label in the extension's words. */
  readonly opens_the_page: (label: string) => string
  /** A slot or a page whose part the app does not carry (WEB-23): a fault of the app's composition. */
  readonly no_document: string
  /** A part whose module did not load (the network, K-3): a fault, drawn again at the next opening. */
  readonly the_part_does_not_load: string
  /** A part that fell while drawn (an exception of the extension's code, K-3): a fault, the rest of the screen drawn. */
  readonly the_part_fell: string
  /** The kernel's words around a slot (WEB-30): its gestures to the whole screen and back, its corner. */
  readonly the_slot: TheWordsOfASlot
}

/**
 * A part's component, as its module exports it (`part`, EXT-16, K-3): a
 * function component of the extension's, given what the kernel gives a part
 * (`boundary.WhatAPartIsGiven`), drawn in the kernel's mark.
 */
export type APartsComponent = FunctionComponent<boundary.WhatAPartIsGiven>

/** A point of an extension's that holds a part: a slot, or a page, by its name in the manifest. */
export interface APointWithAPart {
  readonly point: 'slot' | 'page'
  readonly name: string
}

/**
 * A part as the app carries it, an ADT (WEB-23): carried, its module
 * imported when first drawn (only an active extension's part is drawn, so
 * off its files are not loaded, A, 24 Nov 2026); or not carried, which the
 * app draws as its own fault (`APartNotDrawn`).
 */
export type APartOfTheApp =
  | { readonly part: 'carried'; readonly imports: () => Promise<APartsComponent> }
  | { readonly part: 'not_carried' }

/** The parts the app carries, by their extension and their point (the composition root's, from the manifests it carries). */
export type ThePartsOfTheApp = (extension: string, point: APointWithAPart) => APartOfTheApp

/** What every screen is given by the rendering. */
export interface TheApp {
  readonly node: HerNode
  readonly device: TheDevice
  readonly common: TheCommonTexts
  /** How many times her node changed since the app opened: a screen reads it again at each. */
  readonly changes: ReadonlySignal<number>
  /** What a turn asks (UI-3), handed to her node in the order asked. */
  readonly asks: (what: ui_value.what_it_asks) => void
  /** Where a turn goes (UI-1), on the way. */
  readonly goes: (where: ui_value.where_it_goes) => void
  /** The words of an extension in the app's language (EXT-16), none if the app has none for it. */
  readonly words: (extension: string) => boundary.the_words_of_an_extension | undefined
  /** The parts the app carries (K-3); none carried, each drawn as the app's fault. */
  readonly parts: ThePartsOfTheApp
  /** What the information's screen tells of the release and of the storage; none where the composition root gives none. */
  readonly the_information: TheInformationGiven | undefined
}

/** What a screen asked, drawn now: a new activity's id and the time (UI-3, WEB-4). */
export const what_it_asked_now = (device: TheDevice): ui_value.what_it_asked =>
  ui_value.what_it_asked.parse({ activity_id: device.draws_an_id(), at: device.clock.now() })

/** How an activity ended, in her words: its case, then what the kernel's leaf said when it has words for it. */
export const the_words_of_an_end = (
  common: TheCommonTexts,
  how: activities_value.how_it_ended,
): string => {
  // An extension's end has no kernel's words: told here with none of its own, the fault of its missing word (WEB-22).
  if (how.ended === 'the_extension_told_how_it_ended') return common.a_word_missing(how.said.event)
  const ended = common.how_it_ended[how.ended]
  if (how.ended === 'the_extension_cannot_be_reached')
    return `${ended}: ${common.cannot_be_reached[how.because]}`
  if (how.ended === 'no_longer_followed') return ended
  const said = common.the_kernels_events(how.said.event)
  return said === undefined ? ended : `${ended}: ${said}`
}

/** A word of an extension, or the fault of its missing, by the name in the manifest it is for (WEB-22). */
export const the_word_or_its_fault = (
  common: TheCommonTexts,
  word: string | undefined,
  name: string,
): string => word ?? common.a_word_missing(name)

/**
 * A text that holds a word of an extension: written with it, or, missing,
 * the fault of its missing in place of the whole text (WEB-22).
 */
export const in_its_words = (
  common: TheCommonTexts,
  word: string | undefined,
  name: string,
  text: (word: string) => string,
): string => (word === undefined ? common.a_word_missing(name) : text(word))

/**
 * How an action of an extension ended, in her words (EXT-16): with what its
 * extension answered, its own words for its event, a fault when it has none
 * (WEB-22); else as any activity ends.
 */
export const the_words_of_an_actions_end = (
  common: TheCommonTexts,
  words: boundary.the_words_of_an_extension | undefined,
  how: activities_value.how_it_ended,
): string => {
  if (how.ended !== 'the_extension_told_how_it_ended') return the_words_of_an_end(common, how)
  return the_word_or_its_fault(common, words?.events[how.said.event], how.said.event)
}

/** The app, given by the root to every screen (a context: static wiring, the same at every render). */
export const TheAppContext = createContext<TheApp | undefined>(undefined)

/** Whether the screen is the one shown, the last of the way (UI-1): told by the root to each screen it keeps. */
export const TheScreenIsShown = createContext<ReadonlySignal<boolean>>(computed(() => false))

/** Whether this screen is the one shown. */
export const the_screen_is_shown = (): ReadonlySignal<boolean> => useContext(TheScreenIsShown)

/** The app the root gave this screen. */
export const the_app = (): TheApp => {
  const app = useContext(TheAppContext)
  if (app === undefined) throw new Error('a screen outside the screens')
  return app
}
