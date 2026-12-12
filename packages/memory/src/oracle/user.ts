// The module of `user` in q-'s oracle (TST-2, MBX-7; USR-1, part 15.2): the
// state of its three offices, beside the kernel's in the phone's cell (the
// activities she asked, her drafts, her choices); its predicates and
// selections as functions of that state, the meaning from the domain's
// `dsl` (DOM-5); its facts' writes; and each office's command and read
// ports over a cell. On the model of `extensions.ts`.

import type { TheUsersOfficesPorts } from '@q-mino/adapters-common'
import * as zz from '@q-mino/domains/library'
import { registry as activities_registry } from '@q-mino/domains/user/activities/_registry.ts'
import { registry as drafts_registry } from '@q-mino/domains/user/drafts/_registry.ts'
import { registry as choices_registry } from '@q-mino/domains/user/choices/_registry.ts'
import type * as activities_fact from '@q-mino/domains/user/activities/_fact.ts'
import type * as activities_predicate from '@q-mino/domains/user/activities/_predicate.ts'
import type * as activities_query from '@q-mino/domains/user/activities/_query.ts'
import type * as activity_selections from '@q-mino/domains/user/activities/_activity_selection.ts'
import type * as drafts_fact from '@q-mino/domains/user/drafts/_fact.ts'
import type * as drafts_predicate from '@q-mino/domains/user/drafts/_predicate.ts'
import type * as drafts_query from '@q-mino/domains/user/drafts/_query.ts'
import type * as draft_selections from '@q-mino/domains/user/drafts/_draft_selection.ts'
import type * as choices_fact from '@q-mino/domains/user/choices/_fact.ts'
import type * as choices_predicate from '@q-mino/domains/user/choices/_predicate.ts'
import type * as choices_query from '@q-mino/domains/user/choices/_query.ts'
import type * as choice_selections from '@q-mino/domains/user/choices/_choice_selection.ts'
import type { activity_id } from '@q-mino/domains/user/activities/_id.ts'
import type { draft_id } from '@q-mino/domains/user/drafts/_id.ts'
import { activity_card } from '@q-mino/domains/user/activities/_value.ts'
import type { a_draft } from '@q-mino/domains/user/drafts/_value.ts'
import type { the_active_face, the_theme } from '@q-mino/domains/user/choices/_value.ts'
import { the_activity_is_in_progress } from '@q-mino/domains/user/activities/_dsl.ts'
import {
  an_activity,
  ask_for_an_activity,
  end_an_activity,
  the_activities_in_progress,
} from '@q-mino/domains/user/activities/_usecase.ts'
import {
  a_draft as a_draft_use_case,
  drop_a_draft,
  keep_a_draft,
} from '@q-mino/domains/user/drafts/_usecase.ts'
import {
  change_face,
  choose_a_theme,
  the_active_face as the_active_face_use_case,
  the_theme as the_theme_use_case,
} from '@q-mino/domains/user/choices/_usecase.ts'
import type { CommandCell, ReadCell } from './cell.ts'
import {
  after,
  algebra,
  execute,
  page,
  read,
  recorded,
  selection_operators,
  type Field,
  type Selection,
  type Source,
} from './interpreter.ts'

/**
 * The user's offices (USR-1), under the domain's name, so that they sit
 * beside the kernel's in a phone's cell: the activities by their id, the
 * drafts kept by theirs, her active face.
 */
export interface UserState {
  readonly user: {
    readonly activities: ReadonlyMap<activity_id, activity_card>
    readonly drafts: ReadonlyMap<draft_id, a_draft>
    readonly active_face: the_active_face | undefined
    readonly theme: the_theme | undefined
  }
}

/** A user who asked nothing yet: no activity, no draft, no face chosen, no theme. */
export const nothing_asked: UserState = {
  user: { activities: new Map(), drafts: new Map(), active_face: undefined, theme: undefined },
}

/** The offices after a change of their record. */
const with_the_user =
  (change: (user: UserState['user']) => Partial<UserState['user']>) =>
  (state: UserState): Partial<UserState> => ({
    user: { ...state.user, ...change(state.user) },
  })

/** A fact that changes nothing (DOM-6). */
const nothing = (): Partial<UserState> => ({})

const the_card = (state: UserState, id: activity_id): activity_card | undefined =>
  state.user.activities.get(id)

// The activities (USR-2..USR-4).

export const activities_fragments: zz.PredicateFragments<
  zz.PredicatesIn<typeof activities_predicate>,
  (state: UserState) => boolean
> = {
  'user/activities/predicate/an_activity_has_this_id': (p) => (state) =>
    the_card(state, p.activity_id) !== undefined,
  'user/activities/predicate/the_activity_is_in_progress': (p) => (state) => {
    const card = the_card(state, p.activity_id)
    return card !== undefined && the_activity_is_in_progress(card)
  },
}

export const activity_selection: zz.Algebra<
  zz.SelectionsIn<typeof activity_selections>,
  Selection<UserState, activity_card>
