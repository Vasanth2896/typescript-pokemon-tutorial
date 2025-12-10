import { stdin, stdout } from "process";
import { createInterface, type Interface } from "readline";
import { getCommands } from "./command.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";
import { Cache } from "./pokecache.js";

export type Pokedex = Record<string, Pokemon>;

export type State = {
  pokedex: any;
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokemon: PokeAPI;
  nextLocationURL: string;
  prevLocationURL: string;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState() {
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "Pokedex > ",
  });
  const commands = getCommands();
  const cache = new Cache(1000);
  const pokemon = new PokeAPI(cache);
  let nextLocationURL = "";
  let prevLocationURL = "";
  const pokedex: Pokedex = {};

  return {
    rl,
    commands,
    pokemon,
    nextLocationURL,
    prevLocationURL,
    cache,
    pokedex,
  };
}
