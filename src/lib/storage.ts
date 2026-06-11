import { useEffect, useState } from "react";
import type { Profile } from "./thai-data";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setValue(read(key, initial));
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore
    }
  }, [key, value, hydrated]);

  return [value, setValue] as const;
}

export function useSavedTips() {
  return useLocalState<string[]>("thaitips:saved", []);
}
export function useCompletedChallenges() {
  return useLocalState<string[]>("thaitips:challenges", []);
}
export function useChecklist() {
  return useLocalState<string[]>("thaitips:checklist", []);
}
export function useProfile() {
  return useLocalState<Profile | null>("thaitips:profile", null);
}
export function useSelectedCity() {
  return useLocalState<string | null>("thaitips:city", null);
}
export function useSelectedCountry() {
  return useLocalState<string>("thaitips:country", "thailand");
}
