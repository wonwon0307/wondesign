import { useEffect } from "react";
import {
  Toast,
  ToastClose,
  ToastMessage,
  ToastDescription,
  useToast,
} from "@wondesign/headless/Toast";
import { AppIcon, type IconName } from "@wondesign/icons";

import { styles } from "./styles.css";
import type { ToastComponentProps, ToastType } from "./types";

export function DefaultToast({ toast }: Readonly<ToastComponentProps>) {
  const slideDirection = toast.position.includes("bottom") ? "up" : "down";

  return (
    <Toast
      duration={toast.duration}
      isOpen={toast.isOpen}
      onOpenChange={toast.dismiss}
      keepMounted
      className={styles.toast({ slideDirection })}
    >
      <AppIcon icon={getIconName(toast.type)} size={24} />
      <div className={styles.textArea}>
        <ToastMessage className={styles.message}>{toast.message}</ToastMessage>
        {toast.description && (
          <ToastDescription className={styles.description}>
            {toast.description}
          </ToastDescription>
        )}
      </div>
      <ToastClose>
        <AppIcon icon="close" size={24} aria-label="Close" />
      </ToastClose>
      <RemoveControl remove={toast.remove} />
    </Toast>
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
