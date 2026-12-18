import { useEffect } from "react";
import {
  clearAlerts,
  useAlertStore,
  type AlertComponentProps,
  type ConfirmComponentProps,
} from "@wondesign/feedback/alert";

import { Alert } from "./Alert";
import { Confirm } from "./Confirm";
import type { AlertItem, ConfirmItem } from "./types";

export interface AlerterProps {
  AlertComponent?: React.ComponentType<AlertComponentProps<AlertItem>>;
  ConfirmComponent?: React.ComponentType<ConfirmComponentProps<ConfirmItem>>;
  closeLabel?: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

let mountedAlerters = 0;

export function Alerter({
  AlertComponent = Alert,
  ConfirmComponent = Confirm,
  closeLabel = "Close",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
}: Readonly<AlerterProps>) {
  const item = useAlertStore();

  useEffect(() => {
    mountedAlerters++;

    if (mountedAlerters > 1 && process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign UI] More than one Alerter mounted. This may lead to unexpected behavior.",
      );
    }

    return () => {
      clearAlerts();
      mountedAlerters--;
    };
  }, []);

  if (!item) return null;

  if (item.type === "alert") {
    const alert = {
      ...item,
      closeLabel: item.closeLabel ?? closeLabel,
    };

    return <AlertComponent key={item.id} alert={alert} />;
  }

  if (item.type === "confirm") {
    const confirm = {
      ...item,
      confirmLabel: item.confirmLabel ?? confirmLabel,
      cancelLabel: item.cancelLabel ?? cancelLabel,
    };
    return <ConfirmComponent key={item.id} confirm={confirm} />;
  }
}
