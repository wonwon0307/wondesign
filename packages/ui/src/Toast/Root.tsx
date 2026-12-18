import {
  ToastRoot as Root,
  type ToastRootProps as Props,
} from "@wondesign/headless/Toast";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export interface ToastRootProps extends Props {
  reset?: boolean;
}

export function ToastRoot({
  children,
  reset = false,
  className,
  ...rest
}: Readonly<ToastRootProps>) {
  return (
    <Root {...rest} className={clsx(styles.toast({ reset }), className)}>
      {children}
    </Root>
  );
}
