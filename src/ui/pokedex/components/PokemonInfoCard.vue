<template>
  <div class="flex w-full h-full justify-center">
    <div class="card card-side bg-base-100 shadow-sm w-150">
  <figure>
    <img
      :src="pokemon?.imageUrl"
      alt="Movie" />
  </figure>
 
  <div class="card-body">
    
    <h1 class="card-title"> {{ pokemon?.id }} - {{ pokemon?.name }}</h1>

    <p>HEIGT: {{ pokemon?.height }}</p>
    <p>WEIGHT: {{ pokemon?.weight }}</p>

  </div>
</div>
  </div>
</template>

<script setup lang="ts">
import type { Pokemon } from '../../../domain/entity/pokemon.interface';


interface Props {
  pokemon: Pokemon
}

const { pokemon } = defineProps<Props>()
console.log(pokemon)

</script>

<style scoped>

</style>