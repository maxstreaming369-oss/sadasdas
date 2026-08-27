"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react"

import { connectWallet, disconnectWallet, applyLiveSnapshot } from "@/lib/drip-engine"
import {
  getDripServerSnapshot,
  getDripSnapshot,
  subscribeDrip,
  updateDrip,
} from "@/lib/drip-store"
import type { LiveSnapshot } from "@/lib/types"

type DripContextValue = {
  state: ReturnType<typeof getDripSnapshot>
  hydrated: boolean
  connect: () => void
  disconnect: () => void
}

const DripContext = createContext<DripContextValue | null>(null)

function subscribeHydrated(onStoreChange: () => void) {
  const id = window.setTimeout(onStoreChange, 0)
  return () => window.clearTimeout(id)
}

async function pullLive() {
  const response = await fetch("/api/live", { cache: "no-store" })
  if (!response.ok) throw new Error("Live stats failed")
  return (await response.json()) as LiveSnapshot
}

export function DripProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribeDrip, getDripSnapshot, getDripServerSnapshot)
  const hydrated = useSyncExternalStore(subscribeHydrated, () => true, () => false)

  useEffect(() => {
    let cancelled = false

    async function sync() {
      try {
        const live = await pullLive()
        if (cancelled) return
        updateDrip((current) => applyLiveSnapshot(current, live))
        if (live.distributorArmed && live.status === "live" && live.vaultSol > 0.02) {
          await fetch("/api/drip/sweep", { method: "POST" })
        }
      } catch {
        // stay on last snapshot
      }
    }

    void sync()
    const tick = window.setInterval(() => {
      void sync()
    }, 12_000)
    return () => {
      cancelled = true
      window.clearInterval(tick)
    }
  }, [])

  const connect = useCallback(() => {
    updateDrip((current) => connectWallet(current))
  }, [])

  const disconnect = useCallback(() => {
    updateDrip((current) => disconnectWallet(current))
  }, [])

  const value = useMemo<DripContextValue>(
    () => ({
      state,
      hydrated,
      connect,
      disconnect,
    }),
    [state, hydrated, connect, disconnect]
  )

  return <DripContext.Provider value={value}>{children}</DripContext.Provider>
}

export function useDrip() {
  const value = useContext(DripContext)
  if (!value) throw new Error("useDrip must run inside DripProvider")
  return value
}
