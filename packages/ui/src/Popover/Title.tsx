import { PopoverTitle as Title } from "@wondesign/headless/Popover";

import {
  Heading,
  type HeadingProps,
  type HeadingLevel,
} from "@/Heading/Heading";

export interface PopoverTitleProps extends Omit<HeadingProps, "id" | "level"> {
  level?: HeadingLevel;
  asChild?: boolean;
}

export function PopoverTitle({
  children,
  level = 4,
  asChild = false,
  ...rest
}: Readonly<PopoverTitleProps>) {
  return (
    <Title {...rest} asChild>
      {asChild ? children : <Heading level={level}>{children}</Heading>}
    </Title>
  );
}
