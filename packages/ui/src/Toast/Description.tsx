import {
  ToastDescription as Headless,
  type ToastDescriptionProps as Props,
} from "@wondesign/headless/Toast";

import { Description } from "@/Description/Description";

export interface ToastDescriptionProps extends Props {
  size?: "small" | "medium" | "large";
  tone?: "default" | "muted" | "inverted";
}

export function ToastDescription({
  children,
  asChild = false,
  size = "medium",
  tone = "muted",
  ...rest
}: Readonly<ToastDescriptionProps>) {
  return (
    <Headless {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Description as="span" size={size} tone={tone} lineLength="full">
          {children}
        </Description>
      )}
    </Headless>
  );
}
