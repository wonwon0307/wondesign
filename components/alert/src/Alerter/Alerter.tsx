import { useEffect } from "react";
import {
  AlertProvider,
  AlertBackdrop,
  AlertTitle,
  AlertMessage,
} from "@wondesign/headless/Alert";
import { AppIcon } from "@wondesign/icons";
import { Description } from "@wondesign/texts/Description";
import { Heading } from "@wondesign/texts/Heading";

import { useAlertStore } from "@/store/hook";
import { Close, Confirm } from "./Buttons";
import { Content } from "./Content";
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
  const { alert, dismiss, remove, clearAll } = useAlertStore<AlertObject>();

  useEffect(() => {
    mountedAlerters++;

    if (mountedAlerters > 1 && process.env.NODE_ENV !== "production") {
      console.warn(
        "[WonDesign Alert] More than one Alerter mounted. This may lead to unexpected behavior.",
      );
    }

    return () => {
      mountedAlerters--;
      clearAll();
    };
  }, [clearAll]);

  if (!alert) return null;

  const centralize = alert.centralize ?? false;

  return (
    <AlertProvider key={alert.id} isOpen={alert.isOpen} onOpenChange={dismiss}>
      <AlertBackdrop className={styles.backdrop} />
      <Content remove={remove} centralize={alert.centralize}>
        <div className={styles.header({ centralize })}>
          {alert.icon && (
            <AppIcon
              icon={alert.icon}
              size={24}
              className={styles.icon({ variant: alert.variant ?? "secondary" })}
            />
          )}
          <AlertTitle asChild>
            <Heading level={3} size="smaller">
              {alert.title}
            </Heading>
          </AlertTitle>
        </div>
        <AlertMessage asChild className={styles.description}>
          <Description size="small">{alert.message}</Description>
        </AlertMessage>
        <div className={styles.buttons({ centralize })}>
          <Close
            alert={alert}
            centralize={centralize}
            closeLabel={closeLabel}
            cancelLabel={cancelLabel}
          />
          {alert.type === "confirm" && (
            <Confirm
              alert={alert}
              dismiss={dismiss}
              centralize={centralize}
              confirmLabel={confirmLabel}
            />
          )}
        </div>
      </Content>
    </AlertProvider>
  );
}
