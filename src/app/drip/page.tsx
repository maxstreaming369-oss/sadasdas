"use client"

import { HoldersTable } from "@/components/holders-table"
import { LiveFeed } from "@/components/live-feed"
import { TokenChip } from "@/components/token-chip"
import { VaultMeter } from "@/components/vault-meter"
import { useDrip } from "@/components/drip-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatSol } from "@/lib/format"

export default function DripPage() {
  const { state } = useDrip()
  const lastRound = state.rounds[0]

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:py-12">
      <div>
        <p className="eyebrow">Automatic airdrop</p>
        <h1 className="font-heading text-5xl text-ink">Live drip</h1>
        <p className="mt-2 max-w-xl text-muted-foreground">
          Creator fees land in the vault and airdrop to holders on their own. Holder stats wait until
          the official CA is live.
        </p>
      </div>

      <TokenChip />

      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <VaultMeter />
        <Card className="sticker bg-white">
          <CardHeader>
            <p className="eyebrow">Last spray</p>
            <CardTitle className="font-heading text-2xl">
              {lastRound ? `${formatSol(lastRound.totalSol)} SOL` : "Waiting on fees"}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            {lastRound
              ? `Sent to ${lastRound.holderCount} holders.`
              : state.distributorArmed
                ? "Distributor is armed. When the vault fills, holders get paid automatically."
                : "Vault is live. Automatic airdrops arm when the fee-wallet key is in .env.local."}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <LiveFeed limit={8} />
        <HoldersTable />
      </div>
    </div>
  )
}
