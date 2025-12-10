import { State } from "./state.js";

export async function commandExplore(newState: State, ...args: string[]) {
  const { rl, pokemon } = newState;

  try {
    const areaName = args[0];
    const locations = await pokemon.fetchLocation(areaName);
    console.log(`Exploring ${areaName}...`);
    if (locations?.pokemon_encounters) {
      console.log(`Found Pokemon:`);
      locations?.pokemon_encounters.map(
        (encounter: { pokemon: { name: any } }) =>
          console.log(`- ${encounter.pokemon.name}`)
      );
    }
  } catch (err) {
    console.error(err);
  }
}
