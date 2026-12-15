import {
  PopoverTitle as Component,
  type PopoverTitleProps as Props,
} from "@wondesign/headless/Popover";

import { Title } from "@/Title/Title";

export interface PopoverTitleProps extends Omit<Props, "id" | "level"> {
  size?: "small" | "medium" | "large";
  weight?: "semibold" | "bold";
  tone?: "default" | "primary";
}

export function PopoverTitle({
  children,
  asChild = false,
  size = "medium",
  weight = "semibold",
  tone = "default",
  ...rest
}: Readonly<PopoverTitleProps>) {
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
