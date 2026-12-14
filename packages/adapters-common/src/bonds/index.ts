// The kernel's adapters of the address book's handshake (BND-8, BND-9,
// BND-10, F7; step 17): the delivery of an introduction, a request of the
// kernel's through its port of requests, and the ticket as its holder
// shows it; the confirmation at a later letter (BND-5), which the kernel's
// entry hands every letter of a face; as functions the configurator wires,
// on the oracle and on the phone.

export {
  the_delivery_of_my_introduction,
  the_ticket_shown,
  the_time_an_introduction_waits,
} from './the_introduction.ts'
export type {
  TheIntroductionsReads,
  TheIntroductionsWiring,
  TheTicketsRead,
} from './the_introduction.ts'
export { the_confirmation_by_a_letter } from './the_confirmation.ts'
export type { TheConfirmationsPorts, TheConfirmationsWiring } from './the_confirmation.ts'
