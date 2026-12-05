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
  reset?: boolean;
}

export function PopoverClose({
  children,
  asChild = false,
  variant = "primary",
  outlined = false,
  stretch = false,
  size = "medium",
  reset = false,
  ...rest
}: Readonly<PopoverCloseProps>) {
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
