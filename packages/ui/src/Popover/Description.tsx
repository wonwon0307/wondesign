import {
  PopoverDescription as Headless,
  type PopoverDescriptionProps as Props,
} from "@wondesign/headless/Popover";

import { Description } from "@/Description/Description";

export interface PopoverDescriptionProps extends Props {
  size?: "small" | "medium" | "large";
  tone?: "default" | "muted";
}

export function PopoverDescription({
  children,
  size = "medium",
  tone = "muted",
  asChild = false,
  ...rest
}: Readonly<PopoverDescriptionProps>) {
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
