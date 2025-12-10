import { State } from "./state.js";

export async function commandExit(newState:State) {
  const {rl} = newState;
  console.log("Closing the Pokedex... Goodbye!");
  rl.close();
  newState.pokemon.closeCache();
  process.exit(0);
}
