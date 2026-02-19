import type { State } from "./state.js";

export async function commandHelp(state: State, ...args: string[]): Promise<void> {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:");
  for (const cmd of Object.values(state.commands ?? {})) {
    console.log(`${cmd.name}: ${cmd.description}`);
  }
}
