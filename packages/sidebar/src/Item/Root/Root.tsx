import { useContext, useMemo, useState } from "react";
import { CollapsibleProvider } from "@wondesign/headless/Collapsible";
import { clsx } from "clsx";

import { SidebarNavItemContext, useSidebarNav } from "@/contexts/body";
import { ItemContext } from "@/contexts/item";
import { useSidebarInternal } from "@/contexts/sidebar";
import { styles } from "./styles.css";

export type SidebarItemRootProps = React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
  label: string;
  subitemsOnCollapse?: "flatten" | "hide"; // "menu"
  hasSubitems?: boolean;
} & ( // | { variant: "menu"; defaultOpen?: never }
    | { variant: "flat"; defaultOpen?: never; containsActive?: never }
    | {
        variant?: "collapsible";
        defaultOpen?: boolean;
        containsActive?: boolean;
      }
  );

export function SidebarItemRoot({
  children,
  label,
  containsActive = false,
  subitemsOnCollapse = "flatten",
  hasSubitems = false,
  variant = "collapsible",
  defaultOpen = false,
  className,
  ...rest
}: SidebarItemRootProps) {
  useSidebarNav();
  const isNested = useContext(SidebarNavItemContext);
  const Component = isNested ? "li" : "div";

  const value = useMemo(
    () => ({ label, hasSubitems, variant, subitemsOnCollapse }),
    [label, hasSubitems, variant, subitemsOnCollapse],
  );

  if (variant === "collapsible" && hasSubitems) {
    return (
      <SidebarNavItemContext.Provider value={true}>
        <ItemContext.Provider value={value}>
          <CollapsibleRoot
            defaultOpen={defaultOpen}
            containsActive={containsActive}
            subitemsOnCollapse={subitemsOnCollapse}
          >
            <Component {...rest} className={clsx(styles.item, className)}>
              {children}
            </Component>
          </CollapsibleRoot>
        </ItemContext.Provider>
      </SidebarNavItemContext.Provider>
    );
  }

  return (
    <SidebarNavItemContext.Provider value={true}>
      <ItemContext.Provider value={value}>
        <Component {...rest} className={clsx(styles.item, className)}>
          {children}
        </Component>
      </ItemContext.Provider>
    </SidebarNavItemContext.Provider>
  );
}

interface CollapsibleRootProps {
  children: React.ReactNode;
  defaultOpen: boolean;
  containsActive: boolean;
  subitemsOnCollapse: "hide" | "flatten";
}

function CollapsibleRoot({
  children,
  defaultOpen,
  containsActive,
  subitemsOnCollapse,
}: Readonly<CollapsibleRootProps>) {
  const [userOpen, setUserOpen] = useState<boolean>(
    defaultOpen || containsActive,
  );
  const [prevContainsActive, setPrevContainsActive] =
    useState<boolean>(containsActive);
  const { state } = useSidebarInternal();
  const isOpen =
    state === "expanded" ? userOpen : subitemsOnCollapse === "flatten";

  if (containsActive !== prevContainsActive) {
    setPrevContainsActive(containsActive);
    if (containsActive) setUserOpen(true);
  }

  return (
    <CollapsibleProvider isOpen={isOpen} onOpenChange={setUserOpen} keepMounted>
      {children}
    </CollapsibleProvider>
  );
}
