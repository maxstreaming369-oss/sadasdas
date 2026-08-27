import {
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js"

import { getServerConfig } from "@/lib/env"
import { getConnection, getFeeKeypair, readHolders, readVaultSol } from "@/lib/solana"

export const runtime = "nodejs"

const KEEP_SOL = 0.015
const MIN_SWEEP_SOL = 0.02
let lastSweepAt = 0

export async function POST() {
  if (Date.now() - lastSweepAt < 30_000) {
    return Response.json({ ok: true, swept: 0, reason: "cooldown" })
  }
  const config = getServerConfig()
  if (!config.distributorArmed || !config.mint) {
    return Response.json({ ok: false, reason: "not_armed" })
  }

  const connection = getConnection()
  const payer = getFeeKeypair()
  if (!connection || !payer) {
    return Response.json({ ok: false, reason: "not_armed" })
  }

  const vault = await readVaultSol(connection)
  const spendable = vault.sol - KEEP_SOL
  if (spendable < MIN_SWEEP_SOL) {
    return Response.json({ ok: true, swept: 0, reason: "below_threshold" })
  }

  const holders = await readHolders(connection, config.mint)
  const totalWeight = holders.reduce((sum, holder) => sum + holder.supplyPct, 0)
  if (holders.length === 0 || totalWeight <= 0) {
    return Response.json({ ok: false, reason: "no_holders" })
  }

  const lamportsToSend = Math.floor(spendable * LAMPORTS_PER_SOL)
  const tx = new Transaction()
  holders.forEach((holder) => {
    const share = Math.floor((holder.supplyPct / totalWeight) * lamportsToSend)
    if (share < 5_000) return
    tx.add(
      SystemProgram.transfer({
        fromPubkey: payer.publicKey,
        toPubkey: new PublicKey(holder.wallet),
        lamports: share,
      })
    )
  })

  if (tx.instructions.length === 0) {
    return Response.json({ ok: true, swept: 0, reason: "dust" })
  }

  lastSweepAt = Date.now()
  tx.feePayer = payer.publicKey
  tx.recentBlockhash = (await connection.getLatestBlockhash()).blockhash
  tx.sign(payer)
  const signature = await connection.sendRawTransaction(tx.serialize())
  await connection.confirmTransaction(signature, "confirmed")

  return Response.json({
    ok: true,
    swept: spendable,
    signature,
    holders: tx.instructions.length,
  })
}
