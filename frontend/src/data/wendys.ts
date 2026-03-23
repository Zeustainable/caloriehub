import { ChainMenu } from "./menus"

export const wendysMenu: ChainMenu = {
  chainId: 6,
  chainName: "Wendy's",
  items: [
    {
      id: 1,
      name: "Dave's Single",
      description: "Beef patty with fresh toppings",
      calories: 570,
      protein: 30,
      carbs: 37,
      fat: 34,
      price: 5.49,
      category: "Burgers",
      image: "/img/wendys/daves-single.png",
    },
    {
      id: 2,
      name: "Spicy Chicken Sandwich",
      description: "Crispy spicy chicken breast",
      calories: 470,
      protein: 27,
      carbs: 41,
      fat: 21,
      price: 4.99,
      category: "Chicken",
      image: "/img/wendys/spicy-chicken.png",
    },
    {
      id: 3,
      name: "Natural Cut Fries (Medium)",
      description: "Cut from fresh potatoes",
      calories: 320,
      protein: 4,
      carbs: 42,
      fat: 14,
      price: 2.49,
      category: "Sides",
      image: "/img/wendys/fries.png",
    },
  ],
}
