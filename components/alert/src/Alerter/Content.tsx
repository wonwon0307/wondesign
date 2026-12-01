import { useEffect } from "react";
import { AlertContent, useAlert } from "@wondesign/headless/Alert";

import { styles } from "./styles.css";

interface Props {
  children: React.ReactNode;
  remove: () => void;
  centralize?: boolean;
}

export function Content({
  children,
  remove,
  centralize = false,
}: Readonly<Props>) {
  const { status } = useAlert();

  useEffect(() => {
    if (status === "closed") {
      remove();
    }
  }, [status, remove]);

  return (
    <AlertContent className={styles.alert({ centralize })}>
      {children}
    </AlertContent>
  );
}
