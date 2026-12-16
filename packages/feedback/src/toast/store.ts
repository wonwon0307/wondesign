import type { InternalOptions, ToastRecord } from "./types";

let toasts: ToastRecord[] = [];
const empty: ToastRecord[] = [];
const listeners = new Set<() => void>();
let counter = 0;

function notify(): void {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): ToastRecord[] {
  return toasts;
}

export function getServerSnapshot(): ToastRecord[] {
  return empty;
}

function dismissToast(id: number): void {
  toasts = toasts.map((toast) =>
    toast.id === id ? { ...toast, isOpen: false } : toast,
  );
  notify();
}

function deleteToast(id: number): void {
  toasts = toasts.filter((toast) => toast.id !== id);
  notify();
}

export function addToast<T extends InternalOptions>(
  message: string,
  options?: T,
): void {
  if (globalThis.window === undefined || typeof document === "undefined") {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign Feedback] A Toast cannot be shown in a non-browser environment. Ignoring toast...",
      );
    }
    return;
  }

  const { duration = 5000, type = "default", ...rest } = options ?? {};

  if (duration < 0) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign Feedback] The duration for a Toast must be 0 (infinite) or greater. Ignoring toast...",
      );
    }
    return;
  }

  const newToast = {
    ...rest,
    id: counter++,
    type,
    isOpen: true,
    message,
    duration,
    dismiss: () => dismissToast(newToast.id),
    remove: () => deleteToast(newToast.id),
  };

  toasts = [...toasts, newToast];
  notify();
}

export function clearToasts(): void {
  toasts = [];
  notify();
}
