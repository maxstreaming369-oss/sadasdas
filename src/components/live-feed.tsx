"use client"

import { DropletsIcon, Link2Icon, SparklesIcon, WalletIcon } from "lucide-react"

import { useDrip } from "@/components/drip-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatAgo, formatSol } from "@/lib/format"
import { cn } from "@/lib/utils"

const ICONS = {
  trade: WalletIcon,
  drip: DropletsIcon,
  claim: SparklesIcon,
  link: Link2Icon,
}

export function LiveFeed({ limit = 10 }: { limit?: number }) {
  const { state } = useDrip()
  const events = state.feed.slice(0, limit)

  return (
    <Card className="sticker bg-white">
      <CardHeader>
        <p className="eyebrow">Live trench radio</p>
        <CardTitle className="font-heading text-2xl">Fees in. Bags out.</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {events.length === 0 ? (
          <p className="text-sm text-muted-foreground">Waiting for the first swap to drip a fee.</p>
        ) : (
          events.map((event) => {
            const Icon = ICONS[event.type]
            return (
              <div
                key={event.id}
                className={cn(
                  "rounded-xl border-[2px] border-ink/15 bg-[#f3f6f4] p-3",
                  event.type === "drip" && "border-ink bg-primary/30",
                  event.type === "claim" && "border-ink bg-white"
                )}
              >
                <div className="flex items-start gap-3">
                  <Icon className="mt-0.5 size-4 shrink-0 text-emerald-700" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-snug">{event.note}</p>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {formatAgo(event.at)}
                      {event.sol > 0 ? ` · ${formatSol(event.sol)} SOL` : ""}
                    </p>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
