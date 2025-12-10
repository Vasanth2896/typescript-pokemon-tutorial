import { State } from "./state.js";

export async function commandMap(newState: State) {
  const { pokemon } = newState;

  try {
    const locations = await pokemon.fetchLocation(newState.nextLocationURL);
    newState.nextLocationURL = locations.next;
    newState.prevLocationURL = locations.previous;
    locations.results.map((location: any) => {
      console.log(location.name);
    });
  } catch (err) {
    console.error(err);
  }
}
