"use client";

import { Button } from "@wondesign/ui/Button";
import {
  clearToasts,
  toast,
  type ToastAction,
  type ToastOptions,
  type ToastType,
} from "@wondesign/ui/Toaster";

interface Props extends Omit<ToastOptions, "action"> {
  label: string;
  message: string;
  type?: ToastType;
  // shown as an action button
  action?: Omit<ToastAction, "onClick"> & {
    // shown as a toast when the action is pressed
    followUp?: { message: string; type?: ToastType };
    // shown as an error toast on the first press, which keeps the toast open
    failFirst?: string;
  };
  // shows this many toasts at once, numbered
  count?: number;
}

function showToast(type: ToastType, message: string, options?: ToastOptions) {
  const show = type === "default" ? toast : toast[type];
  show(message, options);
}

export function ClearToastsDemo() {
  return (
    <Button variant="secondary" size="small" onClick={() => clearToasts()}>
      Clear all
    </Button>
  );
}

export function ToastDemo({
  label,
  message,
  type = "default",
  action,
  count = 1,
  ...options
}: Readonly<Props>) {
  const show = (text: string) => {
    let hasFailed = false;

    const onActionClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (action?.failFirst && !hasFailed) {
        hasFailed = true;
        event.preventDefault(); // keeps the toast open
        toast.error(action.failFirst);
        return;
      }

      if (action?.followUp) {
        showToast(action.followUp.type ?? "default", action.followUp.message);
      }
    };

    showToast(type, text, {
      ...options,
      action: action && {
        label: action.label,
        appearance: action.appearance,
        onClick: onActionClick,
      },
    });
  };

  const onClick = () => {
    if (count === 1) {
      show(message);
      return;
    }

    for (let i = 1; i <= count; i++) {
      show(`${message} ${i}`);
    }
  };

  return (
    <Button size="small" onClick={onClick}>
      {label}
    </Button>
  );
}
