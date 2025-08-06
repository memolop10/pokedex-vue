import { PokemonMapper } from "../mappers/pokemon.mapper"
import type { PokemonList } from "../models/pokemon-list.interface"
import type { PokemonREST } from "../models/pokemon-rest.interface"
import { pokemonsApi } from "./pokemons-api"

export const getPokemons = async({limit = 15, offset = 0}) => {
  const { data } = await pokemonsApi.get<PokemonList>(`pokemon/?limit=${limit}&offset=${offset}`)

  //Cantidad --> cuantos pokemon por pagina
  //offset -->
  const pokemonsRest = Promise.all(
  data.results.map( async (pokemonUrl) =>  {
    const { data: pokemonsRest } = await pokemonsApi.get<PokemonREST>(pokemonUrl.url)

    const pokemon = PokemonMapper.pokemonRestToPokemon(pokemonsRest)

    return pokemon
  })
  )
  return pokemonsRest
}

export const getPokemonById = async(id: string) => {
   const {data} = await pokemonsApi.get<PokemonREST>(`/pokemon/${id}`)

   const pokemon = PokemonMapper.pokemonRestToPokemon(data)
  

   return pokemon
}