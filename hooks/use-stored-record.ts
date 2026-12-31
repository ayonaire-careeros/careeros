"use client";

import { useCallback, useSyncExternalStore } from "react";

const EVENT = "cav-stored-record";
const EMPTY: Record<string, true> = {};
const cache = new Map<string, { raw: string; value: Record<string, true> }>();

function read(key: string): Record<string, true> {
  let raw = "";
  try {
    raw = window.localStorage.getItem(key) ?? "";
  } catch {
    return EMPTY;
  }
  if (!raw) return EMPTY;
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value;
  let value: Record<string, true> = EMPTY;
  try {
    value = JSON.parse(raw) as Record<string, true>;
  } catch {
    value = EMPTY;
  }
  cache.set(key, { raw, value });
  return value;
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// A set of ids kept in localStorage (saved roles, followed companies)
export function useStoredRecord(key: string) {
  const record = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => EMPTY,
  );
  const toggle = useCallback(
    (id: string, on?: boolean) => {
      const next = { ...read(key) };
      const want = on ?? !next[id];
      if (want) next[id] = true;
      else delete next[id];
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // storage unavailable: keep the in-memory view only
      }
      window.dispatchEvent(new Event(EVENT));
    },
    [key],
  );
  return [record, toggle] as const;
}
