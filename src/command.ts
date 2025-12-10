import { commandCatch } from "./command_catch.js";
import { commandExit } from "./command_exit.js";
import { commandExplore } from "./command_explore.js";
import { commandHelp } from "./command_help.js";
import { commandInspect } from "./command_inspect.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandPokedex } from "./command_pokedex.js";
import { CLICommand } from "./state.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exits the pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Give the locations in forward Order",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Give the locations in previous Order",
      callback: commandMapb,
    },
    explore: {
      name: "explore",
      description: "explore location area",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "catch the pokemon",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "inspect the caught pokemon",
      callback: commandInspect,
    },
    pokedex: {
      name: "pokedex",
      description: "list caught pokemon",
      callback: commandPokedex,
    },
  };
}
