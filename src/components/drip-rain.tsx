"use client"

import { useMemo } from "react"

import { useDrip } from "@/components/drip-provider"

const DROPS = Array.from({ length: 14 }, (_, index) => index)

export function DripRain() {
  const { state } = useDrip()
  const dripping = state.vaultSol > 0.08 || state.feed[0]?.type === "drip"
  const seeds = useMemo(
    () =>
      DROPS.map((index) => ({
        left: `${(index * 7.1 + 4) % 100}%`,
        delay: `${(index * 0.37) % 3.4}s`,
        duration: `${2.4 + (index % 5) * 0.35}s`,
        size: 8 + (index % 4) * 3,
      })),
    []
  )

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-700 ${
        dripping ? "opacity-50" : "opacity-20"
      }`}
    >
      {seeds.map((drop, index) => (
        <span
          key={index}
          className="absolute top-[-12%] rounded-b-full border-2 border-ink bg-primary drip-fall"
          style={{
            left: drop.left,
            width: drop.size,
            height: drop.size * 1.6,
            animationDelay: drop.delay,
            animationDuration: drop.duration,
          }}
        />
      ))}
    </div>
  )
}
