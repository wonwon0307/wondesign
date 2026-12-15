import {
  NavbarRoot as Root,
  type NavbarRootProps as Props,
} from "@wondesign/headless/Navbar";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export interface NavbarRootProps extends Props {
  reset?: boolean;
}

export function NavbarRoot({
  children,
  reset = false,
  className,
  ...rest
}: Readonly<NavbarRootProps>) {
  return (
    <Root
      {...rest}
      className={clsx(
        styles.list({
          reset,
        }),
        className,
      )}
    >
      {children}
    </Root>
  );
}
