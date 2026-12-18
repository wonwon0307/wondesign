import {
  PopoverClose as Close,
  type PopoverCloseProps as Props,
} from "@wondesign/headless/Popover";

import { Button, type ButtonVariant } from "@/Button/Button";

export interface PopoverCloseProps extends Props {
  variant?: ButtonVariant;
  size?: "small" | "medium" | "large";
  outlined?: boolean;
  stretch?: boolean;
}

export function PopoverClose({
  children,
  asChild = false,
  variant = "primary",
  outlined = false,
  stretch = false,
  size = "medium",
  isDisabled = false,
  isLoading = false,
  ...rest
}: Readonly<PopoverCloseProps>) {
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
