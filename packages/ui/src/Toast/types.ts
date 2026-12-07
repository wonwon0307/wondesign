import type {
  ToastItem as Item,
  ToastOptions as Options,
} from "@wondesign/toast";

import { type ButtonVariant } from "@/Button/Button";

export interface ToastAction {
  label: string;
  variant?: ButtonVariant;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export interface ToastOptions extends Options {
  action?: ToastAction;
}

export interface ToastItem extends Item {
  action?: ToastAction;
}
