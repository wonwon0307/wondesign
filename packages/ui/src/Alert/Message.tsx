import {
  AlertMessage as Message,
  type AlertMessageProps as Props,
} from "@wondesign/headless/Alert";

import { Description } from "@/Description/Description";

export interface AlertMessageProps extends Props {
  size?: "small" | "medium" | "large";
  tone?: "default" | "muted" | "inverted";
}

export function AlertMessage({
  children,
  size = "medium",
  tone = "muted",
  asChild = false,
  ...rest
}: Readonly<AlertMessageProps>) {
  return (
    <Message {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Description
          as="span"
          size={size}
          tone={tone}
          maxNumLines={2}
          lineLength="full"
        >
          {children}
        </Description>
      )}
    </Message>
  );
}
