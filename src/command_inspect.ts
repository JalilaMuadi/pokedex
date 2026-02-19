import type { State } from "./state.js";

export async function commandInspect(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide the name of a Pokemon to inspect.");
    return;
  }

  const name = args.join("-").toLowerCase();

  // تحقق إذا المستخدم صاد البوكيمون
  const pokemon = state.pokedex[name];
  if (!pokemon) {
    console.log("You have not caught that Pokemon");
    return;
  }

  // اطبع المعلومات الأساسية
  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);

  console.log("Stats:");
  for (const stat of pokemon.stats) {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  }

  console.log("Types:");
  for (const type of pokemon.types) {
    console.log(`  - ${type.type.name}`);
  }
}

