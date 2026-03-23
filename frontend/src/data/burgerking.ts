import { ChainMenu } from "./menus"

export const burgerkingMenu: ChainMenu = {
  chainId: 4,
  chainName: "Burger King",
  items: [
    {
      id: 1,
      name: "Whopper",
      description: "Flame-grilled beef patty with toppings",
      calories: 660,
      protein: 28,
      carbs: 52,
      fat: 40,
      price: 5.99,
      category: "Burgers",
      image: "/img/burgerking/whopper.png",
    },
    {
      id: 2,
      name: "Whopper Jr.",
      description: "Flame-grilled beef patty",
      calories: 370,
      protein: 16,
      carbs: 31,
      fat: 21,
      price: 3.99,
      category: "Burgers",
      image: "/img/burgerking/whopper-jr.png",
    },
    {
      id: 3,
      name: "Crispy Fries (Medium)",
      description: "Golden crispy fries",
      calories: 320,
      protein: 4,
      carbs: 41,
      fat: 15,
      price: 2.49,
      category: "Sides",
      image: "/img/burgerking/fries.png",
    },
  ],
}
