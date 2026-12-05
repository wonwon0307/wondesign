import {
  PopoverTitle as Title,
  type PopoverTitleProps as Props,
} from "@wondesign/headless/Popover";

import { Heading } from "@/Heading/Heading";

export interface PopoverTitleProps extends Omit<Props, "id" | "level"> {
  level?: 2 | 3 | 4 | 5 | 6;
  size?: "smaller" | "normal" | "larger";
}

export function PopoverTitle({
  children,
  asChild = false,
  level = 4,
  size = "normal",
  ...rest
}: Readonly<PopoverTitleProps>) {
  return (
    <Title {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Heading level={level} size={size} maxNumLines={1}>
          {children}
        </Heading>
      )}
    </Title>
  );
}
