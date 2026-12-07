import {
  TooltipArrow as Arrow,
  useTooltip,
  type TooltipArrowProps,
} from "@wondesign/headless/Tooltip";
import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

function TooltipArrow({
  children,
  className,
  style,
  ...rest
}: Readonly<TooltipArrowProps>) {
  const { arrow } = useTooltip();

  return (
    <Arrow
      {...rest}
      className={clsx(styles.arrow({ defaultArrow: !children }), className)}
      style={{
        ...style,
        [vars.arrowX]: `${arrow.x}px`,
        [vars.arrowY]: `${arrow.y}px`,
      }}
    >
      {children}
    </Arrow>
  );
}

export { TooltipArrow, type TooltipArrowProps };
