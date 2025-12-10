import { State } from "./state.js";

export async function commandPokedex(newState: State, ...args: string[]) {
  try {
    if(!newState.pokedex){
        throw new Error("No pokemon caught");
    }
    console.log("Your Pokedex:");
    for(let pokemon of Object.keys(newState.pokedex)){
        console.log(` - ${pokemon}`);
    }
  } catch (error) {
    console.error(error);
  }
}
