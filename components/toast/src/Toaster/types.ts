import type { BaseToastItem, BaseToastOptions } from "@/store/types";

export type ToastType = "info" | "success" | "warning" | "error" | "default";
export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface ToastOptions extends BaseToastOptions {
  position?: ToastPosition;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export interface InternalOptions extends ToastOptions {
  type: ToastType;
}

export interface ToastItem extends BaseToastItem {
  type: ToastType;
  position: ToastPosition;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export interface ToastComponentProps {
  toast: ToastItem;
}
