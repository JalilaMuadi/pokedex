import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide the name of a Pokemon to catch.");
    return;
  }

  const name = args.join("-").toLowerCase();
  console.log(`Throwing a Pokeball at ${name}...`);

  try {
    // جلب معلومات البوكيمون من API
    const data = await state.pokeapi.fetchPokemon(name); // لازم نضيف fetchPokemon في PokeAPI

    // حساب فرصة الاصطياد: كلما base_experience أكبر، أصعب الاصطياد
    const catchRate = Math.max(0.1, 1 - data.base_experience / 500); 
    const caught = Math.random() < catchRate;

    if (caught) {
      console.log(`${name} was caught!`);
      state.pokedex[name] = data;
    } else {
      console.log(`${name} escaped!`);
    }

  } catch (err) {
    console.log("Error fetching Pokemon:", err);
  }
}
