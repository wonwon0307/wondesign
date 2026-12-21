import type { BaseAlertItem, BaseConfirmItem } from "@wondesign/feedback/alert";
import type { IconName } from "@wondesign/icons";

import type { ButtonVariant } from "@/Button/Button";

export interface AlertOptions {
  icon?: IconName;
  centralize?: boolean;
  variant?: Exclude<ButtonVariant, "muted">;
  closeLabel?: string;
}

export interface AlertItem extends Omit<BaseAlertItem, "closeLabel"> {
  closeLabel: string; // make it required
  icon?: IconName;
  centralize?: boolean;
  variant?: Exclude<ButtonVariant, "muted">;
}

export interface ConfirmOptions {
  icon?: IconName;
  centralize?: boolean;
  variant?: Exclude<ButtonVariant, "muted">;
  confirmLabel?: string;
  cancelLabel?: string;
}

export interface ConfirmItem extends Omit<
  BaseConfirmItem,
  "confirmLabel" | "cancelLabel"
> {
  confirmLabel: string; // make it required
  cancelLabel: string; // make it required
  icon?: IconName;
  centralize?: boolean;
  variant?: Exclude<ButtonVariant, "muted">;
}
