import type { ConfirmComponentProps } from "@wondesign/alert";
import { AlertProvider } from "@wondesign/headless/Alert";
import { AppIcon } from "@wondesign/icons";

import { AlertBackdrop } from "./Backdrop";
import { AlertClose } from "./Close";
import { AlertContent } from "./Content";
import { AlertMessage } from "./Message";
import { AlertTitle } from "./Title";
import { RemoveControl } from "./RemoveControl";
import { styles } from "./styles.css";
import type { ConfirmItem } from "./types";

export function Confirm({
  confirm,
}: Readonly<ConfirmComponentProps<ConfirmItem>>) {
  const centralize = confirm.centralize ?? false;
  const variant = confirm.variant ?? "secondary";

  const handleConfirm = () => {
    confirm.dismiss(true);
  };

  return (
    <AlertProvider isOpen={confirm.isOpen} onOpenChange={confirm.dismiss}>
      <AlertBackdrop />
      <AlertContent centralize={centralize}>
        <div className={styles.header({ centralize })}>
          {confirm.icon && (
            <AppIcon
              icon={confirm.icon}
              size={24}
              className={styles.icon({
                variant,
              })}
            />
          )}
          <AlertTitle size="smaller">{confirm.title}</AlertTitle>
        </div>
        <AlertMessage size="small" className={styles.description}>
          {confirm.message}
        </AlertMessage>
        <div className={styles.buttons({ centralize })}>
          <AlertClose
            variant="secondary"
            outlined
            stretch={centralize}
            size="small"
          >
            {confirm.cancelLabel}
          </AlertClose>
          <AlertClose
            variant={variant}
            stretch={centralize}
            onClick={handleConfirm}
            size="small"
          >
            {confirm.confirmLabel}
          </AlertClose>
        </div>
      </AlertContent>
      <RemoveControl remove={confirm.remove} />
    </AlertProvider>
  );
}
