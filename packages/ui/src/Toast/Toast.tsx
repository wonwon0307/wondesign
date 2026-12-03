import { useEffect } from "react";
import {
  Toast as T,
  ToastClose,
  ToastMessage,
  ToastDescription,
  useToast,
} from "@wondesign/headless/Toast";
import type { ToastComponentProps } from "@wondesign/toast";

import { Description } from "@/Description/Description";
import { Heading } from "@/Heading/Heading";
import { ToastIcon } from "./ToastIcon";
import { styles } from "./styles.css";

export function Toast({ toast }: ToastComponentProps) {
  return (
    <T
      duration={toast.duration}
      isOpen={toast.isOpen}
      onOpenChange={toast.dismiss}
      keepMounted
    >
      <ToastIcon variant={toast.type} icon={toast.icon} />
      <div className={styles.main}>
        <ToastMessage asChild>
          <Heading level={3} size="smaller" maxNumLines={0}>
            {toast.message}
          </Heading>
        </ToastMessage>
        {toast.description && (
          <ToastDescription asChild>
            <Description size="small" className={styles.description}>
              {toast.description}
            </Description>
          </ToastDescription>
        )}
      </div>
      {toast.action && <ToastClose asChild>{toast.action}</ToastClose>}
      <RemoveControl remove={toast.remove} />
    </T>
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
