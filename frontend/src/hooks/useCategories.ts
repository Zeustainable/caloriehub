import { useMemo } from "react"
import { MenuItem } from "../data/menus"

export const useCategories = (items: MenuItem[]) => {
  return useMemo(
    () => Array.from(new Set(items.map((item) => item.category))),
    [items],
  )
}
