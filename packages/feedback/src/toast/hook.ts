import { useSyncExternalStore } from "react";

import { getServerSnapshot, getSnapshot, subscribe } from "./store";
import type { BaseToastItem, ToastPosition } from "./types";

export interface UseToastStoreOptions {
  defaultPosition?: ToastPosition;
  maxPerPosition?: number;
}

const positions = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
] as ToastPosition[];

export function useToastStore<T extends BaseToastItem = BaseToastItem>({
  defaultPosition = "top-right",
  maxPerPosition = 5,
}: UseToastStoreOptions = {}): Record<ToastPosition, T[]> {
  const toasts = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const grouped: Record<ToastPosition, T[]> = {
    "top-left": [],
    "top-center": [],
    "top-right": [],
    "bottom-left": [],
    "bottom-center": [],
    "bottom-right": [],
  };

  if (maxPerPosition <= 0) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign Feedback] maxPerPosition must be greater than 0. No toasts will be shown.",
      );
    }

    return grouped;
  }

  for (const toast of toasts) {
    const position = toast.position ?? defaultPosition;
    grouped[position].push({ ...toast, position } as T);
  }

  // slice to max per position
  for (const position of positions) {
    grouped[position] = grouped[position].slice(0, maxPerPosition);
  }

  return grouped;
}
