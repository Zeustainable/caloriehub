/**
 * Utility Functions Pattern: Extract repeated logic
 * Keep components clean, functions reusable
 */

export const formatRating = (rating: number): string => {
  return rating.toFixed(1)
}

export const getUniqueCuisines = (cuisines: string[]): string[] => {
  return ["All", ...Array.from(new Set(cuisines))]
}

export const filterByName = (
  item: { name: string },
  searchTerm: string,
): boolean => {
  return item.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
}

export const filterByCuisine = <T extends { cuisine: string }>(
  item: T,
  cuisine: string,
): boolean => {
  return cuisine === "All" || item.cuisine === cuisine
}
