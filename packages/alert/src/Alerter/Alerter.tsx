import { useEffect, useMemo } from "react";

import { useAlertStore } from "@/store/hook";
import { DefaultAlert } from "./Alert";
import { DefaultConfirm } from "./Confirm";
import { DefaultPrompt } from "./Prompt";
import type {
  AlertComponentProps,
  AlerterItem,
  ConfirmComponentProps,
  PromptComponentProps,
} from "./types";

export interface AlerterProps {
  AlertComponent?: React.ComponentType<AlertComponentProps>;
  ConfirmComponent?: React.ComponentType<ConfirmComponentProps>;
  PromptComponent?: React.ComponentType<PromptComponentProps>;
  closeLabel?: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

let mountedAlerters = 0;

export function Alerter({
  AlertComponent = DefaultAlert,
  ConfirmComponent = DefaultConfirm,
  PromptComponent = DefaultPrompt,
  closeLabel = "Close",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
}: Readonly<AlerterProps>) {
  const { item, clearAlerts } = useAlertStore<AlerterItem>();

  const alert: AlerterItem | null = useMemo(() => {
    if (!item) return null;

    if (item.type === "alert") {
      return {
        ...item,
        closeLabel: item.closeLabel ?? closeLabel,
      };
    }
    return {
      ...item,
      confirmLabel: item.confirmLabel ?? confirmLabel,
      cancelLabel: item.cancelLabel ?? cancelLabel,
    };
  }, [item, closeLabel, confirmLabel, cancelLabel]);

  useEffect(() => {
    mountedAlerters++;

    if (mountedAlerters > 1 && process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign Alert] More than one Alerter mounted. This may lead to unexpected behavior.",
      );
    }

    return () => {
      mountedAlerters--;
      clearAlerts();
    };
  }, [clearAlerts]);

  if (!alert) return null;

  if (alert.type === "alert") {
    return <AlertComponent key={alert.id} alert={alert} />;
  }

  if (alert.type === "confirm") {
    return <ConfirmComponent key={alert.id} confirm={alert} />;
  }

  return <PromptComponent key={alert.id} prompt={alert} />;
}
