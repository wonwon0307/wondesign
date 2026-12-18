export type ToastType = "info" | "success" | "warning" | "error" | "default";
export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface BaseToastOptions {
  duration?: number;
  position?: ToastPosition;
  description?: string;
}

export interface InternalOptions extends BaseToastOptions {
  type?: ToastType;
}

export interface ToastRecord {
  id: number;
  type: ToastType;
  isOpen: boolean;
  message: string;
  duration: number;
  position?: ToastPosition;
  description?: string;
  dismiss: () => void;
  remove: () => void;
}

export interface BaseToastItem {
  id: number;
  type: ToastType;
  isOpen: boolean;
  message: string;
  duration: number;
  position: ToastPosition;
  description?: string;
  dismiss: () => void;
  remove: () => void;
}

export interface ToastComponentProps<T extends BaseToastItem = BaseToastItem> {
  toast: T;
}
