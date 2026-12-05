import {
  PopoverClose as Close,
  type PopoverCloseProps,
} from "@wondesign/headless/Popover";
import { clsx } from "clsx";

import { styles } from "./styles.css";

function PopoverClose({
  children,
  className,
  ...rest
}: Readonly<PopoverCloseProps>) {
  return (
    <Close {...rest} className={clsx(styles.button, className)}>
      {children}
    </Close>
  );
}

export { PopoverClose, type PopoverCloseProps };
