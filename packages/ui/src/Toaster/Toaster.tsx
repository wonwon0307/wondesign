import { useEffect } from "react";
import {
  clearToasts,
  useToastStore,
  type ToastComponentProps,
  type ToastPosition,
} from "@wondesign/feedback/toast";
import { ToastArea, type ToastAreaProps } from "@wondesign/headless/Toast";

import { Toast } from "./Toast";
import { styles } from "./styles.css";
import type { ToastItem } from "./types";

export interface ToasterProps extends Omit<
  ToastAreaProps,
  "children" | "asChild"
> {
  ToastComponent?: React.ComponentType<ToastComponentProps<ToastItem>>;
  defaultPosition?: ToastPosition;
  maxPerPosition?: number;
  closeLabel?: string;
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

export function Toaster({
  ToastComponent,
  defaultPosition = "bottom-right",
  maxPerPosition = 3,
  closeLabel = "Close",
  ...rest
}: Readonly<ToasterProps>) {
  const toasts = useToastStore<ToastItem>({ defaultPosition, maxPerPosition });

  useEffect(() => {
    mountedToasters++;

    if (mountedToasters > 1 && process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign UI] More than one Toaster mounted. This may lead to unexpected behavior.",
      );
    }

    return () => {
      clearToasts();
      mountedToasters--;
    };
  }, []);

  return (
    <ToastArea {...rest}>
      {positions.map((position) => (
        <div key={position} className={styles.group({ position })}>
          {toasts[position].map((toast) =>
            ToastComponent ? (
              <ToastComponent key={toast.id} toast={toast} />
            ) : (
              <Toast key={toast.id} toast={toast} closeLabel={closeLabel} />
            ),
          )}
        </div>
      ))}
    </ToastArea>
  );
}
