import { useState, useMemo } from "react"

/**
 * Custom Hook Pattern: Encapsulates search/filter logic
 * Makes it reusable across components
 */
interface UseSearchOptions<T> {
  items: T[]
  searchKey: keyof T
  filterKey?: keyof T
  filterValue?: string
}

export const useSearch = <T,>({
  items,
  searchKey,
  filterKey,
  filterValue,
}: UseSearchOptions<T>) => {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState(filterValue || "All")

  const filtered = useMemo(() => {
    return items.filter((item) => {
      // Check filter
      const matchesFilter =
        !filterKey || !filter || filter === "All" || item[filterKey] === filter
      // Check search
      const searchText = String(item[searchKey]).toLowerCase()
      const matchesSearch = searchText.includes(search.toLowerCase().trim())

      return matchesFilter && matchesSearch
    })
  }, [items, search, filter, searchKey, filterKey])

  return {
    search,
    setSearch,
    filter,
    setFilter,
    filtered,
  }
}
