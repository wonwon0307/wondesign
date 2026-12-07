import {
  PopoverContent as Content,
  usePopover,
  type PopoverContentProps as Props,
} from "@wondesign/headless/Popover";
import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

export interface PopoverContentProps extends Props {
  reset?: boolean;
}

export function PopoverContent({
  children,
  reset = false,
  className,
  style,
  ...rest
}: Readonly<PopoverContentProps>) {
  const { content, isPositioned } = usePopover();

  return (
    <Content
      {...rest}
      className={clsx(styles.content({ isPositioned, reset }), className)}
      style={{
        ...style,
        [vars.contentX]: `${content.x}px`,
        [vars.contentY]: `${content.y}px`,
      }}
    >
      {children}
    </Content>
  );
}
