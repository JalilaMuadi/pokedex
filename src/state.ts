import { createInterface, type Interface } from "readline";
import { Cache } from "./pokecache.js";
import { PokeAPI } from "./pokeapi.js";
import { getCommands } from "./commands.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  cache: Cache;
  pokeapi: PokeAPI;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
  pokedex: Record<string, any>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const cache = new Cache(1000 * 60 * 5); // 5 minutes
  const api = new PokeAPI(cache);
  const commands = getCommands();

  return {
    rl,
    cache,
    pokeapi: api,
    commands,
    pokedex: {},
  };
}

