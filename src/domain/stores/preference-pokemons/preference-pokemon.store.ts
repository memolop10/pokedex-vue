import { ref, watchEffect, type InjectionKey } from "vue"
import type { Pokemon } from "../../entity/pokemon.interface"
import type { PreferencePokemonsState } from "./preference-pokemons.state";





export const PreferencePokemonsKey = Symbol() as InjectionKey<PreferencePokemonsState>


export const providePreferencePokemonsStore = (): PreferencePokemonsState => {

  const favoritesStorage = JSON.parse(localStorage.getItem('pokemonsFavorites') || '[]') as Pokemon[];

  const pokemonsFavorites = ref<Pokemon[]>(favoritesStorage)

  const addFavoritesPokemon = (pokemon: Pokemon) => {
     if (!isFavorite(pokemon)) {
       pokemonsFavorites.value.push(pokemon)
     } else {
       removeFavorites(pokemon)
     }
  }

  const isFavorite = (pokemon: Pokemon) => {
    return pokemonsFavorites.value.some( poke => poke.id === pokemon.id )
  }

   const removeFavorites = (pokemon:Pokemon) => {
     pokemonsFavorites.value = pokemonsFavorites.value.filter( poke => poke.id !== pokemon.id)
  }

  watchEffect(() => {
    localStorage.setItem('pokemonsFavorites', JSON.stringify(pokemonsFavorites.value))
  })

  const store: PreferencePokemonsState = {
    pokemonsFavorites,

    isFavorite,
    addFavoritesPokemon
  }

 return store
}