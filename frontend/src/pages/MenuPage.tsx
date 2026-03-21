import { useMemo, useState } from "react"
import MenuItemCard from "../components/MenuItemCard"
import { getMenuByChainId, MenuItem } from "../data/menus"
import { FastFoodChain } from "../data/chains"

interface MenuPageProps {
  chain: FastFoodChain
  onBack: () => void
}

const MenuPage = ({ chain, onBack }: MenuPageProps) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [search, setSearch] = useState("")

  const menu = getMenuByChainId(chain.id)

  const categories = useMemo(() => {
    if (!menu) return []
    return Array.from(new Set(menu.items.map((item) => item.category)))
  }, [menu])

  const filteredItems = useMemo(() => {
    if (!menu) return []
    return menu.items.filter((item) => {
      const matchesCategory = selectedCategory === null || item.category === selectedCategory
      const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase().trim())
      return matchesCategory && matchesSearch
    })
  }, [menu, selectedCategory, search])

  if (!menu) {
    return (
      <div className="min-h-screen bg-gray-950 text-white pt-20 px-4 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Menu not found</h1>
          <button
            onClick={onBack}
            className="mt-4 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-black hover:bg-orange-400"
          >
            Back
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white pt-20 pb-10">
      <div className="px-4 md:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="mb-4 text-sm font-semibold text-orange-500 hover:text-orange-400 flex items-center gap-1"
          >
            ← Back
          </button>
          <h1 className="text-4xl font-bold text-white">{chain.name}</h1>
          <p className="mt-2 text-gray-400">Explore our full menu with complete nutritional info</p>
        </div>

        {/* Search */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search menu items..."
            className="w-full max-w-sm rounded-lg border border-white/20 bg-gray-900 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Categories */}
        <div className="mb-8">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`rounded-full px-3 py-1 text-xs font-semibold mr-2 mb-2 ${
              selectedCategory === null
                ? "bg-orange-500 text-black"
                : "bg-white/10 text-gray-200 hover:bg-white/20"
            }`}
          >
            All Items
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-3 py-1 text-xs font-semibold mr-2 mb-2 ${
                selectedCategory === category
                  ? "bg-orange-500 text-black"
                  : "bg-white/10 text-gray-200 hover:bg-white/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="text-center text-gray-400 mt-8">No items found matching your search.</p>
        )}
      </div>
    </div>
  )
}

export default MenuPage
