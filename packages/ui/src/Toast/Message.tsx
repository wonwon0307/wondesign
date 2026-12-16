import {
  ToastMessage as Message,
  type ToastMessageProps as Props,
} from "@wondesign/headless/Toast";

import { Heading } from "@/Heading/Heading";

export interface ToastMessageProps extends Props {
  level?: 2 | 3 | 4 | 5 | 6;
  size?: "small" | "medium" | "large";
  maxNumLines?: number;
}

export function ToastMessage({
  children,
  asChild = false,
  level = 4,
  size = "medium",
  maxNumLines = 1,
  ...rest
}: Readonly<ToastMessageProps>) {
  return (
    <Message {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Heading level={level} size={size} maxNumLines={maxNumLines}>
          {children}
        </Heading>
      )}
    </Message>
  );
}
