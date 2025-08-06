import type { Ref } from "vue";
import type { Pokemon } from "../../entity/pokemon.interface";



export type PreferencePokemonsState = {
  pokemonsFavorites: Ref<Pokemon[]>;
  addFavoritesPokemon: (pokemon : Pokemon) => void;
  isFavorite: (pokemon: Pokemon) => Boolean
}