import type { ConfirmComponentProps } from "@wondesign/feedback/alert";
import { AlertProvider } from "@wondesign/headless/Alert";
import { AppIcon } from "@wondesign/icons";

import { AlertBackdrop } from "@/Alert/Backdrop";
import { AlertClose } from "@/Alert/Close";
import { AlertContent } from "@/Alert/Content";
import { AlertMessage } from "@/Alert/Message";
import { AlertTitle } from "@/Alert/Title";
import { RemoveControl } from "./RemoveControl";
import { styles } from "./styles.css";
import type { ConfirmItem } from "./types";

export function Confirm({
  confirm,
}: Readonly<ConfirmComponentProps<ConfirmItem>>) {
  const centralize = confirm.centralize ?? false;
  const variant = confirm.variant ?? "primary";

  const handleConfirm = () => {
    confirm.dismiss(true);
  };

  return (
    <AlertProvider isOpen={confirm.isOpen} onOpenChange={confirm.dismiss}>
      <AlertBackdrop />
      <AlertContent centralize={centralize} className={styles.content}>
        <div className={styles.header({ centralize })}>
          {confirm.icon && (
            <AppIcon
              icon={confirm.icon}
              size={24}
              className={styles.icon({ variant })}
            />
          )}
          <AlertTitle>{confirm.title}</AlertTitle>
        </div>
        <AlertMessage className={styles.description}>
          {confirm.message}
        </AlertMessage>
        <div className={styles.buttons({ centralize })}>
          <AlertClose
            variant="muted"
            size="small"
            outlined
            stretch={centralize}
          >
            {confirm.cancelLabel}
          </AlertClose>
          <AlertClose
            variant={variant}
            size="small"
            stretch={centralize}
            onClick={handleConfirm}
          >
            {confirm.confirmLabel}
          </AlertClose>
        </div>
      </AlertContent>
      <RemoveControl remove={confirm.remove} />
    </AlertProvider>
  );
}
