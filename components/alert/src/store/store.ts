import type { BaseAlertItem } from "./types";

let alerts: BaseAlertItem[] = [];
const resolvers = new Map<number, (value: boolean) => void>();
const listeners = new Set<() => void>();
let counter = 0;

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): BaseAlertItem | null {
  return alerts[0] ?? null;
}

export function getServerSnapshot(): BaseAlertItem | null {
  return null;
}

export function addAlert<T extends object>(
  title: string,
  message: string,
  options?: T,
): Promise<boolean> {
  if (globalThis.window === undefined || typeof document === "undefined") {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign Alert] Alert cannot be shown in a non-browser environment. Ignoring alert...",
      );
    }

    return Promise.resolve(false);
  }

  const newAlert = {
    ...options,
    id: counter++,
    isOpen: true,
    title,
    message,
  };

  alerts = [...alerts, newAlert];

  return new Promise((resolve) => {
    resolvers.set(newAlert.id, resolve);
    notify();
  });
}

export function dismissAlert(id: number, result?: boolean): void {
  const resolver = resolvers.get(id);

  if (!resolver) return;

  resolver(result ?? false);
  resolvers.delete(id);
  alerts = alerts.map((alert) =>
    alert.id === id ? { ...alert, isOpen: false } : alert,
  );
  notify();
}

export function removeAlert(id: number, result?: boolean): void {
  const resolver = resolvers.get(id);

  if (resolver) {
    resolver(result ?? false);
    resolvers.delete(id);
  }

  alerts = alerts.filter((alert) => alert.id !== id);
  notify();
}

export function clearAlerts(): void {
  resolvers.forEach((resolver) => resolver(false));
  resolvers.clear();
  alerts = [];
  notify();
}
