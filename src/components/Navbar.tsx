export default function Navbar() {
  return (
    <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-brand">PredictX</span>
        <span className="text-xs bg-brand/20 text-brand px-2 py-0.5 rounded-full">BETA</span>
      </div>
      <div className="flex gap-6 text-sm text-gray-400">
        <a href="#" className="hover:text-white transition">Markets</a>
        <a href="#" className="hover:text-white transition">Portfolio</a>
        <a href="#" className="hover:text-white transition">Leaderboard</a>
      </div>
      <button className="bg-brand hover:bg-brand-dark text-white text-sm px-4 py-2 rounded-lg transition">
        Connect Wallet
      </button>
    </nav>
  )
}
