import { useEffect } from "react";
import type { ToastComponentProps, ToastType } from "@wondesign/feedback/toast";
import { useToast } from "@wondesign/headless/Toast";
import { AppIcon, type IconName } from "@wondesign/icons";

import { ToastClose } from "./Close";
import { ToastDescription } from "./Description";
import { ToastMessage } from "./Message";
import { ToastRoot } from "./Root";
import { styles } from "./styles.css";
import type { ToastItem } from "./types";

export function Toast({ toast }: Readonly<ToastComponentProps<ToastItem>>) {
  return (
    <ToastRoot
      duration={toast.duration}
      isOpen={toast.isOpen}
      onOpenChange={toast.dismiss}
      keepMounted
      className={styles.defaultToast({ type: toast.type })}
    >
      <AppIcon icon={getIconName(toast.type)} size={24} />
      <div className={styles.main}>
        <ToastMessage level={3} size="small" maxNumLines={1}>
          {toast.message}
        </ToastMessage>
        {toast.description && (
          <ToastDescription size="small" tone="muted">
            {toast.description}
          </ToastDescription>
        )}
      </div>
      {toast.action && (
        <ToastClose
          variant={toast.action.variant ?? "secondary"}
          onClick={toast.action.onClick}
          size="small"
          outlined
        >
          {toast.action.label}
        </ToastClose>
      )}
      <RemoveControl remove={toast.remove} />
    </ToastRoot>
  );
}

function RemoveControl({ remove }: { remove: () => void }) {
  const { status } = useToast();

  useEffect(() => {
    if (status === "closed") {
      remove();
    }
  }, [status, remove]);

  return null;
}

function getIconName(type: ToastType): IconName {
  switch (type) {
    case "success":
      return "check-circle";
    case "error":
      return "error-circle";
    case "info":
      return "info";
    case "warning":
      return "warning";
    default:
      return "bell";
  }
}
