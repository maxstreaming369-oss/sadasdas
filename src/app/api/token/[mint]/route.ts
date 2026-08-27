import { getPublicMint } from "@/lib/env"
import { isSolanaMint } from "@/lib/format"
import type { TokenLookup } from "@/lib/types"

export const runtime = "nodejs"

type PumpCoin = {
  mint?: string
  name?: string
  symbol?: string
  description?: string
  image_uri?: string
  usd_market_cap?: number
  creator?: string
}

type DexPair = {
  baseToken?: { address?: string; name?: string; symbol?: string }
  info?: { imageUrl?: string }
  fdv?: number
  marketCap?: number
}

async function fetchJson(url: string, timeoutMs = 4500): Promise<unknown | null> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { accept: "application/json" },
      next: { revalidate: 30 },
    })
    if (!response.ok) return null
    return (await response.json()) as unknown
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

function fromPump(coin: PumpCoin, mint: string): TokenLookup | null {
  if (!coin.name || !coin.symbol) return null
  return {
    mint,
    name: coin.name,
    ticker: coin.symbol.replace(/^\$/, "").toUpperCase(),
    description: coin.description?.trim() || "A Pump.fun coin. Creator fees now have somewhere honest to go.",
    imageUrl: coin.image_uri ?? null,
    creator: coin.creator || "unknown",
    marketCapUsd: typeof coin.usd_market_cap === "number" ? coin.usd_market_cap : null,
    source: "pumpfun",
  }
}

function fromDex(pairs: DexPair[], mint: string): TokenLookup | null {
  const pair = pairs.find((item) => item.baseToken?.address === mint) ?? pairs[0]
  if (!pair?.baseToken?.name || !pair.baseToken.symbol) return null
  return {
    mint,
    name: pair.baseToken.name,
    ticker: pair.baseToken.symbol.replace(/^\$/, "").toUpperCase(),
    description: "Creator fees airdrop to holders automatically.",
    imageUrl: pair.info?.imageUrl ?? null,
    creator: "unknown",
    marketCapUsd: pair.marketCap ?? pair.fdv ?? null,
    source: "dexscreener",
  }
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ mint: string }> }
) {
  const { mint } = await context.params
  const trimmed = mint.trim()
  const official = getPublicMint()
  if (!official || trimmed !== official) {
    return Response.json({ error: "Unknown mint." }, { status: 404 })
  }
  if (!isSolanaMint(trimmed)) {
    return Response.json({ error: "That does not look like a Solana mint." }, { status: 400 })
  }

  const pump = (await fetchJson(`https://frontend-api-v3.pump.fun/coins/${trimmed}`)) as PumpCoin | null
  const fromPumpFun = pump ? fromPump(pump, trimmed) : null
  if (fromPumpFun) return Response.json(fromPumpFun)

  const dex = (await fetchJson(`https://api.dexscreener.com/tokens/v1/solana/${trimmed}`)) as DexPair[] | null
  const fromDexscreener = Array.isArray(dex) ? fromDex(dex, trimmed) : null
  if (fromDexscreener) return Response.json(fromDexscreener)

  return Response.json(
    {
      mint: trimmed,
      name: "Unindexed Coin",
      ticker: "COIN",
      description:
        "Save the CA. Live vault and holder stats turn on once RPC is set.",
      imageUrl: null,
      creator: "unknown",
      marketCapUsd: null,
      source: "custom",
    },
    { status: 200 }
  )
}
