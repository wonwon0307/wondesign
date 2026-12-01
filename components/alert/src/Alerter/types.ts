import type { IconName } from "@wondesign/icons";

import type { BaseAlertItem } from "@/store/types";

// API options
export interface AlertOptions {
  icon?: IconName;
  centralize?: boolean;
  variant?: "primary" | "secondary" | "destructive";
  closeLabel?: string;
}

export interface ConfirmOptions {
  icon?: IconName;
  centralize?: boolean;
  variant?: "primary" | "secondary" | "destructive";
  confirmLabel?: string;
  cancelLabel?: string;
}

export interface AlertItem extends BaseAlertItem, AlertOptions {
  type: "alert";
}

export interface ConfirmItem extends BaseAlertItem, ConfirmOptions {
  type: "confirm";
}

// alert object from store
export type AlertObject = AlertItem | ConfirmItem;
