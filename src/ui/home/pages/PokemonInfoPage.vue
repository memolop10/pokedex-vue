<template>
  <div>
    <section>
      <PokemonInfoCard :pokemon="pokemonSelected!"/>
    </section>
  </div>
</template>

<script setup lang="ts">
import { inject, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import type { Store } from '../../../domain/stores/store';
import PokemonInfoCard from '../../pokedex/components/PokemonInfoCard.vue';


  const route = useRoute()

  const pokemonId = route.params.id;

  const store = inject<Store>('store')!;

  const { pokemonSelected, loadPokemonById } = store.pokemons;

  onMounted( () => {
    loadPokemonById(`${pokemonId}`)
  })

</script>

<style scoped>

</style>