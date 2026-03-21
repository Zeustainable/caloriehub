export interface FastFoodChain {
  id: number
  name: string
  logo: string
  caloriesAvg: number
  cuisine: string
  rating: number
  featured: boolean
}

export const chains: FastFoodChain[] = [
  { id: 1, name: "McDonald's", logo: "/img/mcdo/Mcdo.svg", caloriesAvg: 680, cuisine: "Burgers", rating: 4.1, featured: true },
  { id: 2, name: "KFC", logo: "/img/kfc/KFC.svg", caloriesAvg: 720, cuisine: "Chicken", rating: 4.0, featured: true },
  { id: 3, name: "Subway", logo: "/img/subway/Subway.svg", caloriesAvg: 480, cuisine: "Sandwiches", rating: 4.2, featured: false },
  { id: 4, name: "Burger King", logo: "/img/burgerking/BurgerKing.svg", caloriesAvg: 690, cuisine: "Burgers", rating: 4.0, featured: true },
  { id: 5, name: "Taco Bell", logo: "/img/tacobell/tacobell.svg", caloriesAvg: 650, cuisine: "Mexican", rating: 3.9, featured: false },
  { id: 6, name: "Wendy's", logo: "/img/wendys/Wendy's.svg", caloriesAvg: 700, cuisine: "Burgers", rating: 4.1, featured: false },
]
