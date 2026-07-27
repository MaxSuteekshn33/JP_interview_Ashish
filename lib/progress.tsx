"use client";

import { createContext, useContext, useSyncExternalStore, useCallback, ReactNode } from "react";

const STORAGE_KEY = "ashish-credit-risk-prep-progress-v1";

type Listener = () => void;

let state: Set<string> = new Set();
let initialized = false;
const listeners = new Set<Listener>();

function loadInitial(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return new Set(JSON.parse(raw));
  } catch {
    // ignore
  }
  return new Set();
}

function ensureInit() {
  if (!initialized && typeof window !== "undefined") {
    state = loadInitial();
    initialized = true;
  }
}

function subscribe(listener: Listener) {
  ensureInit();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  ensureInit();
  return state;
}

function getServerSnapshot() {
  return state;
}

function toggleId(id: string) {
  ensureInit();
  const next = new Set(state);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next)));
  } catch {
    // ignore
  }
  listeners.forEach((l) => l());
}

interface ProgressContextValue {
  done: Set<string>;
  toggle: (id: string) => void;
  isDone: (id: string) => boolean;
  count: (ids: string[]) => number;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const done = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isDone = useCallback((id: string) => done.has(id), [done]);
  const count = useCallback((ids: string[]) => ids.filter((id) => done.has(id)).length, [done]);

  return (
    <ProgressContext.Provider value={{ done, toggle: toggleId, isDone, count }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
