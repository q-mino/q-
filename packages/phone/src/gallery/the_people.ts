// The people of the gallery's stories and the bonds their faces take their
// colour from (`Face`, WEB-27): ids as a node's, chosen so that the stories
// show the eight colours of a face, one after the other; a real bond's id
// gives its person one of the eight as it comes.

const the_bonds: Readonly<Record<string, string>> = {
  Anna: 'L_anna_11',
  Bruno: 'L_bruno_3',
  Carla: 'L_carla_2',
  Dario: 'L_dario_5',
  Elena: 'L_elena_5',
  Franco: 'L_franco_2',
  Giulia: 'L_giulia_25',
  Ivo: 'L_ivo_1',
  Luca: 'L_luca_2',
  Marta: 'L_marta_10',
  Nadia: 'L_nadia_4',
  Olmo: 'L_olmo_1',
}

/** The bond of a person of the stories, by her name; any other name is its own bond. */
export const the_bond_of = (name: string): string => the_bonds[name] ?? name
