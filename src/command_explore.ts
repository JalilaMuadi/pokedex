import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a location area to explore.");
    return;
  }

  const areaName = args.join("-").toLowerCase();
  console.log(`Exploring ${areaName}...`);

  try {
    const data = await state.pokeapi.fetchLocation(areaName);

    if (!data.pokemon_encounters || data.pokemon_encounters.length === 0) {
      console.log("No Pokemon found in this area.");
      return;
    }

    console.log("Found Pokemon:");
    for (const encounter of data.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  } catch (err) {
    console.log("Error fetching location:", err);
  }
}
