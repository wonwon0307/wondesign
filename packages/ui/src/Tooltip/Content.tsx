import {
  TooltipContent as Content,
  useTooltip,
  type TooltipContentProps,
} from "@wondesign/headless/Tooltip";
import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

function TooltipContent({
  children,
  className,
  style,
  ...rest
}: Readonly<TooltipContentProps>) {
  const { content } = useTooltip();

  return (
    <Content
      {...rest}
      className={clsx(styles.baseContent, className)}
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

export { TooltipContent, type TooltipContentProps };
