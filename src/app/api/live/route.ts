import { getPublicMint, getServerConfig } from "@/lib/env"
import { getConnection, readHolders, readVaultSol } from "@/lib/solana"
import type { LiveSnapshot, TokenLookup } from "@/lib/types"

export const runtime = "nodejs"

async function lookupToken(mint: string): Promise<TokenLookup | null> {
  try {
    const pump = await fetch(`https://frontend-api-v3.pump.fun/coins/${mint}`, {
      headers: { accept: "application/json" },
    })
    if (pump.ok) {
      const coin = (await pump.json()) as {
        name?: string
        symbol?: string
        description?: string
        image_uri?: string
        usd_market_cap?: number
        creator?: string
      }
      if (coin.name && coin.symbol) {
        return {
          mint,
          name: coin.name,
          ticker: coin.symbol.replace(/^\$/, "").toUpperCase(),
          description: coin.description?.trim() || "Creator fees on this coin airdrop to holders automatically.",
          imageUrl: coin.image_uri ?? null,
          creator: coin.creator || "unknown",
          marketCapUsd: typeof coin.usd_market_cap === "number" ? coin.usd_market_cap : null,
          source: "pumpfun",
        }
      }
    }
  } catch {
    // fall through
  }

  return {
    mint,
    name: "Airdog",
    ticker: "AIRDOG",
    description: "Creator fees airdrop to holders automatically.",
    imageUrl: "/brand/airdog-mascot.png",
    creator: "unknown",
    marketCapUsd: null,
    source: "custom",
  }
}

export async function GET() {
  const config = getServerConfig()
  const mint = config.mint || getPublicMint()

  if (!mint) {
    const connection = getConnection()
    const vault = connection
      ? await readVaultSol(connection).catch(() => ({ sol: 0, wallet: null }))
      : { sol: 0, wallet: null }

    return Response.json({
      status: "waiting_mint",
      mint: null,
      rpcConfigured: config.rpcConfigured,
      distributorArmed: config.distributorArmed,
      token: null,
      vaultSol: vault.sol,
      feeWallet: vault.wallet,
      holders: [],
      holderCount: 0,
      error: null,
      syncedAt: Date.now(),
    } satisfies LiveSnapshot)
  }

  if (!config.rpcConfigured) {
    const token = await lookupToken(mint)
    return Response.json({
      status: "waiting_rpc",
      mint,
      rpcConfigured: false,
      distributorArmed: false,
      token,
      vaultSol: 0,
      feeWallet: null,
      holders: [],
      holderCount: 0,
      error: null,
      syncedAt: Date.now(),
    } satisfies LiveSnapshot)
  }

  const connection = getConnection()
  if (!connection) {
    return Response.json({
      status: "waiting_rpc",
      mint,
      rpcConfigured: false,
      distributorArmed: false,
      token: await lookupToken(mint),
      vaultSol: 0,
      feeWallet: null,
      holders: [],
      holderCount: 0,
      error: null,
      syncedAt: Date.now(),
    } satisfies LiveSnapshot)
  }

  try {
    const [token, vault, holders] = await Promise.all([
      lookupToken(mint),
      readVaultSol(connection),
      readHolders(connection, mint),
    ])

    return Response.json({
      status: "live",
      mint,
      rpcConfigured: true,
      distributorArmed: config.distributorArmed,
      token,
      vaultSol: vault.sol,
      feeWallet: vault.wallet,
      holders,
      holderCount: holders.length,
      error: null,
      syncedAt: Date.now(),
    } satisfies LiveSnapshot)
  } catch (error) {
    return Response.json({
      status: "error",
      mint,
      rpcConfigured: true,
      distributorArmed: config.distributorArmed,
      token: await lookupToken(mint),
      vaultSol: 0,
      feeWallet: null,
      holders: [],
      holderCount: 0,
      error: error instanceof Error ? error.message : "RPC lookup failed.",
      syncedAt: Date.now(),
    } satisfies LiveSnapshot)
  }
}
