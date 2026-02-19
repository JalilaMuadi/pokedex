import type { State } from "./state.js";

export async function commandMap(state: State) {
  if (!state.nextLocationsURL) {
      console.log("You're on the last page!");
      return;
  }

  const data = await state.pokeapi.fetchLocation(state.nextLocationsURL);



  state.nextLocationsURL = data.next;
  state.prevLocationsURL = data.previous;

  for (const loc of data.results) {
    console.log(loc.name);
  }
}
