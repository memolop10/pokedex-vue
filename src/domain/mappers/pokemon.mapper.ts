import type { Pokemon } from "../entity/pokemon.interface";
import type { PokemonREST } from "../models/pokemon-rest.interface";

export class PokemonMapper {
   static pokemonRestToPokemon(pokemonRest: PokemonREST) : Pokemon {
    return {
      id: pokemonRest.id,
      name: pokemonRest.name,
      types: pokemonRest.types.map(type => type.type.name),
      imageUrl: pokemonRest.sprites.front_default,
      height: pokemonRest.height,
      weight: pokemonRest.weight,

      stats: pokemonRest.stats.map( stats => ({ label: stats.stat.name, value: stats.base_stat }))
    }
   }
}