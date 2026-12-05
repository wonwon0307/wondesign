import type { AlertComponentProps } from "@wondesign/alert";
import { AlertProvider } from "@wondesign/headless/Alert";
import { AppIcon } from "@wondesign/icons";

import { AlertBackdrop } from "./Backdrop";
import { AlertClose } from "./Close";
import { AlertContent } from "./Content";
import { AlertMessage } from "./Message";
import { AlertTitle } from "./Title";
import { RemoveControl } from "./RemoveControl";
import { styles } from "./styles.css";
import type { AlertItem } from "./types";

export function Alert({ alert }: Readonly<AlertComponentProps<AlertItem>>) {
  const centralize = alert.centralize ?? false;
  const variant = alert.variant ?? "secondary";

  return (
    <AlertProvider isOpen={alert.isOpen} onOpenChange={alert.dismiss}>
      <AlertBackdrop />
      <AlertContent centralize={centralize}>
        <div className={styles.header({ centralize })}>
          {alert.icon && (
            <AppIcon
              icon={alert.icon}
              size={24}
              className={styles.icon({ variant })}
            />
          )}
          <AlertTitle size="smaller">{alert.title}</AlertTitle>
        </div>
        <AlertMessage size="small" className={styles.description}>
          {alert.message}
        </AlertMessage>
        <div className={styles.buttons({ centralize })}>
          <AlertClose
            variant={variant}
            outlined
            stretch={centralize}
            size="small"
          >
            {alert.closeLabel}
          </AlertClose>
        </div>
      </AlertContent>
      <RemoveControl remove={alert.remove} />
    </AlertProvider>
  );
}
