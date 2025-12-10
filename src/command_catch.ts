import { State } from "./state.js";

export async function commandCatch(newState: State, ...args: string[]) {
  const { rl, pokemon } = newState;
  try {
    console.log(`Throwing a Pokeball at ${args[0]}...`);
    const pokemonName = args[0];
    const selectedPokemon = await pokemon.fetchPokemon(pokemonName);
    let catchChance = Math.min(
      Math.max(1 - 0.005 * selectedPokemon.base_experience, 0),
      1
    );
    const roll = Math.random();
    if (roll < catchChance) {
      newState.pokedex[`${args[0]}`] = selectedPokemon;
      console.log(`${args[0]} was caught!`);
      console.log(`You may now inspect it with the inspect command.`);
    } else {
      console.log(`${args[0]} escaped!`);
    }
  } catch (error) {
    console.error(error);
  }
}
