export interface Market {
  id: string
  title: string
  category: string
  yesProb: number
  volume: number
  closes: string
  description: string
}

export interface Trade {
  marketId: string
  outcome: 'YES' | 'NO'
  amount: number
  price: number
}
