export type LinkedToken = {
  mint: string
  name: string
  ticker: string
  description: string
  imageUrl: string | null
  creator: string
  source: "airdog" | "pumpfun" | "custom"
  linkedAt: number
  marketCapUsd: number | null
}

export type Holder = {
  wallet: string
  label: string
  supplyPct: number
  amount: number
  isYou?: boolean
}

export type FeedEvent = {
  id: string
  type: "trade" | "drip" | "claim" | "link"
  at: number
  sol: number
  note: string
  wallet?: string
}

export type DripRound = {
  id: string
  at: number
  totalSol: number
  holderCount: number
}

export type ChainStatus = "waiting_mint" | "waiting_rpc" | "live" | "error"

export type DripState = {
  token: LinkedToken
  vaultSol: number
  lifetimeFeesSol: number
  lifetimeDrippedSol: number
  holders: Holder[]
  feed: FeedEvent[]
  rounds: DripRound[]
  connectedWallet: string | null
  chainStatus: ChainStatus
  rpcConfigured: boolean
  distributorArmed: boolean
  feeWallet: string | null
  holderCount: number
  lastSyncAt: number | null
  error: string | null
}

export type TokenLookup = {
  mint: string
  name: string
  ticker: string
  description: string
  imageUrl: string | null
  creator: string
  marketCapUsd: number | null
  source: "pumpfun" | "dexscreener" | "custom"
}

export type LiveSnapshot = {
  status: ChainStatus
  mint: string | null
  rpcConfigured: boolean
  distributorArmed: boolean
  token: TokenLookup | null
  vaultSol: number
  feeWallet: string | null
  holders: Holder[]
  holderCount: number
  error: string | null
  syncedAt: number
}
