<template>
  <div class="mt-5">
    <h1>Pokemons Page</h1> 
    
    <section class="flex justify-center gap-5 mb-10">
      <button class="btn btn-primary" @click="prevPage">PREVIOUS</button>
      <button class="btn btn-secondary" @click="nextPage">NEXT</button>
    </section>

    <section class="flex justify-center mt-5 mb-5">
      <p class="text-lg"> Total de Pokemones Favoritos: {{ pokemonsFavorites.length }}</p>
    </section>
  
    <section class="flex flex-wrap gap-5 justify-around">
      <PokemonCard v-for="(pokemon) in pokemons" :key="pokemon.id" :pokemon="pokemon"/> 
    </section>

    <section class="flex justify-around mt-10">
      <div>
        <h2 class="text-center font-bold">My Team</h2>
        <div class="flex gap-4">
          <PokemonCard v-for="poke in myTeam" :key="poke.id" :pokemon="poke" />
        </div>
      </div>
      <div>
        <h2 class="text-center font-bold">Rival Team</h2>
        <div class="flex gap-4">
          <PokemonCard v-for="poke in rivalTeam" :key="poke.id" :pokemon="poke" />
        </div>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import { inject, onMounted } from 'vue';
import PokemonCard from '../components/PokemonCard.vue';
import type { Store } from '../../../domain/stores/store';

const store = inject<Store>('store')!;

const { pokemons, loadPokemons, nextPage, prevPage } = store.pokemons;
const { pokemonsFavorites } = store.preferencePokemons;
const { myTeam, rivalTeam } = store.pokemonTeams;


onMounted(() => {
   loadPokemons()
})


</script>

<style scoped>

</style>