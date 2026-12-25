import {
  SwitchThumb as Thumb,
  type SwitchThumbProps as Props,
} from "@wondesign/headless/Switch";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export type SwitchThumbProps = Props;

export function SwitchThumb({
  children,
  asChild = false,
  className,
  ...rest
}: Readonly<SwitchThumbProps>) {
  if (children) {
    return (
      <Thumb {...rest} asChild={asChild} className={className}>
        {children}
      </Thumb>
    );
  }

  return <Thumb {...rest} className={clsx(styles.thumb, className)} />;
}
