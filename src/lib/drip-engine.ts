import type { DripState, Holder, LinkedToken, LiveSnapshot } from "@/lib/types"

export const STORAGE_KEY = "airdog-state-v3"
export const FEED_LIMIT = 48

const EMPTY_TOKEN: LinkedToken = {
  mint: "",
  name: "Airdog",
  ticker: "AIRDOG",
  description: "Creator fees airdrop to holders automatically.",
  imageUrl: "/brand/airdog-mascot.png",
  creator: "",
  source: "airdog",
  linkedAt: 0,
  marketCapUsd: null,
}

function id(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`
}

function randomWallet(): string {
  const alphabet = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
  let out = ""
  for (let i = 0; i < 44; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return out
}

export function createInitialState(): DripState {
  return {
    token: { ...EMPTY_TOKEN },
    vaultSol: 0,
    lifetimeFeesSol: 0,
    lifetimeDrippedSol: 0,
    holders: [],
    feed: [
      {
        id: "wait",
        type: "link",
        at: 0,
        sol: 0,
        note: "Waiting on the official CA in .env.local. Live holder stats start at launch.",
      },
    ],
    rounds: [],
    connectedWallet: null,
    chainStatus: "waiting_mint",
    rpcConfigured: false,
    distributorArmed: false,
    feeWallet: null,
    holderCount: 0,
    lastSyncAt: null,
    error: null,
  }
}

export function loadState(): DripState {
  if (typeof window === "undefined") return createInitialState()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialState()
    const parsed = JSON.parse(raw) as DripState
    if (!parsed?.token || !Array.isArray(parsed.holders)) return createInitialState()
    return {
      ...createInitialState(),
      ...parsed,
      token: { ...EMPTY_TOKEN, ...parsed.token },
    }
  } catch {
    return createInitialState()
  }
}

export function saveState(state: DripState) {
  if (typeof window === "undefined") return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function applyLiveSnapshot(state: DripState, live: LiveSnapshot): DripState {
  const token = live.token
    ? {
        mint: live.mint || live.token.mint,
        name: live.token.name,
        ticker: live.token.ticker,
        description: live.token.description,
        imageUrl: live.token.imageUrl,
        creator: live.token.creator,
        source: live.token.source === "pumpfun" ? ("pumpfun" as const) : ("custom" as const),
        linkedAt: state.token.linkedAt || Date.now(),
        marketCapUsd: live.token.marketCapUsd,
      }
    : { ...EMPTY_TOKEN, mint: live.mint || "" }

  const you = state.connectedWallet
  const holders: Holder[] = live.holders.map((holder) => ({
    ...holder,
    isYou: Boolean(you && holder.wallet === you),
  }))

  const waitingNote =
    live.status === "waiting_mint"
      ? "Official CA is not live yet. Holder stats turn on when TOKEN_MINT is set in .env.local."
      : live.status === "waiting_rpc"
        ? "CA is set. Waiting on RPC for live vault and holders."
        : live.status === "error"
          ? live.error || "RPC could not load live stats."
          : null

  const feed = waitingNote
    ? [
        {
          id: id("link"),
          type: "link" as const,
          at: live.syncedAt,
          sol: 0,
          note: waitingNote,
        },
        ...state.feed.filter((event) => event.type !== "link"),
      ].slice(0, FEED_LIMIT)
    : state.feed

  return {
    ...state,
    token,
    vaultSol: live.vaultSol,
    holders,
    chainStatus: live.status,
    rpcConfigured: live.rpcConfigured,
    distributorArmed: live.distributorArmed,
    feeWallet: live.feeWallet,
    holderCount: live.holderCount,
    lastSyncAt: live.syncedAt,
    error: live.error,
    feed,
  }
}

export function connectWallet(state: DripState): DripState {
  if (state.connectedWallet) return state
  const wallet = randomWallet()
  return {
    ...state,
    connectedWallet: wallet,
    holders: state.holders.map((holder) => ({
      ...holder,
      isYou: holder.wallet === wallet,
    })),
  }
}

export function disconnectWallet(state: DripState): DripState {
  return {
    ...state,
    connectedWallet: null,
    holders: state.holders.map((holder) => ({ ...holder, isYou: false })),
  }
}
