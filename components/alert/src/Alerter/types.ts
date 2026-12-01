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

// alert object from store
export type AlertObject = BaseAlertItem &
  (
    | ({
        type: "alert";
      } & AlertOptions)
    | ({
        type: "confirm";
      } & ConfirmOptions)
  );
