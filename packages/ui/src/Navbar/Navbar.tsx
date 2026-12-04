import { useMemo } from "react";
import { clsx } from "clsx";

import { NavbarContext } from "./contexts";
import { styles } from "./styles.css";

export interface NavbarProps extends Omit<
  React.ComponentProps<"ul">,
  "children" | "role"
> {
  children: React.ReactNode;
  vertical?: boolean;
}

export function Navbar({
  children,
  vertical = false,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
  ...rest
}: Readonly<NavbarProps>) {
  if (process.env.NODE_ENV !== "production" && !ariaLabel && !ariaLabelledBy) {
    console.warn(
      "[WonDesign Navbar] It is strongly recommended to provide either an aria-label or aria-labelledby for the navigation element.",
    );
  }

  const orientation: "vertical" | "horizontal" = vertical
    ? "vertical"
    : "horizontal";

  const contextValue = useMemo(() => ({ orientation }), [orientation]);

  return (
    <NavbarContext.Provider value={contextValue}>
      <nav
        aria-label={ariaLabelledBy ? undefined : ariaLabel}
        aria-labelledby={ariaLabelledBy}
      >
        <ul
          {...rest}
          data-orientation={orientation}
          className={clsx(
            styles.list({ orientation: vertical ? "vertical" : "horizontal" }),
            className,
          )}
        >
          {children}
        </ul>
      </nav>
    </NavbarContext.Provider>
  );
}
