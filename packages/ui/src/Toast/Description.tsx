import {
  ToastDescription as Headless,
  type ToastDescriptionProps as Props,
} from "@wondesign/headless/Toast";

import { Description } from "@/Description/Description";

export interface ToastDescriptionProps extends Props {
  size?: "small" | "medium" | "large";
  tone?: "default" | "muted" | "inverted";
  maxNumLines?: number;
}

export function ToastDescription({
  children,
  asChild = false,
  size = "medium",
  tone = "muted",
  maxNumLines,
  ...rest
}: Readonly<ToastDescriptionProps>) {
  return (
    <Headless {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Description
          as="span"
          size={size}
          tone={tone}
          maxNumLines={maxNumLines}
          lineLength="full"
        >
          {children}
        </Description>
      )}
    </Headless>
  );
}
