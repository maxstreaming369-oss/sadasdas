import {
  createInitialState,
  loadState,
  saveState,
} from "@/lib/drip-engine"
import type { DripState } from "@/lib/types"

const SERVER_STATE = createInitialState()
const listeners = new Set<() => void>()

let live: DripState = SERVER_STATE
let scheduledHydrate = false

function emit() {
  listeners.forEach((listener) => listener())
}

export function subscribeDrip(listener: () => void) {
  listeners.add(listener)
  if (!scheduledHydrate) {
    scheduledHydrate = true
    queueMicrotask(() => {
      live = loadState()
      emit()
    })
  }
  return () => {
    listeners.delete(listener)
  }
}

export function getDripSnapshot() {
  return live
}

export function getDripServerSnapshot() {
  return SERVER_STATE
}

export function updateDrip(updater: (current: DripState) => DripState) {
  live = updater(live)
  saveState(live)
  emit()
}
