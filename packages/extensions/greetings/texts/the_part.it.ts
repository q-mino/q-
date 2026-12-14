// The words of greetings' part in Italian (EXT-16; part M4 of messaging;
// in the voice of `docs/ux/direction.md` § 3 since U5): what its own part
// tells, inside the kernel's mark. A test extension's, shown in the
// gallery; provisional [Q, C, provisional: A to confirm, 14 Dec 2026].

export const the_words_of_the_part = {
  in_its_place: 'Apri per mandare un saluto.',
  // Not the action's «Saluta», which the kernel draws in greetings' mark on the same screen.
  greet: 'Saluta da qui',
  how_it_went: {
    nothing_yet: 'Ancora nessun saluto da qui.',
    on_its_way: 'Mando il saluto…',
    sent: 'Saluto partito. La risposta arriva quando il tuo contatto apre Cumino.',
    not_sent: 'Il saluto non è partito. Riprova.',
  },
} as const
