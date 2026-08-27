"use client"

import { useDrip } from "@/components/drip-provider"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatSol, shortWallet } from "@/lib/format"
import { cn } from "@/lib/utils"

export function HoldersTable() {
  const { state } = useDrip()
  const ranked = [...state.holders].sort((a, b) => b.supplyPct - a.supplyPct)

  return (
    <Card className="sticker bg-white">
      <CardHeader>
        <p className="eyebrow">Who gets watered</p>
        <CardTitle className="font-heading text-2xl">Holders · automatic airdrop</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        {ranked.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {state.chainStatus === "waiting_mint"
              ? "Holder list waits on the official CA. Nobody can import a mint on this site."
              : state.chainStatus === "waiting_rpc"
                ? "Holders load from RPC once it is connected."
                : "No token accounts found on this mint yet."}
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Wallet</TableHead>
                <TableHead className="text-right">Supply</TableHead>
                <TableHead className="text-right">Bag</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ranked.map((holder) => (
                <TableRow key={holder.wallet} className={cn(holder.isYou && "bg-primary/25")}>
                  <TableCell className="font-mono text-xs">
                    {shortWallet(holder.wallet, 6)}
                    {holder.isYou ? " ★" : ""}
                  </TableCell>
                  <TableCell className="text-right font-mono">{holder.supplyPct.toFixed(2)}%</TableCell>
                  <TableCell className="text-right font-mono">{formatSol(holder.amount, 2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  )
}
