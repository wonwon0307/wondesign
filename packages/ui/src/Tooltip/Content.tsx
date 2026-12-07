import {
  TooltipContent as Content,
  useTooltip,
  type TooltipContentProps as Props,
} from "@wondesign/headless/Tooltip";
import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

export interface TooltipContentProps extends Props {
  reset?: boolean;
}

export function TooltipContent({
  children,
  reset = false,
  className,
  style,
  ...rest
}: Readonly<TooltipContentProps>) {
  const { content, isPositioned } = useTooltip();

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
