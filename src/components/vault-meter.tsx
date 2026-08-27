"use client"

import { DropletsIcon } from "lucide-react"

import { useDrip } from "@/components/drip-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatSol, formatUsd } from "@/lib/format"

export function VaultMeter() {
  const { state } = useDrip()
  const fill = Math.min(100, (state.vaultSol / Math.max(state.vaultSol, 0.25)) * 100)

  return (
    <Card className="sticker bg-white">
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div>
          <p className="eyebrow">Drip vault</p>
          <CardTitle className="font-heading text-3xl text-ink">
            {formatSol(state.vaultSol)} SOL
          </CardTitle>
          <p className="text-muted-foreground">
            {state.chainStatus === "live"
              ? `${formatUsd(state.vaultSol)} ready to airdrop to holders`
              : state.chainStatus === "waiting_rpc"
                ? "CA is set. Waiting on RPC for live balance."
                : state.vaultSol > 0
                  ? `${formatUsd(state.vaultSol)} in the fee wallet. Holder stats wait on CA.`
                  : "Fee wallet is live. Holder stats turn on when the official CA is set."}
          </p>
        </div>
        <div className="rounded-full border-[3px] border-ink bg-primary p-3 text-ink">
          <DropletsIcon className="size-6" />
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="h-3 overflow-hidden rounded-full border-[3px] border-ink bg-muted">
          <div
            className="h-full bg-primary transition-[width] duration-700"
            style={{ width: `${fill}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Automatic airdrop</span>
          <span className="font-mono font-semibold text-ink">
            {state.distributorArmed ? "armed" : "waiting on key + RPC"}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}
