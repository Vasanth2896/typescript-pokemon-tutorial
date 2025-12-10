import { State } from "./state.js";

export async function commandInspect(newState: State, ...args: string[]) {
  try {
    if (!newState.pokedex[args[0]]) {
      console.log("you have not caught that pokemon");
      return;
    }
    const pokemon = newState.pokedex[args[0]];
    const caughtPokemonStats: any = {};
    const caughtPokemonTypes: string[] = [];
    pokemon.stats.forEach((stat: any) => {
      caughtPokemonStats[stat.stat.name] = stat.base_stat;
    });
    pokemon.types.forEach((type: any) => {
      caughtPokemonTypes.push(type.type.name);
    });

    const printTypes = () => {
      let resultString = ``;
      for (let type of caughtPokemonTypes) {
        let typeString = ` - ${type}\n`;
        resultString = resultString + typeString;
      }
      return resultString;
    };

    console.log(`Name: ${args[0]}
Height: ${pokemon.height}
Weight: ${pokemon.weight}
Stats:
  -hp: ${caughtPokemonStats.hp}
  -attack: ${caughtPokemonStats.attack}
  -defense: ${caughtPokemonStats.defense}
  -special-attack: ${caughtPokemonStats["special-attack"]}
  -special-defense: ${caughtPokemonStats["special-defense"]}
  -speed: ${caughtPokemonStats.speed}
Types:${printTypes()}
  `);
  } catch (error) {
    console.error(error);
  }
}
