import { useSyncExternalStore } from "react";

import {
  clearToasts,
  getServerSnapshot,
  getSnapshot,
  subscribe,
} from "./store";
import type { BaseToastItem } from "./types";

export interface UseToastStoreResult<T extends BaseToastItem> {
  toasts: T[];
  clearToasts: () => void;
}

export function useToastStore<
  T extends BaseToastItem,
>(): UseToastStoreResult<T> {
  const toasts = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  ) as T[];

  return {
    toasts,
    clearToasts,
  };
}
