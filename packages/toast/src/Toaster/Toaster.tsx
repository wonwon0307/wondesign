import { useEffect, useMemo } from "react";
import { ToastArea, type ToastAreaProps } from "@wondesign/headless/Toast";

import { useToastStore } from "@/store/hook";
import { DefaultToast } from "./Toast";
import { styles } from "./styles.css";
import type { ToastComponentProps, ToastItem, ToastPosition } from "./types";

export interface ToasterProps<T extends ToastItem = ToastItem> extends Omit<
  ToastAreaProps,
  "children" | "asChild"
> {
  children?: React.ReactNode;
  ToastComponent?: React.ComponentType<ToastComponentProps<T>>;
  defaultPosition?: ToastPosition;
  maxPerPosition?: number;
}

let mountedToasters = 0;

const positions = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
] as ToastPosition[];

export function Toaster<T extends ToastItem>({
  children,
  ToastComponent = DefaultToast,
  defaultPosition = "top-right",
  maxPerPosition = 5,
  ...rest
}: Readonly<ToasterProps<T>>) {
  const { toasts, clearToasts } = useToastStore<T>();

  const perPosition: Record<ToastPosition, T[]> = useMemo(() => {
    const grouped: Record<ToastPosition, T[]> = {
      "top-left": [],
      "top-center": [],
      "top-right": [],
      "bottom-left": [],
      "bottom-center": [],
      "bottom-right": [],
    };
    for (const toast of toasts) {
      const position = toast.position ?? defaultPosition;
      grouped[position].push(toast);
    }
    // slice to max per position
    for (const position of positions) {
      grouped[position] = grouped[position].slice(0, maxPerPosition);
    }
    return grouped;
  }, [toasts, defaultPosition, maxPerPosition]);

  useEffect(() => {
    mountedToasters++;

    if (mountedToasters > 1 && process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign Toast] More than one Toaster mounted. This may lead to unexpected behavior.",
      );
    }

    return () => {
      clearToasts();
      mountedToasters--;
    };
  }, [clearToasts]);

  if (maxPerPosition <= 0) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign Toast] maxPerPosition must be greater than 0. No toasts will be shown.",
      );
    }

    return null;
  }

  if (children) return children;

  return (
    <ToastArea {...rest}>
      {positions.map((position) => (
        <div key={position} className={styles.group({ position })}>
          {perPosition[position].map((toast) => (
            <ToastComponent
              key={toast.id}
              toast={{
                ...toast,
                position: toast.position ?? defaultPosition,
              }}
            />
          ))}
        </div>
      ))}
    </ToastArea>
  );
}
