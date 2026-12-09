import { useSyncExternalStore } from "react";
import { DEFAULT_FACTORS, EMPTY, SAMPLE, type Activities, type FactorValues } from "./emissions";

export interface State { current: Activities; scenarioB: Activities; calculated: boolean; factors: FactorValues }

const KEY = "cfc-state-v3";
export const ECO_TARGET: Activities = { electricity: 35, car: 0, publicTransport: 70, waste: 2.5 };
const DEFAULT: State = { current: SAMPLE, scenarioB: ECO_TARGET, calculated: true, factors: DEFAULT_FACTORS };

let state: State = DEFAULT;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = { ...DEFAULT, ...JSON.parse(raw) };
  } catch { /* ignore */ }
}

export function setState(patch: Partial<State>) {
  state = { ...state, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

export function resetAll() { setState({ current: { ...EMPTY }, calculated: false }); }


export function useCarbon(): State {
  return useSyncExternalStore(
    (l) => { load(); listeners.add(l); l(); return () => listeners.delete(l); },
    () => { load(); return state; },
    () => DEFAULT,
  );
}
