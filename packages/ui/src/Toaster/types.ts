import type {
  BaseToastItem,
  BaseToastOptions,
} from "@wondesign/feedback/toast";

export interface ToastAction {
  label: string;
  appearance?: "primary" | "muted";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export interface ToastOptions extends BaseToastOptions {
  action?: ToastAction;
}

export interface ToastItem extends BaseToastItem {
  action?: ToastAction;
}
