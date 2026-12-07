import { useSyncExternalStore } from "react";

import {
  clearAlerts,
  subscribe,
  getSnapshot,
  getServerSnapshot,
} from "./store";
import type { AlertRecord } from "./types";

export interface UseAlertStoreResult<T extends AlertRecord> {
  item: T | null;
  clearAlerts: () => void;
}

export function useAlertStore<T extends AlertRecord>(): UseAlertStoreResult<T> {
  const item = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  ) as T | null;

  return { item, clearAlerts };
}
