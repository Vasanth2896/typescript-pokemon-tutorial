import { State } from "./state.js";

export async function commandHelp(newState: State) {
  const {rl,commands} = newState;
  console.log("Welcome to the Pokedex!");
  console.log("Usage: ");
  for (const key in commands) {
    console.log(`${commands[key].name}: ${commands[key].description}`);
  }
}
