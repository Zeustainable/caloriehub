import { FastFoodChain } from "../data/chains"

interface FastFoodCardProps {
  chain: FastFoodChain
  onViewMenu: (chain: FastFoodChain) => void
}

const FastFoodCard = ({ chain, onViewMenu }: FastFoodCardProps) => (
  <article className="rounded-2xl bg-gray-900/70 border border-white/10 p-4 shadow-lg transition-transform duration-200 hover:-translate-y-1 hover:shadow-2xl">
    <img src={chain.logo} alt={chain.name} className="h-14 w-14 object-contain mb-3" />
    <h3 className="text-lg font-bold text-white">{chain.name}</h3>
    <p className="text-sm text-gray-400">{chain.cuisine}</p>
    <p className="mt-2 text-xs text-gray-300">Avg calories: <strong>{chain.caloriesAvg}</strong></p>
    <p className="text-xs text-amber-300">Rating: {chain.rating.toFixed(1)} ⭐</p>
    <button
      onClick={() => onViewMenu(chain)}
      className="mt-4 w-full rounded-xl bg-orange-500 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-black hover:bg-orange-400 transition-colors"
    >
      View menu
    </button>
  </article>
)

export default FastFoodCard
