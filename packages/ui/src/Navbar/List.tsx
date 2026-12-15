import {
  NavbarList as List,
  type NavbarListProps as Props,
} from "@wondesign/headless/Navbar";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export interface NavbarListProps extends Props {
  reset?: boolean;
}

export function NavbarList({
  children,
  reset = false,
  className,
  ...rest
}: Readonly<NavbarListProps>) {
  return (
    <List {...rest} className={clsx(styles.list({ reset }), className)}>
      {children}
    </List>
  );
}
