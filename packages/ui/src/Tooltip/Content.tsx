import {
  TooltipContent as Content,
  useTooltip,
  type TooltipContentProps as Props,
} from "@wondesign/headless/Tooltip";
import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

export interface TooltipContentProps extends Props {
  maxWidth?: string | number;
  reset?: boolean;
}

function toLength(value?: string | number) {
  return typeof value === "number" ? `${value}px` : value;
}

export function TooltipContent({
  children,
  maxWidth = "40ch",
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
        [vars.maxWidth]: toLength(maxWidth),
        [vars.contentX]: `${content.x}px`,
        [vars.contentY]: `${content.y}px`,
      }}
    >
      {children}
    </Content>
  );
}
