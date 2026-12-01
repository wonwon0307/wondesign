import { useCallback, useSyncExternalStore } from "react";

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
  dismiss: (result?: boolean) => void;
  remove: (result?: boolean) => void;
  clearAll: () => void;
}

export function useAlertStore<
  T extends BaseAlertItem,
>(): UseAlertStoreResult<T> {
  const alert = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  ) as T | null;

  const dismiss = useCallback(
    (result?: boolean) => {
      if (!alert) return;
      dismissAlert(alert.id, result ?? false);
    },
    [alert],
  );

  const remove = useCallback(
    (result?: boolean) => {
      if (!alert) return;
      removeAlert(alert.id, result ?? false);
    },
    [alert],
  );

  const clearAll = useCallback(() => {
    clearAlerts();
  }, []);

  return { alert, dismiss, remove, clearAll };
}
