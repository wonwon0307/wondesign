import { Button } from "@wondesign/buttons/Button";
import { AlertClose } from "@wondesign/headless/Alert";

import type { AlertObject, ConfirmItem } from "./types";

export function Close({
  alert,
  centralize,
  closeLabel,
  cancelLabel,
}: Readonly<{
  alert: AlertObject;
  centralize: boolean;
  closeLabel: string;
  cancelLabel: string;
}>) {
  if (alert.type === "alert") {
    return (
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
    );
  }

  return (
    <AlertClose asChild>
      <Button variant="secondary" outlined stretch={centralize} size="small">
        {alert.cancelLabel ?? cancelLabel}
      </Button>
    </AlertClose>
  );
}

export function Confirm({
  alert,
  dismiss,
  centralize,
  confirmLabel,
}: Readonly<{
  alert: ConfirmItem;
  dismiss: (result?: boolean) => void;
  centralize: boolean;
  confirmLabel: string;
}>) {
  const confirm = () => dismiss(true);

  return (
    <AlertClose asChild onClick={confirm}>
      <Button
        variant={alert.variant ?? "primary"}
        stretch={centralize}
        size="small"
      >
        {alert.confirmLabel ?? confirmLabel}
      </Button>
    </AlertClose>
  );
}