> = {
  ...selection_operators<UserState, activity_card>(),
  predicate: {
    'user/activities/selection/activity/the_activity_has_this_id': (p) => () => (card) =>
      card.activity_id === p.activity_id,
    'user/activities/selection/activity/the_activity_is_in_progress': () => () => (card) =>
      the_activity_is_in_progress(card),
  },
}

const the_activities: Source<UserState, activity_card> = (state) => [
  ...state.user.activities.values(),
]

const as_a_card = {
  activity_id: () => (card: activity_card) => card.activity_id,
  what: () => (card: activity_card) => card.what,
  asked_at: () => (card: activity_card) => card.asked_at,
  stage: () => (card: activity_card) => card.stage,
}

export const activity_sources: {
  readonly an_activity: zz.QuerySource<
    zz.FieldsOf<typeof activities_query.an_activity>,
    Source<UserState, activity_card>,
    Field<UserState, activity_card>
  >
  readonly the_activities_in_progress: zz.QuerySource<
    zz.FieldsOf<typeof activities_query.the_activities_in_progress>,
    Source<UserState, activity_card>,
    Field<UserState, activity_card>
  >
} = {
  an_activity: { from: the_activities, fields: as_a_card },
  the_activities_in_progress: { from: the_activities, fields: as_a_card },
}

/**
 * An activity after its end, parsed as an activity of the office, so that a
 * fact that leaves one in no stage of the domain's fails the story (an
 * interpreter rule, as `extensions.ts`).
 */
export const activities_writes: zz.FactWrites<
  zz.FactsIn<typeof activities_fact>,
  (state: UserState) => Partial<UserState>
> = {
  'user/activities/fact/an_activity_has_been_asked': ({ activity }) =>
    with_the_user((user) => ({
      activities: new Map(user.activities).set(
        activity.activity_id,
        activity_card.parse({ ...activity, stage: { stage: 'in_progress' } }),
      ),
    })),
  'user/activities/fact/an_activity_has_been_asked_again': () => nothing,
  'user/activities/fact/an_activity_has_ended': ({ activity_id: id, how_it_ended, at }) =>
    with_the_user((user) => {
      const before = user.activities.get(id)
      return before === undefined
        ? {}
        : {
            activities: new Map(user.activities).set(
              id,
              activity_card.parse({
                ...before,
                stage: { stage: 'ended', how_it_ended, ended_at: at },
              }),
            ),
          }
    }),
}

// The drafts (USR-5).

export const drafts_fragments: zz.PredicateFragments<
  zz.PredicatesIn<typeof drafts_predicate>,
  (state: UserState) => boolean
> = {
  'user/drafts/predicate/a_draft_is_kept': (p) => (state) => state.user.drafts.has(p.draft_id),
  'user/drafts/predicate/the_draft_holds_this_text': (p) => (state) =>
    state.user.drafts.get(p.draft_id)?.text === p.text,
}

export const draft_selection: zz.Algebra<
  zz.SelectionsIn<typeof draft_selections>,
  Selection<UserState, a_draft>
> = {
  ...selection_operators<UserState, a_draft>(),
  predicate: {
    'user/drafts/selection/draft/the_draft_has_this_id': (p) => () => (draft) =>
      draft.draft_id === p.draft_id,
  },
}

export const draft_sources: {
  readonly a_draft: zz.QuerySource<
    zz.FieldsOf<typeof drafts_query.a_draft>,
    Source<UserState, a_draft>,
    Field<UserState, a_draft>
  >
} = {
  a_draft: {
    from: (state) => [...state.user.drafts.values()],
    fields: {
      draft_id: () => (draft) => draft.draft_id,
      for: () => (draft) => draft.for,
      text: () => (draft) => draft.text,
      kept_at: () => (draft) => draft.kept_at,
    },
  },
}

export const drafts_writes: zz.FactWrites<
  zz.FactsIn<typeof drafts_fact>,
  (state: UserState) => Partial<UserState>
> = {
  'user/drafts/fact/a_draft_has_been_kept': ({ draft }) =>
    with_the_user((user) => ({ drafts: new Map(user.drafts).set(draft.draft_id, draft) })),
  'user/drafts/fact/a_draft_has_been_kept_again': () => nothing,
  'user/drafts/fact/a_draft_has_been_dropped': ({ draft_id: id }) =>
    with_the_user((user) => {
      const drafts = new Map(user.drafts)
      drafts.delete(id)
      return { drafts }
    }),
  'user/drafts/fact/a_draft_has_been_dropped_again': () => nothing,
}

// The choices (USR-6, USR-10).

export const choices_fragments: zz.PredicateFragments<
  zz.PredicatesIn<typeof choices_predicate>,
  (state: UserState) => boolean
> = {
  'user/choices/predicate/this_face_is_the_active_one': (p) => (state) =>
    state.user.active_face?.face === p.face,
  'user/choices/predicate/this_theme_is_the_chosen_one': (p) => (state) =>
    state.user.theme?.theme === p.theme,
}

