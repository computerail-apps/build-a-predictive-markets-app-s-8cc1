import { useState } from 'react'
import type { Market } from '../types'
interface Props { market: Market; onClose: () => void }
export default function TradeModal({ market, onClose }: Props) {
  const [side, setSide] = useState<'YES' | 'NO'>('YES')
  const [amount, setAmount] = useState(10)
  const price = side === 'YES' ? market.yesProb : 100 - market.yesProb
  const shares = ((amount / price) * 100).toFixed(2)
  const payout = (parseFloat(shares) * 1).toFixed(2)
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-4">
          <h2 className="font-bold text-lg text-white leading-snug max-w-xs">{market.title}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-white text-xl">✕</button>
        </div>
        <div className="flex gap-2 mb-4">
          {(['YES','NO'] as const).map(s => (
            <button key={s} onClick={() => setSide(s)}
              className={`flex-1 py-2 rounded-lg font-semibold text-sm transition ${
                side === s ? (s==='YES' ? 'bg-green-500 text-white' : 'bg-red-500 text-white') : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}>{s} — {s==='YES' ? market.yesProb : 100-market.yesProb}¢</button>
          ))}
        </div>
        <label className="text-xs text-gray-400 mb-1 block">Amount ($)</label>
        <input type="number" min={1} value={amount} onChange={e => setAmount(Number(e.target.value))}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white mb-4 focus:outline-none focus:border-brand" />
        <div className="bg-gray-800 rounded-lg p-3 text-sm mb-4 space-y-1">
          <div className="flex justify-between"><span className="text-gray-400">Price per share</span><span>{price}¢</span></div>
          <div className="flex justify-between"><span className="text-gray-400">Shares</span><span>{shares}</span></div>
          <div className="flex justify-between"><span className="text-gray-400">Max payout</span><span className="text-green-400">${payout}</span></div>
        </div>
        <button className="w-full bg-brand hover:bg-brand-dark text-white font-semibold py-3 rounded-xl transition">
          Place Trade
        </button>
      </div>
    </div>
  )
}
