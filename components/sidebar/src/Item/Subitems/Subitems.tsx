import { CollapsibleContent } from "@wondesign/headless/Collapsible";
import { clsx } from "clsx";

import { useSidebarItem } from "@/contexts/item";
import { useSidebarInternal } from "@/contexts/sidebar";
import { styles } from "./styles.css";

export interface SidebarItemSubitemsProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function SidebarItemSubitems({
  children,
  className,
  ...rest
}: Readonly<SidebarItemSubitemsProps>) {
  const { state } = useSidebarInternal();
  const { hasSubitems, variant, subitemsOnCollapse } = useSidebarItem();
  const hideSubitems =
    subitemsOnCollapse !== "flatten" && state === "collapsed";

  if (!hasSubitems) {
    return null;
  }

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
