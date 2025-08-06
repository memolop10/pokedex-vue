
export interface Pokemon {
  id: number
  name: string
  types:string[]
  imageUrl: string

  //PokemonInfoCard
  stats: Stats[]
  height: number
  weight: number
}

export interface Stats {
  label: string
  value: number
}