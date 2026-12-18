import {
  ToastClose as Close,
  type ToastCloseProps as Props,
} from "@wondesign/headless/Toast";

import { LinkButton } from "@/LinkButton/LinkButton";

export interface ToastCloseProps extends Props {
  appearance?: "primary" | "muted";
}

export function ToastClose({
  children,
  asChild = false,
  appearance = "primary",
  isDisabled = false,
  isLoading = false,
  ...rest
}: Readonly<ToastCloseProps>) {
  return (
    <Close {...rest} isDisabled={isDisabled} isLoading={isLoading} asChild>
      {asChild ? (
        children
      ) : (
        <LinkButton
          isDisabled={isDisabled}
          isLoading={isLoading}
          appearance={appearance}
        >
          {children}
        </LinkButton>
      )}
    </Close>
  );
}
