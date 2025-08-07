import type { App } from "vue"
import { providePokemonsStore } from "./pokemons/pokemons.store"
import { providePreferencePokemonsStore } from "./preference-pokemons/preference-pokemon.store"
import { providePokemonTeamsStore } from "./pokemon-teams/pokemon-teams.store"

export type Store = {
  pokemons: ReturnType<typeof providePokemonsStore>
  preferencePokemons: ReturnType<typeof providePreferencePokemonsStore>
  pokemonTeams: ReturnType<typeof providePokemonTeamsStore>
}

export const initialStore = (app: App) => {
  const pokemonsStore = providePokemonsStore();
  const preferencePokemonsStore = providePreferencePokemonsStore();
  const pokemonTeamsStore = providePokemonTeamsStore();

  const stores : Store = {
    pokemons: pokemonsStore,
    preferencePokemons: preferencePokemonsStore,
    pokemonTeams: pokemonTeamsStore
  }

  app.provide('store', stores);
}

