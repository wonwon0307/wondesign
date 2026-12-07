import {
  AlertClose as Close,
  type AlertCloseProps as Props,
} from "@wondesign/headless/Alert";

import { Button, type ButtonVariant } from "@/Button/Button";

export interface AlertCloseProps extends Props {
  variant?: ButtonVariant;
  size?: "small" | "medium" | "large";
  outlined?: boolean;
  stretch?: boolean;
  reset?: boolean;
}

export function AlertClose({
  children,
  asChild = false,
  variant = "primary",
  outlined = false,
  stretch = false,
  size = "medium",
  reset = false,
  ...rest
}: Readonly<AlertCloseProps>) {
  return (
    <Close {...rest} asChild={!reset || asChild}>
      {reset ? (
        children
      ) : (
        <Button
          variant={variant}
          outlined={outlined}
          stretch={stretch}
          size={size}
        >
          {children}
        </Button>
      )}
    </Close>
  );
}
