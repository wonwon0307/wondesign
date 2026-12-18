import { useEffect } from "react";
import type { ToastComponentProps, ToastType } from "@wondesign/feedback/toast";
import { useToast } from "@wondesign/headless/Toast";
import { AppIcon, type IconName } from "@wondesign/icons";

import { ToastClose } from "@/Toast/Close";
import { ToastDescription } from "@/Toast/Description";
import { ToastMessage } from "@/Toast/Message";
import { ToastRoot } from "@/Toast/Root";
import { styles } from "./styles.css";
import type { ToastItem } from "./types";

export function Toast({ toast }: Readonly<ToastComponentProps<ToastItem>>) {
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
      className={styles.toast({ type: toast.type, animate })}
    >
      <AppIcon icon={getIconName(toast.type)} size={24} />
      <div className={styles.main}>
        <ToastMessage size="small" tone={tone()}>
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
          appearance={toast.action.appearance ?? "primary"}
          onClick={toast.action.onClick}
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
