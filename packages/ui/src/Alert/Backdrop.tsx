import {
  AlertBackdrop as Backdrop,
  type AlertBackdropProps as Props,
} from "@wondesign/headless/Alert";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export interface AlertBackdropProps extends Props {
  reset?: boolean;
}

export function AlertBackdrop({
  reset = false,
  className,
  ...rest
}: Readonly<AlertBackdropProps>) {
  return (
    <Backdrop
      {...rest}
      className={clsx(styles.backdrop({ reset }), className)}
    />
  );
}
