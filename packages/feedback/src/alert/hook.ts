import { useSyncExternalStore } from "react";

import { subscribe, getSnapshot, getServerSnapshot } from "./store";
import type { BaseItem } from "./types";

export function useAlertStore<T extends BaseItem = BaseItem>(): T | null {
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  ) as T | null;
}
