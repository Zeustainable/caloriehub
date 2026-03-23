import { useMemo } from "react"
import { getMenuByChainId } from "../data/menus"
import { FastFoodChain } from "../data/chains"

/**
 * Custom Hook Pattern: Encapsulates menu data fetching logic
 * Useful if you later add real API calls
 */
export const useMenu = (chain: FastFoodChain | null) => {
  const menu = useMemo(() => {
    if (!chain) return null
    return getMenuByChainId(chain.id)
  }, [chain])

  return menu
}
