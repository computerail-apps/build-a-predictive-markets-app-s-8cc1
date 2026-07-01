import type { Market } from './types'
export const MARKETS: Market[] = [
  { id: '1', title: 'Will BTC exceed $100k by end of 2025?', category: 'Crypto', yesProb: 62, volume: 1240000, closes: '2025-12-31', description: 'Resolves YES if BTC closes above $100,000 on any major exchange before Dec 31 2025.' },
  { id: '2', title: 'Will the Fed cut rates in Q3 2025?', category: 'Finance', yesProb: 45, volume: 890000, closes: '2025-09-30', description: 'Resolves YES if the Federal Reserve announces a rate cut at any FOMC meeting in Q3 2025.' },
  { id: '3', title: 'Will GPT-5 be released before July 2025?', category: 'AI', yesProb: 38, volume: 560000, closes: '2025-07-01', description: 'Resolves YES if OpenAI officially releases GPT-5 to the public before July 1 2025.' },
  { id: '4', title: 'Will SpaceX land on Mars by 2030?', category: 'Space', yesProb: 22, volume: 320000, closes: '2030-01-01', description: 'Resolves YES if SpaceX successfully lands a crewed or uncrewed mission on Mars.' },
  { id: '5', title: 'Will Apple release AR glasses in 2025?', category: 'Tech', yesProb: 55, volume: 740000, closes: '2025-12-31', description: 'Resolves YES if Apple announces and ships AR glasses product in 2025.' },
  { id: '6', title: 'Will US unemployment exceed 5% in 2025?', category: 'Economy', yesProb: 30, volume: 410000, closes: '2025-12-31', description: 'Resolves YES if BLS reports monthly unemployment at or above 5% any month in 2025.' }
]
