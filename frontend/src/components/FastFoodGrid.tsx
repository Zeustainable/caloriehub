import { useMemo, useState } from "react"
import FastFoodCard from "./FastFoodCard"
import { FastFoodChain } from "../data/chains"

interface FastFoodGridProps {
  chains: FastFoodChain[]
  onViewMenu: (chain: FastFoodChain) => void
}

const FastFoodGrid = ({ chains, onViewMenu }: FastFoodGridProps) => {
  const [search, setSearch] = useState("")
  const [cuisine, setCuisine] = useState("All")

  const cuisines = useMemo(
    () => ["All", ...Array.from(new Set(chains.map((chain) => chain.cuisine)))],
    [chains],
  )

  const filteredChains = useMemo(
    () =>
      chains.filter((chain) => {
        const matchesCuisine = cuisine === "All" || chain.cuisine === cuisine
        const matchesSearch = chain.name.toLowerCase().includes(search.toLowerCase().trim())
        return matchesCuisine && matchesSearch
      }),
    [chains, cuisine, search],
  )

  return (
    <section className="mt-6 px-4 md:px-8">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search chain..."
          className="w-full max-w-sm rounded-lg border border-white/20 bg-gray-900 px-3 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-orange-500"
        />

        <div className="flex flex-wrap gap-2">
          {cuisines.map((cat) => (
            <button
              key={cat}
              onClick={() => setCuisine(cat)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                cuisine === cat
                  ? "bg-orange-500 text-black"
                  : "bg-white/10 text-gray-200 hover:bg-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredChains.map((chain) => (
          <FastFoodCard key={chain.id} chain={chain} onViewMenu={onViewMenu} />
        ))}
      </div>

      {filteredChains.length === 0 && (
        <p className="mt-6 text-center text-gray-400">No matching chains found.</p>
      )}
    </section>
  )
}

export default FastFoodGrid
