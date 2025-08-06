<template>
  <div>
    <h1> Pokemons Favoritos: {{ pokemonsFavorites.length }}</h1>

    <section class="flex flex-wrap gap-5 justify-around">
      <PokemonCard v-for="(pokemon) in pokemonsFavorites" :key="pokemon.id" :pokemon="pokemon"/> 
    </section>
  </div>
</template>

<script setup lang="ts">
import { inject } from 'vue';
import type { Store } from '../../../domain/stores/store';
import PokemonCard from '../components/PokemonCard.vue';



const store = inject<Store>("store")!;

const { pokemonsFavorites } = store.preferencePokemons

</script>

<style scoped>

</style>