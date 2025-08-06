import { createRouter, createWebHistory } from 'vue-router'

import HomePage from './ui/home/pages/HomePage.vue'
import PokemonsPage from './ui/pokedex/pages/PokemonsPage.vue'
import PokemonInfoPage from './ui/home/pages/PokemonInfoPage.vue'
import PokemonsFavoritesPage from './ui/pokedex/pages/PokemonsFavoritesPage.vue'


export const router = createRouter({
  history: createWebHistory(),
  routes:[
    {
      name:"home",
      path:"/",
      component: HomePage
    },
    {
      name:"pokemons",
      path:"/pokemons",
      component: PokemonsPage
    },
    {
      name:"pokemon-info",
      path:"/pokemons/:id",
      component: PokemonInfoPage
    },
    {
      name:"pokemons/favorites",
      path:"/pokemons/favorites",
      component: PokemonsFavoritesPage
    },
  ],
})