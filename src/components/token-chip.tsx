"use client"

import Image from "next/image"

import { useDrip } from "@/components/drip-provider"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { formatSol, shortWallet } from "@/lib/format"

export function TokenChip() {
  const { state } = useDrip()
  const { token } = state
  const waiting = !token.mint

  return (
    <Card className="sticker bg-white">
      <CardContent className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {token.imageUrl?.startsWith("/") ? (
            <Image
              src={token.imageUrl}
              alt=""
              width={56}
              height={56}
              className="size-12 rounded-full border-[3px] border-ink object-cover"
            />
          ) : token.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={token.imageUrl}
              alt=""
              className="size-12 rounded-full border-[3px] border-ink object-cover"
            />
          ) : (
            <div className="flex size-12 items-center justify-center rounded-full border-[3px] border-ink bg-primary font-heading text-xl">
              {token.ticker.slice(0, 2)}
            </div>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-heading text-2xl leading-none">{token.name}</p>
              <Badge>${token.ticker}</Badge>
              <Badge variant="secondary">{waiting ? "waiting on CA" : state.chainStatus}</Badge>
            </div>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              {waiting ? "CA not set" : shortWallet(token.mint, 6)}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <div>
            <p className="text-muted-foreground">Vault</p>
            <p className="font-mono font-semibold">{formatSol(state.vaultSol)} SOL</p>
          </div>
          <div>
            <p className="text-muted-foreground">Holders tracked</p>
            <p className="font-mono font-semibold">{state.holderCount}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
