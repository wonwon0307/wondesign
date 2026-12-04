import { clsx } from "clsx";

import { useSidebarInternal } from "@/contexts/sidebar";
import { useSidebarGroup } from "@/contexts/group";
import { styles } from "./styles.css";

export interface SidebarGroupHeaderProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function SidebarGroupHeader({
  children,
  className,
  ...rest
}: Readonly<SidebarGroupHeaderProps>) {
  const { state } = useSidebarInternal();
  const { variant } = useSidebarGroup();
  const isHeaderHidden = state !== "expanded";

  return (
    <div
      {...rest}
      className={clsx(
        styles.header({
          hide: isHeaderHidden,
          collapsible: variant === "collapsible",
        }),
        className,
      )}
      aria-hidden={isHeaderHidden}
    >
      {children}
    </div>
  );
}
