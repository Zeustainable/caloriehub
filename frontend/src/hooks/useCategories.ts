import { useMemo } from "react"
import { MenuItem } from "../data/menus"

/**
 * Custom Hook Pattern: Extracts unique categories from menu items
 * Reusable for any list of items with categories
 */
export const useCategories = (items: MenuItem[]) => {
  return useMemo(
    () => Array.from(new Set(items.map((item) => item.category))),
    [items],
  )
}
