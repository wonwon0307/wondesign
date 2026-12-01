import { Button } from "@wondesign/buttons/Button";
import { AlertClose } from "@wondesign/headless/Alert";

import { styles } from "./styles.css";
import type { AlertObject } from "./types";

interface Props {
  alert: AlertObject;
  dismiss: (confirmed: boolean) => void;
  closeLabel: string;
  confirmLabel: string;
  cancelLabel: string;
}

export function Buttons({
  alert,
  dismiss,
  closeLabel,
  confirmLabel,
  cancelLabel,
}: Readonly<Props>) {
  const centralize = alert.centralize ?? false;

  if (alert.type === "alert") {
    return (
      <div className={styles.buttons({ centralize })}>
        <AlertClose asChild>
          <Button
            variant={alert.variant ?? "secondary"}
            outlined
            stretch={centralize}
            size="small"
          >
            {alert.closeLabel ?? closeLabel}
          </Button>
        </AlertClose>
      </div>
    );
  }

  const onConfirm = () => {
    dismiss(true);
  };

  return (
    <div className={styles.buttons({ centralize })}>
      <AlertClose asChild>
        <Button variant="secondary" outlined stretch={centralize} size="small">
          {alert.cancelLabel ?? cancelLabel}
        </Button>
      </AlertClose>
      <AlertClose asChild onClick={onConfirm}>
        <Button variant={alert.variant} stretch={centralize} size="small">
          {alert.confirmLabel ?? confirmLabel}
        </Button>
      </AlertClose>
    </div>
  );
}
