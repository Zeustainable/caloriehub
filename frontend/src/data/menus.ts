import { mcdonaldsMenu } from "./mcdonalds"
import { kfcMenu } from "./kfc"
import { subwayMenu } from "./subway"
import { burgerkingMenu } from "./burgerking"
import { tacobellMenu } from "./tacobell"
import { wendysMenu } from "./wendys"

export interface MenuItem {
  id: number
  name: string
  description: string
  calories: number
  protein: number
  carbs: number
  fat: number
  price: number
  category: string
  image: string
}

export interface ChainMenu {
  chainId: number
  chainName: string
  items: MenuItem[]
}

export const menus: ChainMenu[] = [
  mcdonaldsMenu,
  kfcMenu,
  subwayMenu,
  burgerkingMenu,
  tacobellMenu,
  wendysMenu,
]

export const getMenuByChainId = (chainId: number): ChainMenu | undefined => {
  return menus.find((menu) => menu.chainId === chainId)
}
