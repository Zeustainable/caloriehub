import { ChainMenu } from "./menus"

export const tacobellMenu: ChainMenu = {
  chainId: 5,
  chainName: "Taco Bell",
  items: [
    {
      id: 1,
      name: "Crunchwrap Supreme",
      description: "Seasoned beef, nacho cheese, tostada shell",
      calories: 540,
      protein: 16,
      carbs: 40,
      fat: 32,
      price: 4.99,
      category: "Burritos",
      image: "/img/tacobell/crunchwrap-supreme.png",
    },
    {
      id: 2,
      name: "Burrito Supreme",
      description: "Burrito with beef, nacho cheese, and toppings",
      calories: 440,
      protein: 17,
      carbs: 51,
      fat: 18,
      price: 4.49,
      category: "Burritos",
      image: "/img/tacobell/burrito-supreme.png",
    },
    {
      id: 3,
      name: "Chalupa Supreme",
      description: "Fried flatbread shell with beef and toppings",
      calories: 390,
      protein: 14,
      carbs: 30,
      fat: 24,
      price: 3.99,
      category: "Chalupas",
      image: "/img/tacobell/chalupa-supreme.png",
    },
  ],
}
