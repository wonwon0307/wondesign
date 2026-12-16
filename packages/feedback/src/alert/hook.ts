import { useSyncExternalStore } from "react";

import { subscribe, getSnapshot, getServerSnapshot } from "./store";
import type { BaseItem } from "./types";

export interface UseAlertStoreOptions {
  closeLabel?: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

export function useAlertStore<T extends BaseItem = BaseItem>({
  closeLabel = "Close",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
}: UseAlertStoreOptions = {}): T | null {
  const alert = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!alert) return null;

  if (alert.type === "alert") {
    return {
      ...alert,
      closeLabel: alert.closeLabel ?? closeLabel,
    } as T;
  }

  return {
    ...alert,
    confirmLabel: alert.confirmLabel ?? confirmLabel,
    cancelLabel: alert.cancelLabel ?? cancelLabel,
  } as T;
}
