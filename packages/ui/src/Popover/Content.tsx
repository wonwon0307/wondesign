import {
  PopoverContent as Content,
  usePopover,
  type PopoverContentProps,
} from "@wondesign/headless/Popover";
import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

function PopoverContent({
  children,
  className,
  style,
  ...rest
}: Readonly<PopoverContentProps>) {
  const { content, isPositioned } = usePopover();

  return (
    <Content
      {...rest}
      className={clsx(styles.contentPosition({ isPositioned }), className)}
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

export { PopoverContent, type PopoverContentProps };
