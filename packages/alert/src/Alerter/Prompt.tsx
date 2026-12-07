import { useState } from "react";
import {
  AlertProvider,
  AlertBackdrop,
  AlertContent,
  AlertTitle,
  AlertMessage,
  AlertClose,
} from "@wondesign/headless/Alert";

import { RemoveControl } from "./RemoveControl";
import { styles } from "./styles.css";
import type { PromptComponentProps } from "./types";

export function DefaultPrompt({ prompt }: Readonly<PromptComponentProps>) {
  const [value, setValue] = useState<string>(prompt.defaultValue ?? "");

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleConfirm();
  };

  const handleCancel = () => {
    prompt.dismiss(null);
  };

  const handleConfirm = () => {
    prompt.dismiss(value);
  };

  return (
    <AlertProvider isOpen={prompt.isOpen} onOpenChange={handleCancel}>
      <AlertBackdrop className={styles.backdrop} />
      <AlertContent className={styles.main} asChild>
        <form onSubmit={handleSubmit}>
          <AlertTitle className={styles.title}>{prompt.title}</AlertTitle>
          <AlertMessage className={styles.message}>
            {prompt.message}
          </AlertMessage>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={prompt.placeholder}
            aria-label={prompt.message}
          />
          <div className={styles.buttons}>
            <AlertClose>{prompt.cancelLabel}</AlertClose>
            <AlertClose onClick={handleConfirm}>
              {prompt.confirmLabel}
            </AlertClose>
          </div>
        </form>
      </AlertContent>
      <RemoveControl remove={prompt.remove} />
    </AlertProvider>
  );
}
