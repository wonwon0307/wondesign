import {
  PopoverArrow as Arrow,
  usePopover,
  type PopoverArrowProps,
} from "@wondesign/headless/Popover";
import { clsx } from "clsx";

import { styles, vars } from "./styles.css";

function PopoverArrow({
  children,
  className,
  style,
  ...rest
}: Readonly<PopoverArrowProps>) {
  const { arrow } = usePopover();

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

export { PopoverArrow, type PopoverArrowProps };
