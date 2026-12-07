import { createContext, useContext } from "react";

interface ItemContextValue {
  label: string;
  hasSubitems: boolean;
  variant: "flat" | "collapsible"; // menu
  subitemsOnCollapse: "flatten" | "hide"; // menu
}

export const ItemContext = createContext<ItemContextValue | undefined>(
  undefined,
);

export function useSidebarItem() {
  const context = useContext(ItemContext);

  if (!context) {
    throw new Error(
      `[WonDesign Sidebar] SidebarItem components must be used inside SidebarItemRoot.`,
    );
  }

  return context;
}
