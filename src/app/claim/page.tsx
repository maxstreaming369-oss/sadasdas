"use client"

import Link from "next/link"

import { useDrip } from "@/components/drip-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatSol, shortWallet } from "@/lib/format"

export default function ClaimPage() {
  const { state, connect } = useDrip()
  const you = state.holders.find((holder) => holder.isYou)

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-10 sm:py-16">
      <div className="space-y-3">
        <p className="eyebrow">Holders</p>
        <h1 className="font-heading text-5xl text-ink sm:text-6xl">No claim. It just lands.</h1>
        <p className="text-muted-foreground">
          Airdog sends creator fees straight to holder wallets. There is no claim pile and no second
          token. Connect a wallet to see if you are on the live holder list.
        </p>
      </div>

      <Card className="sticker bg-white">
        <CardHeader>
          <CardTitle className="font-heading text-3xl">
            {you ? `${you.supplyPct.toFixed(2)}% of supply` : "Automatic to holders"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {you ? (
            <p className="text-sm text-muted-foreground">
              {shortWallet(you.wallet)} is on the list. Your share of each vault sweep is{" "}
              {formatSol(you.amount, 2)} tokens of bag weight.
            </p>
          ) : (
            <div className="space-y-4">
              <p className="rounded-xl border-[3px] border-ink bg-primary/20 px-4 py-3 text-sm">
                Fees airdrop on-chain to whoever holds the CA. If you hold, you get paid. If you
                don&apos;t, you don&apos;t.
              </p>
              <Button size="lg" className="font-heading text-lg" onClick={connect}>
                Connect wallet
              </Button>
            </div>
          )}
          <Button nativeButton={false} render={<Link href="/drip" />} variant="outline">
            Open live stats
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
