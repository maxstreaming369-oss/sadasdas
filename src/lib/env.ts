export function getPublicMint(): string {
  return (process.env.NEXT_PUBLIC_TOKEN_MINT || process.env.TOKEN_MINT || "").trim()
}

export function getServerConfig() {
  const rpcUrl = (process.env.SOLANA_RPC_URL || "").trim()
  const rpcUrlFallback = (process.env.SOLANA_RPC_URL_FALLBACK || "").trim()
  const privateKey = (process.env.AIRDROP_PRIVATE_KEY || "").trim()
  const mint = getPublicMint()
  const feeWallet = (process.env.FEE_WALLET || "").trim()

  return {
    rpcUrl,
    rpcUrlFallback,
    privateKey,
    mint,
    feeWallet,
    rpcConfigured: Boolean(rpcUrl),
    distributorArmed: Boolean(privateKey && rpcUrl),
  }
}