export const choice_selection: zz.Algebra<
  zz.SelectionsIn<typeof choice_selections>,
  Selection<UserState, the_active_face>
> = {
  ...selection_operators<UserState, the_active_face>(),
  predicate: {
    'user/choices/selection/choice/the_choice_is_this_one': (p) => () => (choice) =>
      choice.choice === p.choice,
  },
}

/** The theme's candidates are of their own kind: its read has its own selection, as its own ports. */
export const theme_selection: zz.Algebra<
  zz.SelectionsIn<typeof choice_selections>,
  Selection<UserState, the_theme>
> = {
  ...selection_operators<UserState, the_theme>(),
  predicate: {
    'user/choices/selection/choice/the_choice_is_this_one': (p) => () => (choice) =>
      choice.choice === p.choice,
  },
}

export const theme_sources: {
  readonly the_theme: zz.QuerySource<
    zz.FieldsOf<typeof choices_query.the_theme>,
    Source<UserState, the_theme>,
    Field<UserState, the_theme>
  >
} = {
  the_theme: {
    from: (state) => (state.user.theme === undefined ? [] : [state.user.theme]),
    fields: {
      choice: () => (choice) => choice.choice,
      theme: () => (choice) => choice.theme,
      since: () => (choice) => choice.since,
    },
  },
}

export const choice_sources: {
  readonly the_active_face: zz.QuerySource<
    zz.FieldsOf<typeof choices_query.the_active_face>,
    Source<UserState, the_active_face>,
    Field<UserState, the_active_face>
  >
} = {
  the_active_face: {
    from: (state) => (state.user.active_face === undefined ? [] : [state.user.active_face]),
    fields: {
      choice: () => (choice) => choice.choice,
      face: () => (choice) => choice.face,
      since: () => (choice) => choice.since,
    },
  },
}

export const choices_writes: zz.FactWrites<
  zz.FactsIn<typeof choices_fact>,
  (state: UserState) => Partial<UserState>
> = {
  'user/choices/fact/the_active_face_has_been_changed': ({ active_face }) =>
    with_the_user(() => ({ active_face })),
  'user/choices/fact/the_active_face_has_been_changed_again': () => nothing,
  'user/choices/fact/the_theme_has_been_chosen': ({ the_theme }) =>
    with_the_user(() => ({ theme: the_theme })),
  'user/choices/fact/the_theme_has_been_chosen_again': () => nothing,
}

/** The command use cases of `activities`: the screens' (`ask_for_an_activity`) and the executor's return (`end_an_activity`, DOM-14). */
export const activities_command_use_cases = { ask_for_an_activity, end_an_activity }

/**
 * The ports of `user`'s three offices over the oracle (TST-2): their
 * commands and their reads. No read streams: the screens of step 16 ask for
 * them when they need them.
 */
export const user_ports =
  (cell: CommandCell<UserState> & ReadCell<UserState>) =>
  (versions: zz.Versions): TheUsersOfficesPorts => {
    const commands = { execute: execute(cell), recorded: recorded(cell) }
    return {
      ...zz.command_use_case_ports({
        registry: activities_registry,
        versions,
        use_cases: activities_command_use_cases,
      })({
        algebra: algebra<UserState, typeof activities_fragments>(activities_fragments),
        write: activities_writes,
        ...commands,
      }),
      ...zz.read_use_case_ports({
        registry: activities_registry,
        versions,
        use_cases: { an_activity, the_activities_in_progress },
      })({
        algebra: { ...activity_selection, after },
        sources: activity_sources,
        read: read(cell),
        page: page(cell),
        streams: {},
      }),
      ...zz.command_use_case_ports({
        registry: drafts_registry,
        versions,
        use_cases: { keep_a_draft, drop_a_draft },
      })({
        algebra: algebra<UserState, typeof drafts_fragments>(drafts_fragments),
        write: drafts_writes,
        ...commands,
      }),
      ...zz.read_use_case_ports({
        registry: drafts_registry,
        versions,
        use_cases: { a_draft: a_draft_use_case },
      })({
        algebra: { ...draft_selection, after },
        sources: draft_sources,
        read: read(cell),
        page: page(cell),
        streams: {},
      }),
      ...zz.command_use_case_ports({
        registry: choices_registry,
        versions,
        use_cases: { change_face, choose_a_theme },
      })({
        algebra: algebra<UserState, typeof choices_fragments>(choices_fragments),
        write: choices_writes,
        ...commands,
      }),
      ...zz.read_use_case_ports({
        registry: choices_registry,
        versions,
        use_cases: { the_active_face: the_active_face_use_case },
      })({
        algebra: { ...choice_selection, after },
        sources: choice_sources,
        read: read(cell),
        page: page(cell),
        streams: {},
      }),
      ...zz.read_use_case_ports({
        registry: choices_registry,
        versions,
        use_cases: { the_theme: the_theme_use_case },
      })({
        algebra: { ...theme_selection, after },
        sources: theme_sources,
        read: read(cell),
        page: page(cell),
        streams: {},
      }),
    }
  }
