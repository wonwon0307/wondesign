import {
  AlertContent as Content,
  type AlertContentProps as Props,
} from "@wondesign/headless/Alert";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export interface AlertContentProps extends Props {
  centralize?: boolean;
  reset?: boolean;
}

export function AlertContent({
  children,
  centralize = false,
  reset = false,
  className,
  ...rest
}: Readonly<AlertContentProps>) {
  const finalCentralize = reset ? false : centralize;

  return (
    <Content
      {...rest}
      className={clsx(
        styles.alert({ centralize: finalCentralize, reset }),
        className,
      )}
    >
      {children}
    </Content>
  );
}
