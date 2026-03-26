import { useMemo } from "react"
import { getMenuByChainId } from "../data/menus"
import { FastFoodChain } from "../data/chains"


export const useMenu = (chain: FastFoodChain | null) => {
  const menu = useMemo(() => {
    if (!chain) return null
    return getMenuByChainId(chain.id)
  }, [chain])

  return menu
}
