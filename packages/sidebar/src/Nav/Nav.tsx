import { clsx } from "clsx";

import { SidebarNavContext, useSidebarBody } from "@/contexts/body";
import { styles } from "./styles.css";

export interface SidebarNavProps
  extends
    Omit<React.HTMLAttributes<HTMLElement>, "children">,
    React.RefAttributes<HTMLElement> {
  children: React.ReactNode;
  reset?: boolean;
}

export function SidebarNav({
  children,
  reset = false,
  "aria-label": ariaLabel = "Sidebar Navigation",
  className,
  ...rest
}: Readonly<SidebarNavProps>) {
  useSidebarBody();

  return (
    <SidebarNavContext.Provider value={true}>
      <nav
        {...rest}
        className={clsx(styles.nav({ reset }), className)}
        aria-label={ariaLabel}
        data-orientation="vertical"
      >
        {children}
      </nav>
    </SidebarNavContext.Provider>
  );
}
