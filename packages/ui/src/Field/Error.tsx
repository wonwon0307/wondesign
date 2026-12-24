import {
  FieldError as Component,
  type FieldErrorProps as Props,
} from "@wondesign/headless/Field";

import { Description } from "@/Description/Description";

export interface FieldErrorProps extends Props {
  size?: "small" | "medium" | "large";
  maxNumLines?: number;
}

export function FieldError({
  children,
  asChild = false,
  size = "medium",
  maxNumLines = 0,
  ...rest
}: Readonly<FieldErrorProps>) {
  return (
    <Component {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Description
          size={size}
          tone="error"
          maxNumLines={maxNumLines}
          lineLength="full"
        >
          {children}
        </Description>
      )}
    </Component>
  );
}
