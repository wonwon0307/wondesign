import { clsx } from "clsx";

import { PopoverArrow } from "./Arrow";
import { PopoverContent, type PopoverContentProps } from "./Content";
import { PopoverTitle } from "./Title";
import { styles } from "./styles.css";

export interface PopoverCardProps extends Omit<PopoverContentProps, "asChild"> {
  title?: string;
  //description?: string;
  arrow?: boolean;
  // closeText?: string;
}

export function PopoverCard({
  children,
  title,
  //description,
  arrow = false,
  className,
  ...rest
}: Readonly<PopoverCardProps>) {
  return (
    <PopoverContent {...rest} className={clsx(styles.content, className)}>
      {title && <PopoverTitle maxNumLines={0}>{title}</PopoverTitle>}
      {children}
      {arrow && <PopoverArrow />}
    </PopoverContent>
  );
}
