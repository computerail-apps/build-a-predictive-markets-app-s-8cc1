import { useState } from 'react'
import Navbar from './components/Navbar'
import MarketCard from './components/MarketCard'
import TradeModal from './components/TradeModal'
import { MARKETS } from './data'
import type { Market } from './types'

const CATEGORIES = ['All', 'Crypto', 'Finance', 'AI', 'Tech', 'Space', 'Economy']

export default function App() {
  const [selected, setSelected] = useState<Market | null>(null)
  const [cat, setCat] = useState('All')
  const [search, setSearch] = useState('')
  const filtered = MARKETS.filter(m =>
    (cat === 'All' || m.category === cat) &&
    m.title.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-1">Prediction Markets</h1>
          <p className="text-gray-400">Trade on real-world outcomes. Buy YES or NO shares.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input placeholder="Search markets..." value={search} onChange={e => setSearch(e.target.value)}
            className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm flex-1 focus:outline-none focus:border-brand" />
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => setCat(c)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  cat === c ? 'bg-brand text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                }`}>{c}</button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(m => (
            <MarketCard key={m.id} market={m} onClick={() => setSelected(m)} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center text-gray-500 py-20">No markets found.</div>
        )}
      </main>
      {selected && <TradeModal market={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
