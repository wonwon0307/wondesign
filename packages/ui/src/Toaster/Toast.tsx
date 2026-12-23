import { useEffect } from "react";
import type { ToastType } from "@wondesign/feedback/toast";
import { useToast } from "@wondesign/headless/Toast";
import { AppIcon, type IconName } from "@wondesign/icons";

import { IconButton } from "@/IconButton/IconButton";
import { ToastClose } from "@/Toast/Close";
import { ToastDescription } from "@/Toast/Description";
import { ToastMessage } from "@/Toast/Message";
import { ToastRoot } from "@/Toast/Root";
import { styles } from "./styles.css";
import type { ToastItem } from "./types";

interface Props {
  toast: ToastItem;
  closeLabel?: string;
}

export function Toast({ toast, closeLabel = "Close" }: Readonly<Props>) {
  const animate = toast.position.includes("top") ? "slideDown" : "slideUp";
  const tone = () => {
    if (toast.type === "info") return "default";
    if (toast.type === "default") return "primary";
    return toast.type;
  };

  return (
    <ToastRoot
      duration={toast.duration}
      isOpen={toast.isOpen}
      onOpenChange={toast.dismiss}
      keepMounted
      className={styles.toast({
        type: toast.type,
        animate,
        hasDescription: !!toast.description,
      })}
    >
      <AppIcon
        icon={getIconName(toast.type)}
        size={20}
        className={styles.icon}
      />
      <ToastMessage size="small" tone={tone()} className={styles.message}>
        {toast.message}
      </ToastMessage>
      {toast.description && (
        <ToastDescription className={styles.description}>
          {toast.description}
        </ToastDescription>
      )}
      {toast.action ? (
        <ToastClose
          appearance={toast.action.appearance}
          onClick={toast.action.onClick}
          className={styles.close}
        >
          {toast.action.label}
        </ToastClose>
      ) : (
        <ToastClose asChild className={styles.close}>
          <IconButton icon="close" appearance="ghost" aria-label={closeLabel} />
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
      return "check-fill";
    case "error":
      return "alert-fill";
    case "info":
      return "info";
    case "warning":
      return "warning-fill";
    default:
      return "bell";
  }
}
