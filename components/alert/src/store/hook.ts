import { useSyncExternalStore } from "react";

import {
  clearAlerts,
  dismissAlert,
  removeAlert,
  subscribe,
  getSnapshot,
  getServerSnapshot,
} from "./store";
import type { BaseAlertItem } from "./types";

export interface UseAlertStoreResult<T extends BaseAlertItem> {
  alert: T | null;
  dismissAlert: (id: number, result?: boolean) => void;
  removeAlert: (id: number, result?: boolean) => void;
  clearAlerts: () => void;
}

export function useAlertStore<
  T extends BaseAlertItem,
>(): UseAlertStoreResult<T> {
  const alert = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  ) as T | null;

  return { alert, dismissAlert, removeAlert, clearAlerts };
}
