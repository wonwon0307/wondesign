import type {
  BaseToastItem,
  BaseToastOptions,
} from "@wondesign/feedback/toast";

import { type ButtonVariant } from "@/Button/Button";

export interface ToastAction {
  label: string;
  variant?: ButtonVariant;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export interface ToastOptions extends BaseToastOptions {
  action?: ToastAction;
}

export interface ToastItem extends BaseToastItem {
  action?: ToastAction;
}
