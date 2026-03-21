import { MenuItem } from "../data/menus"

interface MenuItemCardProps {
  item: MenuItem
}

const MenuItemCard = ({ item }: MenuItemCardProps) => (
  <article className="rounded-xl bg-gray-900/50 border border-white/10 overflow-hidden shadow-md hover:shadow-lg transition-shadow">
    <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
    <div className="p-4">
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-white">{item.name}</h3>
          <p className="text-sm text-gray-400 mt-1">{item.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="text-xs bg-orange-500/20 text-orange-300 px-2 py-1 rounded">
              {item.calories} cal
            </span>
            <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded">
              P: {item.protein}g
            </span>
            <span className="text-xs bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded">
              C: {item.carbs}g
            </span>
            <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded">
              F: {item.fat}g
            </span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-xl font-bold text-orange-500">${item.price.toFixed(2)}</p>
        </div>
      </div>
    </div>
  </article>
)

export default MenuItemCard
