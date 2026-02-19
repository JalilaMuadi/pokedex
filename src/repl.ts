import readline from "node:readline";
import type { State } from "./state.js";

export function cleanInput(input: string): string[] {

   return input.trim().toLowerCase().split(/\s+/);
}

export function startREPL(state: State) {
  state.rl.prompt();

  state.rl.on("line", async (line) => {
    const words = cleanInput(line);
    const cmdName = words[0];
    const cmd = state.commands[cmdName];

    if (cmd) { 
      try {
        const args = words.slice(1);
        await cmd.callback(state, ...args);
      } catch (err) {
        console.log("Error executing command:", err);
      }
    } else {
      console.log("Unknown command");
    }

    state.rl.prompt();
  });
}

