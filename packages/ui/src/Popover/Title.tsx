import {
  PopoverTitle as Title,
  type PopoverTitleProps as Props,
} from "@wondesign/headless/Popover";

import { Heading } from "@/Heading/Heading";
import { styles } from "./styles.css";

export interface PopoverTitleProps extends Omit<Props, "id" | "level"> {
  size?: "small" | "medium" | "large";
}

export function PopoverTitle({
  children,
  asChild = false,
  size = "medium",
  ...rest
}: Readonly<PopoverTitleProps>) {
  return (
    <Title {...rest} asChild>
      {asChild ? (
        children
      ) : (
        <Heading level={2} maxNumLines={1} className={styles.title({ size })}>
          {children}
        </Heading>
      )}
    </Title>
  );
}
