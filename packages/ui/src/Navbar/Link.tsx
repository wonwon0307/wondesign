import {
  NavbarLink as Link,
  type NavbarLinkProps as Props,
} from "@wondesign/headless/Navbar";
import { clsx } from "clsx";

import { styles } from "./styles.css";

export interface NavbarLinkProps extends Props {
  reset?: boolean;
  size?: "small" | "medium" | "large";
}

export function NavbarLink({
  children,
  reset = false,
  size = "medium",
  className,
  ...rest
}: Readonly<NavbarLinkProps>) {
  const finalSize = reset ? "reset" : size;

  return (
    <Link
      {...rest}
      className={clsx(styles.link({ reset, size: finalSize }), className)}
    >
      {children}
    </Link>
  );
}
