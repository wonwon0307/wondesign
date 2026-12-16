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
}

export function AlertClose({
  children,
  asChild = false,
  variant = "primary",
  outlined = false,
  stretch = false,
  size = "medium",
  isDisabled = false,
  isLoading = false,
  ...rest
}: Readonly<AlertCloseProps>) {
  return (
    <Close {...rest} isDisabled={isDisabled} isLoading={isLoading} asChild>
      {asChild ? (
        children
      ) : (
        <Button
          isDisabled={isDisabled}
          isLoading={isLoading}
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
