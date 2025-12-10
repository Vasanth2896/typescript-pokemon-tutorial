import { State } from "./state";

export async function commandMapb(newState: State) {
  const { pokemon } = newState;
  try {
    const locations = await pokemon.fetchLocation(newState.prevLocationURL);
    newState.nextLocationURL = locations.next;
    newState.prevLocationURL = locations.previous;
    locations.results.map((location: any) => {
      console.log(location.name);
    });
  } catch (err) {
    console.error(err);
  }
}
