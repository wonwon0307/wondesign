import { useSyncExternalStore } from "react";

import {
  clearToasts,
  deleteToast,
  dismissToast,
  getServerSnapshot,
  getSnapshot,
  subscribe,
} from "./store";
import type { BaseToastItem } from "./types";

export interface UseToastStoreResult<T extends BaseToastItem> {
  toasts: T[];
  deleteToast: (id: number) => void;
  clearToasts: () => void;
  dismissToast: (id: number) => void;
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
    deleteToast,
    clearToasts,
    dismissToast,
  };
}
