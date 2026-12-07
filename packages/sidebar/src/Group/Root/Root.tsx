import { useContext, useMemo, useState } from "react";
import { CollapsibleProvider } from "@wondesign/headless/Collapsible";
import { clsx } from "clsx";

import { SidebarNavItemContext, useSidebarNav } from "@/contexts/body";
import { GroupContext } from "@/contexts/group";
import { useSidebarInternal } from "@/contexts/sidebar";
import { styles } from "./styles.css";

export type SidebarGroupRootProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
  subitemsOnCollapse?: "hide" | "flatten";
} & (
    | { variant: "flat"; defaultOpen?: never }
    | { variant?: "collapsible"; defaultOpen?: boolean }
  );

export function SidebarGroupRoot({
  children,
  subitemsOnCollapse = "flatten",
  variant = "collapsible",
  defaultOpen = false,
  className,
  ...rest
}: SidebarGroupRootProps) {
  useSidebarNav();
  const isNested = useContext(SidebarNavItemContext);
  const Component = isNested ? "li" : "div";

  const value = useMemo(
    () => ({ variant, subitemsOnCollapse }),
    [variant, subitemsOnCollapse],
  );

  if (variant === "collapsible") {
    return (
      <SidebarNavItemContext.Provider value={true}>
        <GroupContext.Provider value={value}>
          <CollapsibleRoot
            defaultOpen={defaultOpen}
            subitemsOnCollapse={subitemsOnCollapse}
          >
            <Component {...rest} className={clsx(styles.group, className)}>
              {children}
            </Component>
          </CollapsibleRoot>
        </GroupContext.Provider>
      </SidebarNavItemContext.Provider>
    );
  }

  return (
    <SidebarNavItemContext.Provider value={true}>
      <GroupContext.Provider value={value}>
        <Component {...rest} className={clsx(styles.group, className)}>
          {children}
        </Component>
      </GroupContext.Provider>
    </SidebarNavItemContext.Provider>
  );
}

interface CollapsibleRootProps {
  children: React.ReactNode;
  defaultOpen: boolean;
  subitemsOnCollapse: "hide" | "flatten";
}

function CollapsibleRoot({
  children,
  defaultOpen = false,
  subitemsOnCollapse,
}: Readonly<CollapsibleRootProps>) {
  const [userOpen, setUserOpen] = useState<boolean>(defaultOpen);
  const { state } = useSidebarInternal();
  const isOpen =
    state === "expanded" ? userOpen : subitemsOnCollapse === "flatten";

  return (
    <CollapsibleProvider isOpen={isOpen} onOpenChange={setUserOpen} keepMounted>
      {children}
    </CollapsibleProvider>
  );
}
