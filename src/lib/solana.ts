import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js"

import { getServerConfig } from "@/lib/env"
import { isSolanaMint } from "@/lib/format"
import type { Holder } from "@/lib/types"

function decodeSecret(raw: string): Uint8Array {
  const trimmed = raw.trim()
  if (trimmed.startsWith("[")) {
    const parsed = JSON.parse(trimmed) as number[]
    return Uint8Array.from(parsed)
  }
  const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
  const bytes: number[] = []
  for (const char of trimmed) {
    const value = alphabet.indexOf(char)
    if (value < 0) throw new Error("Private key is not valid base58 or JSON.")
    let carry = value
    for (let i = 0; i < bytes.length; i += 1) {
      const x = bytes[i] * 58 + carry
      bytes[i] = x & 255
      carry = x >> 8
    }
    while (carry > 0) {
      bytes.push(carry & 255)
      carry >>= 8
    }
  }
  for (const char of trimmed) {
    if (char !== "1") break
    bytes.push(0)
  }
  return Uint8Array.from(bytes.reverse())
}

export function getConnection(): Connection | null {
  const { rpcUrl } = getServerConfig()
  if (!rpcUrl) return null
  return new Connection(rpcUrl, "confirmed")
}

export function getFeeKeypair(): Keypair | null {
  const { privateKey } = getServerConfig()
  if (!privateKey) return null
  const secret = decodeSecret(privateKey)
  if (secret.length === 32) return Keypair.fromSeed(secret)
  return Keypair.fromSecretKey(secret)
}

export function getFeeWalletPubkey(): PublicKey | null {
  const keypair = getFeeKeypair()
  if (keypair) return keypair.publicKey
  const { feeWallet } = getServerConfig()
  if (feeWallet && isSolanaMint(feeWallet)) return new PublicKey(feeWallet)
  return null
}

export async function readVaultSol(connection: Connection): Promise<{ sol: number; wallet: string | null }> {
  const pubkey = getFeeWalletPubkey()
  if (!pubkey) return { sol: 0, wallet: null }
  const lamports = await connection.getBalance(pubkey)
  return { sol: lamports / LAMPORTS_PER_SOL, wallet: pubkey.toBase58() }
}

export async function readHolders(connection: Connection, mint: string): Promise<Holder[]> {
  const mintKey = new PublicKey(mint)
  const largest = await connection.getTokenLargestAccounts(mintKey)
  const tokenAccounts = largest.value.filter((account) => (account.uiAmount ?? 0) > 0)
  if (tokenAccounts.length === 0) return []

  const parsed = await connection.getMultipleParsedAccounts(
    tokenAccounts.map((account) => account.address)
  )
  const feeWallet = getFeeWalletPubkey()?.toBase58()
  const holders: Holder[] = []

  tokenAccounts.forEach((account, index) => {
    const amount = account.uiAmount ?? 0
    const data = parsed.value[index]?.data
    const owner =
      data && "parsed" in data
        ? (data.parsed as { info?: { owner?: string } }).info?.owner
        : account.address.toBase58()
    if (!owner || owner === feeWallet) return
    holders.push({
      wallet: owner,
      label: owner,
      amount,
      supplyPct: 0,
    })
  })

  const total = holders.reduce((sum, holder) => sum + holder.amount, 0)
  return holders.map((holder) => ({
    ...holder,
    supplyPct: total > 0 ? (holder.amount / total) * 100 : 0,
  }))
}
