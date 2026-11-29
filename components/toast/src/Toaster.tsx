import { useEffect, useMemo } from "react";
import { ToastArea, type ToastAreaProps } from "@wondesign/headless/Toast";

import { useToastStore } from "./store/hook";
import { DefaultToast } from "./Toast";
import { styles } from "./styles.css";
import type { ToastComponentProps, ToastItem, ToastPosition } from "./types";

export interface ToasterProps extends Omit<
  ToastAreaProps,
  "children" | "asChild"
> {
  ToastComponent?: React.ComponentType<ToastComponentProps>;
  defaultPosition?: ToastPosition;
  maxToasts?: number;
}

const positions = [
  "top",
  "top-right",
  "bottom",
  "bottom-right",
] as ToastPosition[];

let mountedToasters = 0;

export function Toaster({
  ToastComponent = DefaultToast,
  defaultPosition = "top-right",
  maxToasts = 5,
  ...rest
}: Readonly<ToasterProps>) {
  const { toasts, clearToasts, deleteToast, dismissToast } =
    useToastStore<ToastItem>();

  const toastsByPosition = useMemo(() => {
    const grouped: Record<string, typeof toasts> = {};
    for (const toast of toasts) {
      const position = toast.position ?? defaultPosition;
      if (!grouped[position]) {
        grouped[position] = [];
      }
      grouped[position].push(toast);
    }
    return grouped;
  }, [toasts, defaultPosition]);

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

  if (maxToasts <= 0) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign Toast] maxToasts must be greater than 0. No toasts will be shown.",
      );
    }

    return null;
  }

  return (
    <ToastArea {...rest}>
      {positions.map((position) => (
        <div key={position} className={styles.group({ position })}>
          {(toastsByPosition[position] ?? [])
            .slice(0, maxToasts)
            .map((toast) => (
              <ToastComponent
                key={toast.id}
                toast={{
                  ...toast,
                  position: toast.position ?? defaultPosition,
                }}
                dismissToast={() => dismissToast(toast.id)}
                deleteToast={() => deleteToast(toast.id)}
              />
            ))}
        </div>
      ))}
    </ToastArea>
  );
}
