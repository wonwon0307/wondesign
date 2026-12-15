import {
  AlertTitle as Component,
  type AlertTitleProps as Props,
} from "@wondesign/headless/Alert";

import { Title } from "@/Title/Title";

export interface AlertTitleProps extends Props {
  size?: "small" | "medium" | "large";
  weight?: "semibold" | "bold";
  tone?: "default" | "primary";
}

export function AlertTitle({
  children,
  asChild = false,
  size = "medium",
  weight = "semibold",
  tone = "default",
  ...rest
}: Readonly<AlertTitleProps>) {
  return (
    <Component {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Title as="h2" size={size} maxNumLines={1} weight={weight} tone={tone}>
          {children}
        </Title>
      )}
    </Component>
  );
}
