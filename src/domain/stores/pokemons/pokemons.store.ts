import { type InjectionKey, provide, ref, watch } from "vue";
import type { PokemonsState } from "./pokemons.state";
import { getPokemonById, getPokemons } from "../../api/pokemons-service";
//import type { PokemonREST } from "../../models/pokemon-rest.interface";
import type { Pokemon } from "../../entity/pokemon.interface";


export const pokemonsKey = Symbol() as InjectionKey<PokemonsState>

export const providePokemonsStore = () : PokemonsState => {

  const limit = 30
  const page = ref(1)
  const pokemons = ref<Pokemon[]>([])
  //const loading = ref(false)
  const pokemonSelected = ref<Pokemon | null>(null)

  const loadPokemons = async() => {
    try {
      const pokemonsResponse = await getPokemons({ limit, offset: page.value * limit })
      pokemons.value = pokemonsResponse
    } catch (error) {
      console.log(error)
    }
   
  }

  const loadPokemonById = async (pokemonId : string) => {
        try {
          
          const pokemonResponse = await getPokemonById(pokemonId);
          pokemonSelected.value = pokemonResponse;

        } catch (error) {
          console.log(error)
       } 
  //   finally {

  //   }
}

  const nextPage = () => { page.value++ };
  const prevPage = () => { page.value-- };

  watch( page , () => loadPokemons())

  const store: PokemonsState = {

    pokemons,
    pokemonSelected,
    loadPokemons,
    loadPokemonById,

    nextPage,
    prevPage
  }

  provide(pokemonsKey, store)

  return store;
}