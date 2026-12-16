import type { AlertRecord, AlertType } from "./types";

let alerts: AlertRecord[] = [];
const resolvers = new Map<number, (result?: unknown) => void>();
const listeners = new Set<() => void>();
let counter = 0;

function resolve(
  type: AlertType,
  resolver: (result?: unknown) => void,
  result?: unknown,
): void {
  if (type === "alert") {
    resolver();
  } else if (type === "confirm") {
    resolver(result ?? false);
  } else {
    resolver(result ?? null);
  }
}

function dismissItem(id: number, type: AlertType, result?: unknown): void {
  const resolver = resolvers.get(id);

  if (!resolver) return;

  resolve(type, resolver, result);
  resolvers.delete(id);

  alerts = alerts.map((alert) =>
    alert.id === id ? { ...alert, isOpen: false } : alert,
  );
  notify();
}

function removeItem(id: number, type: AlertType, result?: unknown): void {
  const resolver = resolvers.get(id);

  if (resolver) {
    resolve(type, resolver, result);
    resolvers.delete(id);
  }

  alerts = alerts.filter((alert) => alert.id !== id);
  notify();
}

export function addItem<T extends object>(
  type: AlertType,
  title: string,
  message: string,
  resolver: (value: unknown) => void,
  options?: T,
): void {
  if (globalThis.window === undefined || typeof document === "undefined") {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign Feedback] Alert cannot be shown in a non-browser environment. Ignoring alert...",
      );
    }

    resolve(type, resolver);
    return;
  }

  const newAlert: AlertRecord = {
    ...options,
    type,
    id: counter++,
    isOpen: true,
    title,
    message,
    dismiss: (result?: unknown) => dismissItem(newAlert.id, type, result),
    remove: (result?: unknown) => removeItem(newAlert.id, type, result),
  };

  alerts = [...alerts, newAlert];
  resolvers.set(newAlert.id, resolver);
  notify();
}

export function clearAlerts(): void {
  alerts.forEach((alert) => {
    const resolver = resolvers.get(alert.id);
    if (resolver) {
      resolve(alert.type, resolver);
    }
  });
  resolvers.clear();
  alerts = [];
  notify();
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): AlertRecord | null {
  return alerts[0] ?? null;
}

export function getServerSnapshot(): AlertRecord | null {
  return null;
}
