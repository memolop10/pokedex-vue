import { type InjectionKey, provide, ref, watchEffect } from 'vue';
import type { PokemonTeamsState } from './pokemon-teams.state';
import type { Pokemon } from '../../entity/pokemon.interface';

export const pokemonTeamsKey = Symbol() as InjectionKey<PokemonTeamsState>;

export const providePokemonTeamsStore = (): PokemonTeamsState => {

  const pokemonsMyTeamStorage = JSON.parse(localStorage.getItem('pokemonsMyTeam') || '[]') as Pokemon[];
  const pokemonsRyvalTeamStorage = JSON.parse(localStorage.getItem('pokemonsRivalTeam') || '[]') as Pokemon[];


  const myTeam = ref<Pokemon[]>(pokemonsMyTeamStorage);
  const rivalTeam = ref<Pokemon[]>(pokemonsRyvalTeamStorage);

  const maxTeamSize = 3;

  const isInMyTeam = (pokemon: Pokemon): boolean => {
    return myTeam.value.some(p => p.id === pokemon.id);
  }

  const isInRivalTeam = (pokemon: Pokemon): boolean => {
    return rivalTeam.value.some(p => p.id === pokemon.id);
  }

  const addToMyTeam = (pokemon: Pokemon) => {
    if (myTeam.value.length < maxTeamSize && !isInMyTeam(pokemon)) {
      myTeam.value.push(pokemon);
    }
  };

  const removeFromMyTeam = (pokemonId: number) => {
    myTeam.value = myTeam.value.filter(p => p.id !== pokemonId);
  };

  // const toggleMyTeam = (pokemon: Pokemon) => {
  //   isInMyTeam(pokemon)
  //     ? removeFromMyTeam(pokemon.id)
  //     : addToMyTeam(pokemon);
  // };

  const addToRivalTeam = (pokemon: Pokemon) => {
    if (rivalTeam.value.length < maxTeamSize && !isInRivalTeam(pokemon)) {
      rivalTeam.value.push(pokemon);
    }
  };

  const removeFromRivalTeam = (pokemonId: number) => {
    rivalTeam.value = rivalTeam.value.filter(p => p.id !== pokemonId);
  };

  // const toggleRivalTeam = (pokemon: Pokemon) => {
  //    isInRivalTeam(pokemon)
  //      ? removeFromRivalTeam(pokemon.id)
  //      : addToRivalTeam(pokemon);
  // };

  const clearTeams = () => {
    myTeam.value = [];
    rivalTeam.value = [];
  };

  watchEffect(() => {
      localStorage.setItem('pokemonsMyTeam', JSON.stringify(myTeam.value))

      localStorage.setItem('pokemonsRivalTeam', JSON.stringify(rivalTeam.value))
  },)

  const store: PokemonTeamsState = {
    myTeam,
    rivalTeam,

    addToMyTeam,
    removeFromMyTeam,
    //toggleMyTeam,
    isInMyTeam,

    addToRivalTeam,
    removeFromRivalTeam,
    //toggleRivalTeam,
    isInRivalTeam,

    clearTeams
  };

  provide(pokemonTeamsKey, store);

  return store;
};