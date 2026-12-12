import { useEffect, useState } from "react";

import { IconButton } from "@/IconButton/IconButton";
import { styles } from "./styles.css";

export interface CopyProps {
  code: string;
  floating?: boolean;
  timeout?: number;
  copyLabel?: string;
  copiedLabel?: string;
}

export function Copy({
  code,
  floating = false,
  timeout = 2000,
  copyLabel = "Copy code",
  copiedLabel = "Copied",
}: Readonly<CopyProps>) {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch (err) {
      console.error("[WonDesign UI] CodeBlock: Copy Failed", err);
      return;
    }

    setCopied(true);
  };

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), timeout);
      return () => clearTimeout(timer);
    }
  }, [copied, setCopied, timeout]);

  return (
    <IconButton
      icon={copied ? "check" : "copy-code"}
      appearance={floating ? "outlined" : "ghost"}
      isDisabled={copied}
      onClick={handleCopy}
      className={styles.copy({ floating })}
      aria-label={copied ? copiedLabel : copyLabel}
      data-state={copied ? "copied" : "idle"}
    />
  );
}
