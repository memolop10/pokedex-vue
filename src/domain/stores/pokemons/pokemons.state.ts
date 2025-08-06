import type { Ref } from "vue"
import type { Pokemon } from "../../entity/pokemon.interface"


export type PokemonsState = {

  pokemons: Ref<Pokemon[]>
  pokemonSelected: Ref<Pokemon | null>

  loadPokemons: () => Promise<void>
  nextPage: () => void
  prevPage: () => void
  loadPokemonById : (pokemonId: string) => Promise<void>
  
}