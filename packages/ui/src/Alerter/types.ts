import type {
  AlertItem as AItem,
  ConfirmItem as CItem,
} from "@wondesign/alert";
import type { IconName } from "@wondesign/icons";

import type { ButtonVariant } from "@/Button/Button";

export interface AlertOptions {
  icon?: IconName;
  centralize?: boolean;
  variant?: ButtonVariant;
  closeLabel?: string;
}

export interface AlertItem extends AItem {
  icon?: IconName;
  centralize?: boolean;
  variant?: ButtonVariant;
}

export interface ConfirmOptions {
  icon?: IconName;
  centralize?: boolean;
  variant?: ButtonVariant;
  confirmLabel?: string;
  cancelLabel?: string;
}

export interface ConfirmItem extends CItem {
  icon?: IconName;
  centralize?: boolean;
  variant?: ButtonVariant;
}
