import type { Market } from '../types'
interface Props { market: Market; onClick: () => void }
export default function MarketCard({ market, onClick }: Props) {
  const no = 100 - market.yesProb
  return (
    <div onClick={onClick} className="bg-gray-900 border border-gray-800 rounded-xl p-5 cursor-pointer hover:border-brand/50 transition group">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">{market.category}</span>
        <span className="text-xs text-gray-500">Closes {market.closes}</span>
      </div>
      <h3 className="font-semibold text-white mb-4 group-hover:text-brand transition leading-snug">{market.title}</h3>
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-green-400">YES {market.yesProb}¢</span>
          <span className="text-red-400">NO {no}¢</span>
        </div>
        <div className="h-2 bg-gray-800 rounded-full overflow-hidden flex">
          <div className="bg-green-500 h-full transition-all" style={{ width: `${market.yesProb}%` }} />
          <div className="bg-red-500 h-full transition-all" style={{ width: `${no}%` }} />
        </div>
      </div>
      <div className="text-xs text-gray-500">Vol: ${(market.volume / 1000).toFixed(0)}K</div>
    </div>
  )
}
