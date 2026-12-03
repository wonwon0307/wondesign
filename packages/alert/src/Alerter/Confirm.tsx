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
import type { ConfirmComponentProps } from "./types";

export function DefaultConfirm({ confirm }: Readonly<ConfirmComponentProps>) {
  const handleConfirm = () => {
    confirm.dismiss(true);
  };

  return (
    <AlertProvider isOpen={confirm.isOpen} onOpenChange={confirm.dismiss}>
      <AlertBackdrop className={styles.backdrop} />
      <AlertContent className={styles.main}>
        <AlertTitle className={styles.title}>{confirm.title}</AlertTitle>
        <AlertMessage className={styles.message}>
          {confirm.message}
        </AlertMessage>
        <div className={styles.buttons}>
          <AlertClose>{confirm.cancelLabel}</AlertClose>
          <AlertClose onClick={handleConfirm}>
            {confirm.confirmLabel}
          </AlertClose>
        </div>
      </AlertContent>
      <RemoveControl remove={confirm.remove} />
    </AlertProvider>
  );
}
