import {
  PopoverTrigger as Trigger,
  type PopoverTriggerProps,
} from "@wondesign/headless/Popover";
import { clsx } from "clsx";

import { styles } from "./styles.css";

function PopoverTrigger({
  children,
  className,
  ...rest
}: Readonly<PopoverTriggerProps>) {
  return (
    <Trigger {...rest} className={clsx(styles.button, className)}>
      {children}
    </Trigger>
  );
}

export { PopoverTrigger, type PopoverTriggerProps };
