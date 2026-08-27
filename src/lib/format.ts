export function formatSol(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return "0"
  if (value === 0) return "0"
  if (Math.abs(value) < 0.0001) return value.toExponential(1)
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: digits,
  })
}

export function formatUsd(sol: number, solPrice = 148): string {
  const usd = sol * solPrice
  if (usd < 0.01) return "<$0.01"
  return usd.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: usd >= 100 ? 0 : 2,
  })
}

export function shortWallet(wallet: string, size = 4): string {
  if (wallet.length <= size * 2 + 3) return wallet
  return `${wallet.slice(0, size)}…${wallet.slice(-size)}`
}

export function formatAgo(timestamp: number, now = Date.now()): string {
  const seconds = Math.max(0, Math.floor((now - timestamp) / 1000))
  if (seconds < 5) return "just now"
  if (seconds < 60) return `${seconds}s ago`
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  return `${hours}h ago`
}

export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const minutes = Math.floor(total / 60)
  const seconds = total % 60
  return `${minutes}:${seconds.toString().padStart(2, "0")}`
}

export function isSolanaMint(value: string): boolean {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value.trim())
}
