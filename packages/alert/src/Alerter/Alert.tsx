import {
  AlertProvider,
  AlertBackdrop,
  AlertContent,
  AlertTitle,
  AlertMessage,
  AlertClose,
} from "@wondesign/headless/Alert";

import { RemoveControl } from "./RemoveControl";
import { styles } from "./styles.css";
import type { AlertComponentProps } from "./types";

export function DefaultAlert({ alert }: Readonly<AlertComponentProps>) {
  return (
    <AlertProvider isOpen={alert.isOpen} onOpenChange={alert.dismiss}>
      <AlertBackdrop className={styles.backdrop} />
      <AlertContent className={styles.main}>
        <AlertTitle className={styles.title}>{alert.title}</AlertTitle>
        <AlertMessage className={styles.message}>{alert.message}</AlertMessage>
        <div className={styles.buttons}>
          <AlertClose>{alert.closeLabel}</AlertClose>
        </div>
      </AlertContent>
      <RemoveControl remove={alert.remove} />
    </AlertProvider>
  );
}
