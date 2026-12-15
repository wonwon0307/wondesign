import { useCallback, useEffect, useId, useMemo } from "react";

import { AsChild } from "@/AsChild/AsChild";
import { NavbarContext } from "./contexts";
import { matchPath, type NavbarMatch } from "./match";

export interface NavbarRootProps extends Omit<
  React.ComponentProps<"nav">,
  "children"
> {
  children: React.ReactNode;
  asChild?: boolean;
  scope?: "page" | "section";
  currentPath?: string;
  match?: NavbarMatch;
  vertical?: boolean;
}

export function NavbarRoot({
  children,
  asChild = false,
  scope = "page",
  currentPath,
  match = "exact",
  vertical = false,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...rest
}: Readonly<NavbarRootProps>) {
  const scopeKey = useId();
  const orientation: "vertical" | "horizontal" = vertical
    ? "vertical"
    : "horizontal";

  useEffect(() => {
    if (
      !ariaLabel &&
      !ariaLabelledBy &&
      process.env.NODE_ENV !== "production"
    ) {
      console.warn(
        "[WonDesign Headless] Navbar: It is strongly recommended to provide either an aria-label or aria-labelledby.",
      );
    }
  }, [ariaLabel, ariaLabelledBy]);

  const isPathActive = useCallback(
    (href: string) =>
      currentPath !== undefined && matchPath(currentPath, href, match),
    [currentPath, match],
  );

  const contextValue = useMemo(
    () => ({ orientation, scope, isPathActive, scopeKey }),
    [orientation, scope, isPathActive, scopeKey],
  );

  const Component = asChild ? AsChild : "nav";

  return (
    <NavbarContext.Provider value={contextValue}>
      <Component
        {...rest}
        aria-label={ariaLabelledBy ? undefined : ariaLabel}
        aria-labelledby={ariaLabelledBy}
        data-orientation={orientation}
      >
        {children}
      </Component>
    </NavbarContext.Provider>
  );
}
