import { useEffect } from "react";
import {
  AlertProvider,
  AlertBackdrop,
  AlertMessage,
} from "@wondesign/headless/Alert";
import { Description } from "@wondesign/texts/Description";

import { useAlertStore } from "@/store/hook";
import { Buttons } from "./Buttons";
import { Content } from "./Content";
import { Header } from "./Header";
import { styles } from "./styles.css";
import type { AlertObject } from "./types";

export interface AlerterProps {
  closeLabel?: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

let mountedAlerters = 0;

export function Alerter({
  closeLabel = "Close",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
}: Readonly<AlerterProps>) {
  const { alert, dismissAlert, removeAlert, clearAlerts } =
    useAlertStore<AlertObject>();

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

  const onOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      dismissAlert(alert.id, false);
    }
  };

  const remove = () => {
    removeAlert(alert.id);
  };

  const dismiss = (confirmed: boolean) => {
    dismissAlert(alert.id, confirmed);
  };

  return (
    <AlertProvider
      key={alert.id}
      isOpen={alert.isOpen}
      onOpenChange={onOpenChange}
    >
      <AlertBackdrop className={styles.backdrop} />
      <Content remove={remove} centralize={alert.centralize}>
        <Header alert={alert} />
        <AlertMessage asChild className={styles.description}>
          <Description size="small">{alert.message}</Description>
        </AlertMessage>
        <Buttons
          alert={alert}
          dismiss={dismiss}
          closeLabel={closeLabel}
          confirmLabel={confirmLabel}
          cancelLabel={cancelLabel}
        />
      </Content>
    </AlertProvider>
  );
}
