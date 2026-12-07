import {
  ToastClose as Close,
  type ToastCloseProps as Props,
} from "@wondesign/headless/Toast";

import { Button, type ButtonVariant } from "@/Button/Button";

export interface ToastCloseProps extends Props {
  variant?: ButtonVariant;
  size?: "small" | "medium" | "large";
  outlined?: boolean;
  reset?: boolean;
}

export function ToastClose({
  children,
  asChild = false,
  variant,
  size = "medium",
  outlined = false,
  reset = false,
  ...rest
}: Readonly<ToastCloseProps>) {
  return (
    <Close {...rest} asChild={!reset || asChild}>
      {reset ? (
        children
      ) : (
        <Button variant={variant} size={size} outlined={outlined}>
          {children}
        </Button>
      )}
    </Close>
  );
}
