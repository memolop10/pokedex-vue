import type { Ref } from "vue";
import type { Pokemon } from "../../entity/pokemon.interface";

export interface PokemonTeamsState {
  myTeam: Ref<Pokemon[]>;
  rivalTeam: Ref<Pokemon[]>;

  addToMyTeam: (pokemon: Pokemon) => void;
  removeFromMyTeam: (pokemonId: number) => void;
  
  isInMyTeam: (pokemon: Pokemon) => boolean;

  addToRivalTeam: (pokemon: Pokemon) => void;
  removeFromRivalTeam: (pokemonId: number) => void;
  isInRivalTeam: (pokemon: Pokemon) => boolean;
  clearTeams:() => void;
  
}