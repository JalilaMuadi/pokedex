import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import type { CLICommand } from "./state.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandPokedex } from "./command_pokedex.js";

import { commandInspect } from "./command_inspect.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: { name: "help", description: "Displays a help message", callback: commandHelp },
    exit: { name: "exit", description: "Exit the Pokedex", callback: commandExit },
    map: { name: "map", description: "Show next locations", callback: commandMap },
    mapb: { name: "mapb", description: "Show previous locations", callback: commandMapBack },
    explore: { name: "explore", description: "Explore a location area", callback: commandExplore },
    catch: { name: "catch", description: "Catch a Pokemon", callback: commandCatch },
    inspect: { name: "inspect", description: "Inspect a caught Pokemon", callback: commandInspect },
    pokedex: { name: "pokedex", description: "Show all caught Pokemon", callback: commandPokedex },
 
 };
}

