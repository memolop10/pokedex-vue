<template>
    <div class="card bg-base-100 w-96 shadow-sm">
       
            <div @click="addFavoritesPokemon(pokemon)" class="text-red-500 cursor-pointer">
                <span v-if="liked">❤️</span>
                <span v-if="!liked">🤍</span>
            </div>
        <div class="flex justify-around mt-2">
          <label class="mr-4">
            <input type="checkbox" :checked="isMyTeamSelected" @change="toggleMyTeam" />
            My Team
          </label>
          <label>
            <input type="checkbox" :checked="isRivalTeamSelected" @change="toggleRivalTeam" />
            Rival Team
          </label>
        </div>

  <figure class="hover:cursor-pointer" @click="goToPokemon">
    <img
      :src="pokemon.imageUrl"
      alt="pokemon" />
  </figure>
  <div class="flex card-body justify-center">
    <h2 class="card-title">{{ pokemon.name }}</h2>
    <p> Pokemon #{{ pokemon.id }}</p>
  <div class="mt-2 flex justify-center gap-2">
    <span v-for="type in pokemon.types" :key="type">
      {{ type }}
    </span>
  </div>
  </div>
  </div> 
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import type { Pokemon } from '../../../domain/entity/pokemon.interface';
import { computed, inject } from 'vue';
import type { Store } from '../../../domain/stores/store';

interface Props {
  pokemon: Pokemon
}

const { pokemon } = defineProps<Props>()
const router = useRouter()

const store = inject<Store>('store')!

const { addFavoritesPokemon, isFavorite } = store.preferencePokemons;
const { isInMyTeam, isInRivalTeam, addToMyTeam, removeFromMyTeam, addToRivalTeam, removeFromRivalTeam } = store.pokemonTeams;


const liked = computed(() => isFavorite(pokemon))


 const goToPokemon = () => {
   router.push({ name:"pokemon-info", params:{ id: pokemon.id } })
 }

const isMyTeamSelected = computed(() => isInMyTeam(pokemon));
const isRivalTeamSelected = computed(() => isInRivalTeam(pokemon));

const toggleMyTeam = () => {
  if (isMyTeamSelected.value) {
    removeFromMyTeam(pokemon.id);
  } else {
    addToMyTeam(pokemon);
  }
};

const toggleRivalTeam = () => {
  if (isRivalTeamSelected.value) {
    removeFromRivalTeam(pokemon.id);
  } else {
    addToRivalTeam(pokemon);
  }
};

</script>

<style scoped>

</style>