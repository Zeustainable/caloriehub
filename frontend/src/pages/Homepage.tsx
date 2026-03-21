import { useState } from "react"
import Navbar from "../components/Navbar"
import FastFoodGrid from "../components/FastFoodGrid"
import MenuPage from "./MenuPage"
import { chains, FastFoodChain } from "../data/chains"

function Homepage() {
  const [activePage, setActivePage] = useState("Menu")
  const [selectedChain, setSelectedChain] = useState<FastFoodChain | null>(null)

  const handleViewMenu = (chain: FastFoodChain) => {
    setSelectedChain(chain)
  }

  const handleBackToGrid = () => {
    setSelectedChain(null)
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar activePage={activePage} onMenuSelect={setActivePage} />
      {selectedChain ? (
        <MenuPage chain={selectedChain} onBack={handleBackToGrid} />
      ) : (
        <main className="pt-20">
          {activePage === "Menu" && (
            <>
              <header className="text-center px-4">
                <h1 className="text-4xl font-bold text-white">Fast Food Directory</h1>
                <p className="mt-2 text-gray-300">Browse calories and chain details in one place.</p>
              </header>
              <FastFoodGrid chains={chains} onViewMenu={handleViewMenu} />
            </>
          )}
        </main>
      )}
    </div>
  )
}

export default Homepage