import { useSyncExternalStore } from "react";

/**
 * Minimal external store persisted in localStorage.
 * The server (and first client render) always sees `initial`, which avoids hydration mismatches.
 */
export function createStore<T>(key: string, initial: T, isValid: (value: unknown) => boolean) {
  let state = initial;
  let loaded = false;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((listener) => listener());

  function read() {
    loaded = true;
    try {
      const raw = window.localStorage.getItem(key);
      const parsed: unknown = raw ? JSON.parse(raw) : null;
      state = isValid(parsed) ? (parsed as T) : initial;
    } catch {
      state = initial;
    }
  }

  function get(): T {
    if (!loaded && typeof window !== "undefined") read();
    return state;
  }

  function set(next: T) {
    loaded = true;
    state = next;
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Storage can be full or blocked; the in-memory state still works.
    }
    emit();
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (event: StorageEvent) => {
      if (event.key === key) {
        read();
        listener();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  }

  function useStore(): T {
    return useSyncExternalStore(subscribe, get, () => initial);
  }

  return { get, set, useStore };
}

const noopSubscribe = () => () => {};

/** False during server rendering and hydration, true afterwards. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
