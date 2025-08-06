import type { App } from "vue"
import { providePokemonsStore } from "./pokemons/pokemons.store"
import { providePreferencePokemonsStore } from "./preference-pokemons/preference-pokemon.store"

export type Store = {
  pokemons: ReturnType<typeof providePokemonsStore>
  preferencePokemons: ReturnType<typeof providePreferencePokemonsStore>
}

export const initialStore = (app: App) => {
  const pokemonsStore = providePokemonsStore();
  const preferencePokemonsStore = providePreferencePokemonsStore();

  const stores : Store = {
    pokemons: pokemonsStore,
    preferencePokemons: preferencePokemonsStore
  }

  app.provide('store', stores);
}

