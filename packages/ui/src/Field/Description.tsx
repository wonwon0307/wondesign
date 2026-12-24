import {
  FieldDescription as Component,
  type FieldDescriptionProps as Props,
} from "@wondesign/headless/Field";

import { Description } from "@/Description/Description";

export interface FieldDescriptionProps extends Props {
  size?: "small" | "medium" | "large";
  tone?: "default" | "muted" | "inverted";
  maxNumLines?: number;
}

export function FieldDescription({
  children,
  asChild = false,
  size = "medium",
  tone = "default",
  maxNumLines = 0,
  ...rest
}: Readonly<FieldDescriptionProps>) {
  return (
    <Component {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Description
          size={size}
          tone={tone}
          maxNumLines={maxNumLines}
          lineLength="full"
        >
          {children}
        </Description>
      )}
    </Component>
  );
}
