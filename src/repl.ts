import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export async function startREPL(newState: State) {
  const { rl, commands } = newState;
  rl.prompt();
  rl.on("line", async (input) => {
    const inputResponse = cleanInput(input);
    if (!inputResponse.length) {
      rl.close();
      return;
    }

    const registry = commands;
    const [command, ...args] = inputResponse;
    const commandDef = registry[command];
    if (!commandDef) {
      console.log("Unknown command");
      rl.prompt();
      return;
    }
    try {
      await commandDef.callback(newState, ...args);
    } catch (e) {
      console.log((e as Error).message);
    }
    rl.prompt();
  });
}
