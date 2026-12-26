import { useSyncExternalStore } from "react";

type Toast = { id: number; message: string } | null;

let toast: Toast = null;
let timer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

export function showToast(message: string) {
  clearTimeout(timer);
  toast = { id: (toast?.id ?? 0) + 1, message };
  emit();
  timer = setTimeout(() => {
    toast = null;
    emit();
  }, 3500);
}

export function useToast(): Toast {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => toast,
    () => null,
  );
}
