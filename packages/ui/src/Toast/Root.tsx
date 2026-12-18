import {
  ToastRoot as Root,
  type ToastRootProps as Props,
} from "@wondesign/headless/Toast";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export interface ToastRootProps extends Props {
  reset?: boolean;
  animate?: "slideUp" | "slideDown";
}

export function ToastRoot({
  children,
  reset = false,
  animate = "slideDown",
  className,
  ...rest
}: Readonly<ToastRootProps>) {
  const finalAnimate = reset ? "none" : animate;

  return (
    <Root
      {...rest}
      className={clsx(
        styles.toast({ reset, animate: finalAnimate }),
        className,
      )}
    >
      {children}
    </Root>
  );
}
