import {
  ToastMessage as Message,
  type ToastMessageProps as Props,
} from "@wondesign/headless/Toast";

import { Title } from "@/Title/Title";

export interface ToastMessageProps extends Props {
  size?: "small" | "medium" | "large";
  tone?: "default" | "primary" | "error" | "warning" | "success";
}

export function ToastMessage({
  children,
  asChild = false,
  size = "medium",
  tone = "default",
  ...rest
}: Readonly<ToastMessageProps>) {
  return (
    <Message {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Title
          as="h2"
          size={size}
          weight="semibold"
          tone={tone}
          maxNumLines={1}
        >
          {children}
        </Title>
      )}
    </Message>
  );
}
