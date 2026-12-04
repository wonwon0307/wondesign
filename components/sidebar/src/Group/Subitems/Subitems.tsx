import { CollapsibleContent } from "@wondesign/headless/Collapsible";
import { clsx } from "clsx";

import { useSidebarGroup } from "@/contexts/group";
import { useSidebarInternal } from "@/contexts/sidebar";
import { styles } from "./styles.css";

export interface SidebarGroupSubitemsProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function SidebarGroupSubitems({
  children,
  className,
  ...rest
}: Readonly<SidebarGroupSubitemsProps>) {
  const { state } = useSidebarInternal();
  const { variant, subitemsOnCollapse } = useSidebarGroup();
  const hideSubitems = subitemsOnCollapse === "hide" && state === "collapsed";

  if (variant === "collapsible") {
    return (
      <CollapsibleContent asChild>
        <ul
          {...rest}
          className={clsx(styles.subitems({ hide: hideSubitems }), className)}
          aria-hidden={hideSubitems}
        >
          {children}
        </ul>
      </CollapsibleContent>
    );
  }

  return (
    <ul
      {...rest}
      className={clsx(styles.subitems({ hide: hideSubitems }), className)}
      aria-hidden={hideSubitems}
    >
      {children}
    </ul>
  );
}
