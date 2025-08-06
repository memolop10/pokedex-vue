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
    <section>

    </section>
  </div>
</template>

<script setup lang="ts">
import { inject, onMounted } from 'vue';
import PokemonCard from '../components/PokemonCard.vue';
import type { Store } from '../../../domain/stores/store';

const store = inject<Store>('store')!;

const { pokemons, loadPokemons, nextPage, prevPage } = store.pokemons;
const { pokemonsFavorites, addFavoritesPokemon } = store.preferencePokemons;

onMounted(() => {
   loadPokemons()
})


</script>

<style scoped>

</style>